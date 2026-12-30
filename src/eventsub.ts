import type {
  AnyNotificationMessage,
  EventSubEventMap,
  EventSubMessage,
  KeepAliveMessage,
  ReconnectMessage,
  RevocationMessage,
  WelcomeMessage,
} from "./types.ts";

export type * from "./types.ts";

// ───────────────────────────── events ─────────────────────────────

type EventPayloadMap = {
  "new-session": string;
  "welcome": WelcomeMessage;
  "reconnect": ReconnectMessage;
  "keepalive": KeepAliveMessage;
  "revocation": RevocationMessage;
  "close": CloseEvent;
  "notification": AnyNotificationMessage;
} & EventSubEventMap;

/**
 * Lifecycle, diagnostic and topic events (`event name -> tuple of listener arguments`).
 * Topic listeners receive `payload.event`; subscribe to `"notification"` for full metadata and subscription info.
 */
export type EventSubEvents = {
  [K in keyof EventPayloadMap]: [event: EventPayloadMap[K]];
};

/** Listener for a lifecycle or topic event. */
export type EventHandler<K extends keyof EventSubEvents> = (...args: EventSubEvents[K]) => void;

/** Listener for client errors. */
export type ErrorHandler = (error: EventSubWebSocketError) => void;

/** Removes the listener. Idempotent. */
export type Unsubscribe = () => void;

// ───────────────────────────── options / errors ─────────────────────────────

/** Construction options for {@link EventSubWebSocket}. */
export interface EventSubOptions {
  /**
   * Requested server keepalive interval in seconds (Twitch supports 10–600).
   * Omitted from the WebSocket URL when unset.
   */
  keepaliveTimeoutSec?: number;
  /** Passed to `createWebSocket` when provided (ignored by standard browser WebSocket). */
  headers?: Record<string, string>;
  /**
   * Custom socket factory, e.g. to go through a proxy or to inject a fake in tests.
   * The returned socket must implement the standard WebSocket interface (onmessage/onerror/onclose, close, readyState).
   */
  createWebSocket?: (url: string, headers: Record<string, string>) => WebSocket;
  /** Consecutive failed reconnects before giving up. `Infinity` is allowed. Default 5. */
  maxRetries?: number;
  /** Base of the exponential backoff in ms. First retry is immediate. Default 5000. */
  reconnectDelayMs?: number;
  /** Backoff ceiling in ms. Default 30000. */
  maxReconnectDelayMs?: number;
  /** Max time in ms from connect to `session_welcome`. Default 10000. */
  connectTimeoutMs?: number;
  /** Silence threshold in ms. Default: 2 × `keepalive_timeout_seconds` announced by the server in `session_welcome`. */
  keepaliveTimeoutMs?: number;
  log?: (...args: unknown[]) => void;
}

/**
 * Error raised by the client.
 *
 * `fatal: true` means the client gave up and closed; `false` means it is reported for diagnostics
 * and the client keeps running or reconnects.
 */
export class EventSubWebSocketError extends Error {
  /** `true` = the client gave up and is closed. */
  readonly fatal: boolean;

  constructor(message: string, fatal = false, cause?: unknown) {
    super(message, cause === undefined ? undefined : { cause });
    this.name = "EventSubWebSocketError";
    this.fatal = fatal;
  }

  static fromEvent(event: Event): EventSubWebSocketError {
    const e = event as Partial<ErrorEvent>;
    return new EventSubWebSocketError(e.message ? `WebSocket error: ${e.message}` : "WebSocket error", false, e.error);
  }
}

// ───────────────────────────── internals ─────────────────────────────

type Status = "idle" | "connecting" | "running" | "soft-reconnect" | "backoff" | "closed";

interface ListenerEntry<F> {
  fn: F;
  once: boolean;
}

/** Single listener is stored bare (no array); >=2 listeners use a copy-on-write array. */
type ListenerSlot<F> = ListenerEntry<F> | readonly ListenerEntry<F>[];

type StoredEventFn = () => void;

function isEntryArray<F>(slot: ListenerSlot<F>): slot is readonly ListenerEntry<F>[] {
  return Array.isArray(slot);
}

function addToSlot<F>(slot: ListenerSlot<F> | undefined, entry: ListenerEntry<F>): ListenerSlot<F> {
  if (slot === undefined) return entry;
  if (!isEntryArray(slot)) return [slot, entry];
  return [...slot, entry];
}

function removeFromSlot<F>(slot: ListenerSlot<F> | undefined, entry: ListenerEntry<F>): ListenerSlot<F> | undefined {
  if (slot === undefined) return undefined;
  if (!isEntryArray(slot)) return slot === entry ? undefined : slot;
  const i = slot.indexOf(entry);
  if (i === -1) return slot;
  if (slot.length <= 1) return undefined;
  if (slot.length === 2) return slot[1 - i];
  const next = slot.slice();
  next.splice(i, 1);
  return next;
}

const DEFAULT_WS_URL = "wss://eventsub.wss.twitch.tv/ws";
const EMPTY_HEADERS: Record<string, string> = {};

// Node (undici) and Bun accept `{ headers }` as the second argument; browsers/Deno treat it as `protocols`.
type WebSocketCtor = new (url: string, init: { headers: Record<string, string> }) => WebSocket;

function hasOwnKeys(obj: Record<string, string>): boolean {
  for (const key in obj) {
    if (Object.hasOwn(obj, key)) return true;
  }
  return false;
}

export function defaultCreateWebSocket(url: string, headers: Record<string, string> = EMPTY_HEADERS): WebSocket {
  if (!hasOwnKeys(headers)) return new WebSocket(url);
  // Node (undici) and Bun accept `{ headers }` as the 2nd argument;
  // browsers and Deno treat it as `protocols` and throw synchronously.
  try {
    return new (WebSocket as unknown as WebSocketCtor)(url, { headers });
  } catch {
    return new WebSocket(url);
  }
}

// Local copies: a custom socket need not carry the static constants of the global class.
const CONNECTING = 0;
const OPEN = 1;

// ───────────────────────────── client ─────────────────────────────

/**
 * Typed Twitch EventSub WebSocket transport client.
 *
 * Manages only the WebSocket connection lifecycle, keepalive watchdog, soft/hard reconnects,
 * and zero-allocation event dispatch. Subscription management via Helix stays outside the client.
 */
export class EventSubWebSocket {
  static readonly WS_URL = DEFAULT_WS_URL;

  readonly wsUrl: string;
  private readonly headers: Record<string, string>;
  private readonly maxRetries: number;
  private readonly reconnectDelayMs: number;
  private readonly maxReconnectDelayMs: number;
  private readonly connectTimeoutMs: number;
  private readonly keepaliveTimeoutMs?: number;
  private readonly createWebSocket: (url: string, headers: Record<string, string>) => WebSocket;
  private readonly log: (...args: unknown[]) => void;

  private status: Status = "idle";
  private ws?: WebSocket;
  private oldWs?: WebSocket; // alive only during a soft reconnect

  private connectTimer?: ReturnType<typeof setTimeout>;
  private reconnectTimer?: ReturnType<typeof setTimeout>;
  private watchdogTimer?: ReturnType<typeof setInterval>;

  private _sessionId?: string;
  private lastActivity = 0;
  private retries = 0;

  private readonly eventListeners = new Map<string, ListenerSlot<StoredEventFn>>();
  private errorListeners?: ListenerSlot<ErrorHandler>;

  constructor(options: EventSubOptions = {}) {
    if (options.keepaliveTimeoutSec !== undefined) {
      if (!Number.isInteger(options.keepaliveTimeoutSec) || options.keepaliveTimeoutSec <= 0) {
        throw new EventSubWebSocketError("keepaliveTimeoutSec must be a positive integer.");
      }
      this.wsUrl = `${DEFAULT_WS_URL}?keepalive_timeout_seconds=${options.keepaliveTimeoutSec}`;
    } else {
      this.wsUrl = DEFAULT_WS_URL;
    }

    this.headers = options.headers ? { ...options.headers } : EMPTY_HEADERS;
    this.createWebSocket = options.createWebSocket ?? defaultCreateWebSocket;
    this.maxRetries = options.maxRetries ?? 5;
    this.reconnectDelayMs = options.reconnectDelayMs ?? 5_000;
    this.maxReconnectDelayMs = options.maxReconnectDelayMs ?? 30_000;
    this.connectTimeoutMs = options.connectTimeoutMs ?? 10_000;
    this.keepaliveTimeoutMs = options.keepaliveTimeoutMs;
    const log = options.log;
    this.log = log ? (...args) => log("EventSub", ...args) : () => {};
  }

  // ───────── public API ─────────

  get connected(): boolean {
    return this.status === "running" || this.status === "soft-reconnect";
  }

  get sessionId(): string {
    return this._sessionId ?? "";
  }

  get lastKeepalive(): number {
    return this.lastActivity;
  }

  /** Listen to a lifecycle, diagnostic or EventSub topic event. */
  onEvent<K extends keyof EventSubEvents>(event: K, handler: EventHandler<K>): Unsubscribe {
    return this.addEventEntry(event, handler as unknown as StoredEventFn, false);
  }

  /** Like `onEvent`, but the listener is removed after its first event. */
  onceEvent<K extends keyof EventSubEvents>(event: K, handler: EventHandler<K>): Unsubscribe {
    return this.addEventEntry(event, handler as unknown as StoredEventFn, true);
  }

  /**
   * Listen to client errors.
   * When no error listener is registered, errors are logged instead of throwing.
   */
  onError(handler: ErrorHandler): Unsubscribe {
    return this.addErrorEntry(handler, false);
  }

  /** Like `onError`, but the listener is removed after its first error. */
  onceError(handler: ErrorHandler): Unsubscribe {
    return this.addErrorEntry(handler, true);
  }

  /** Opens the connection. Safe to call again after `stop()`. */
  start(): this {
    if (this.status !== "idle" && this.status !== "closed") return this;
    this.retries = 0;
    this.open(this.wsUrl, false);
    return this;
  }

  /**
   * Closes synchronously and prevents reconnects. Listeners are kept, so `start()` may be called again.
   */
  stop(): void {
    if (this.status === "closed") return;
    this.shutdown();
  }

  reconnect(): void {
    if (this.status === "idle" || this.status === "closed") return;
    this.scheduleReconnect(false);
  }

  // ───────── lifecycle & error listeners ─────────

  private addEventEntry(event: keyof EventSubEvents, fn: StoredEventFn, once: boolean): Unsubscribe {
    const entry: ListenerEntry<StoredEventFn> = { fn, once };
    this.eventListeners.set(event, addToSlot(this.eventListeners.get(event), entry));
    return () => this.removeEventEntry(event, entry);
  }

  private removeEventEntry(event: string, entry: ListenerEntry<StoredEventFn>): void {
    const cur = this.eventListeners.get(event);
    if (cur === undefined) return;
    const next = removeFromSlot(cur, entry);
    if (next === cur) return;
    if (next === undefined) this.eventListeners.delete(event);
    else this.eventListeners.set(event, next);
  }

  private addErrorEntry(fn: ErrorHandler, once: boolean): Unsubscribe {
    const entry: ListenerEntry<ErrorHandler> = { fn, once };
    this.errorListeners = addToSlot(this.errorListeners, entry);
    return () => this.removeErrorEntry(entry);
  }

  private removeErrorEntry(entry: ListenerEntry<ErrorHandler>): void {
    this.errorListeners = removeFromSlot(this.errorListeners, entry);
  }

  private emitEvent<K extends keyof EventSubEvents>(event: K, arg: EventSubEvents[K][0]): void {
    this.dispatchEvent(event, arg);
  }

  private dispatchEvent(event: string, arg: unknown): void {
    if (this.eventListeners.size === 0) return;
    const slot = this.eventListeners.get(event);
    if (slot === undefined) return;

    if (!isEntryArray(slot)) {
      if (slot.once) this.eventListeners.delete(event);
      try {
        (slot.fn as (arg: unknown) => void)(arg);
      } catch (e) {
        this.fail(new EventSubWebSocketError(`Listener for "${event}" threw`, false, e));
      }
      return;
    }

    for (const entry of slot) {
      if (entry.once) this.removeEventEntry(event, entry);
      try {
        (entry.fn as (arg: unknown) => void)(arg);
      } catch (e) {
        this.fail(new EventSubWebSocketError(`Listener for "${event}" threw`, false, e));
      }
    }
  }

  // ───────── connection lifecycle ─────────

  private open(url: string, soft: boolean): void {
    this.status = soft ? "soft-reconnect" : "connecting";
    this.log(`${soft ? "Soft reconnect" : "Connecting"} to ${url}`);

    let ws: WebSocket;
    try {
      ws = this.createWebSocket(url, this.headers);
    } catch (e) {
      this.fail(new EventSubWebSocketError("Failed to create WebSocket", false, e));
      this.scheduleReconnect();
      return;
    }

    if (soft) this.oldWs = this.ws;
    this.ws = ws;

    // Covers the whole way to `session_welcome`, not just the TCP/TLS/upgrade part.
    clearTimeout(this.connectTimer);
    this.connectTimer = setTimeout(() => {
      this.connectTimer = undefined;
      this.log(`No session_welcome within ${this.connectTimeoutMs}ms`);
      this.scheduleReconnect();
    }, this.connectTimeoutMs);

    ws.onmessage = (ev) => {
      if (ws !== this.ws && ws !== this.oldWs) return;
      this.onData(ev.data);
    };
    ws.onerror = (ev) => {
      if (ws !== this.ws && ws !== this.oldWs) return;
      this.fail(EventSubWebSocketError.fromEvent(ev));
    };
    ws.onclose = (ev) => {
      if (ws === this.oldWs) {
        this.oldWs = undefined;
        this.log("Old socket closed by server");
        return;
      }
      if (ws !== this.ws) return;
      this.onClose(ev);
    };
  }

  private onClose(ev: CloseEvent): void {
    const terminal = ev.code === 4001 && this.status !== "soft-reconnect";
    if (terminal) {
      this.log(`Connection closed (${ev.code}): inbound traffic not allowed. Not reconnecting.`);
      this.shutdown();
      this.fail(new EventSubWebSocketError("Connection closed (4001): inbound traffic not allowed.", true));
    } else {
      if (ev.code === 4003) {
        this.log("Connection closed (4003): connection unused. Reconnecting.");
      }
      this.scheduleReconnect(ev.code !== 4003);
    }
    this.emitEvent("close", ev);
  }

  private scheduleReconnect(immediate = true): void {
    if (this.status === "closed" || this.status === "backoff") return;
    this.teardown();

    if (this.retries >= this.maxRetries) {
      this.status = "closed";
      this.fail(new EventSubWebSocketError("Max reconnect retries reached. Giving up.", true));
      return;
    }

    const attempt = this.retries++;
    let delay = 0;
    if (attempt > 0 || !immediate) {
      const exponent = immediate ? attempt - 1 : attempt;
      delay = Math.min(this.reconnectDelayMs * 2 ** exponent, this.maxReconnectDelayMs);
      delay *= 0.8 + Math.random() * 0.4;
    }

    this.status = "backoff";
    this.log(`Reconnect in ${Math.round(delay)}ms (attempt ${attempt + 1})`);
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = undefined;
      this.open(this.wsUrl, false);
    }, delay);
  }

  private shutdown(): void {
    this.teardown();
    this.status = "closed";
  }

  private teardown(): void {
    clearTimeout(this.connectTimer);
    clearTimeout(this.reconnectTimer);
    clearInterval(this.watchdogTimer);
    this.connectTimer = this.reconnectTimer = this.watchdogTimer = undefined;
    this.detach(this.ws);
    this.detach(this.oldWs);
    this.ws = this.oldWs = undefined;
  }

  private detach(ws: WebSocket | undefined): void {
    if (ws === undefined) return;
    ws.onmessage = ws.onerror = ws.onclose = ws.onopen = null;
    if (ws.readyState === CONNECTING || ws.readyState === OPEN) {
      try {
        ws.close(1000);
      } catch {
        /* already going away */
      }
    }
  }

  /** Stale-connection detector: one interval per session, nothing is allocated per message. */
  private armWatchdog(keepaliveSec: number): void {
    clearInterval(this.watchdogTimer);
    const staleAfter = this.keepaliveTimeoutMs ?? (keepaliveSec > 0 ? keepaliveSec : 10) * 2_000;
    const period = Math.max(10, Math.ceil(staleAfter / 4));
    this.lastActivity = Date.now();
    this.watchdogTimer = setInterval(() => {
      const silence = Date.now() - this.lastActivity;
      if (silence > staleAfter) {
        this.log(`Connection stale. Silent for ${Math.round(silence / 1000)}s.`);
        this.scheduleReconnect();
      }
    }, period);
  }

  // ───────── inbound ─────────

  private onData(data: unknown): void {
    if (typeof data !== "string") return;
    this.lastActivity = Date.now(); // any traffic proves the link is alive

    try {
      const msg = JSON.parse(data) as EventSubMessage;
      switch (
        msg.metadata.message_type // hot types first
      ) {
        case "notification":
          this.retries = 0;
          this.onNotification(msg as AnyNotificationMessage);
          break;
        case "session_keepalive":
          this.retries = 0;
          this.emitEvent("keepalive", msg as KeepAliveMessage);
          break;
        case "session_welcome":
          this.onWelcome(msg as WelcomeMessage);
          break;
        case "session_reconnect":
          this.onReconnect(msg as ReconnectMessage);
          break;
        case "revocation":
          this.emitEvent("revocation", msg as RevocationMessage);
          break;
        default:
          this.log("Unknown message type:", msg);
      }
    } catch (e) {
      // malformed JSON must not kill the socket handler
      this.fail(new EventSubWebSocketError("Failed to handle incoming message", false, e));
    }
  }

  private onNotification(msg: AnyNotificationMessage): void {
    if (this.eventListeners.size === 0) return;
    this.dispatchEvent("notification", msg);
    this.dispatchEvent(msg.metadata.subscription_type, msg.payload.event);
  }

  private onWelcome(msg: WelcomeMessage): void {
    const soft = this.status === "soft-reconnect";

    clearTimeout(this.connectTimer);
    this.connectTimer = undefined;
    if (soft) {
      this.retries = 0;
      this.log("Soft reconnect successful. Closing old connection.");
      this.detach(this.oldWs);
      this.oldWs = undefined;
    }

    this.status = "running";
    const session = msg.payload.session;
    this.armWatchdog(session.keepalive_timeout_seconds);

    if (soft && this._sessionId !== undefined && session.id !== this._sessionId) {
      this.log(`sessionId changed during soft reconnect: ${this._sessionId} -> ${session.id}`);
    }
    this._sessionId = session.id;

    // Emit last: a throwing listener must not leave the session half set up.
    this.emitEvent("welcome", msg);
    if (this.connected) this.emitEvent("new-session", session.id);
  }

  private onReconnect(msg: ReconnectMessage): void {
    if (this.status === "running") this.open(msg.payload.session.reconnect_url, true);
    else this.log(`Ignoring reconnect request in state ${this.status}`);
    this.emitEvent("reconnect", msg);
  }

  // ───────── errors ─────────

  private fail(error: EventSubWebSocketError): void {
    const slot = this.errorListeners;
    if (slot === undefined) {
      this.log(error.message, error.cause ?? "");
      return;
    }

    if (!isEntryArray(slot)) {
      if (slot.once) this.errorListeners = undefined;
      try {
        slot.fn(error);
      } catch (e) {
        this.log("Error listener threw:", e);
      }
      return;
    }

    for (const entry of slot) {
      if (entry.once) this.removeErrorEntry(entry);
      try {
        entry.fn(error);
      } catch (e) {
        this.log("Error listener threw:", e);
      }
    }
  }
}
