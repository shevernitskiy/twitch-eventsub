import { afterEach, describe, expect, test } from "bun:test";

import {
  defaultCreateWebSocket,
  type EventSubEventMap,
  type EventSubOptions,
  EventSubWebSocket,
  EventSubWebSocketError,
  type KeepAliveMessage,
  type NotificationMessage,
  type ReconnectMessage,
  type RevocationMessage,
  type StreamOnlineEvent,
  type WelcomeMessage,
} from "../src/eventsub.ts";

// ───────────────────────────── test harness ─────────────────────────────

class FakeWebSocket {
  readonly url: string;
  readonly headers: Record<string, string>;
  readyState = 0; // CONNECTING
  closedCodes: number[] = [];

  onopen: ((ev: Event) => void) | null = null;
  onmessage: ((ev: MessageEvent) => void) | null = null;
  onerror: ((ev: Event) => void) | null = null;
  onclose: ((ev: CloseEvent) => void) | null = null;

  constructor(url: string, headers: Record<string, string>) {
    this.url = url;
    this.headers = headers;
  }

  send(_data: string): void {}

  close(code = 1000): void {
    this.closedCodes.push(code);
    if (this.readyState === 3) return;
    this.readyState = 3; // CLOSED
    this.onclose?.(new CloseEvent("close", { code }));
  }

  serverOpen(): void {
    this.readyState = 1; // OPEN
    this.onopen?.(new Event("open"));
  }

  serverSendRaw(data: unknown): void {
    this.onmessage?.({ data } as MessageEvent);
  }

  serverSend(msg: unknown): void {
    this.serverSendRaw(JSON.stringify(msg));
  }

  serverWelcome(sessionId = "sess-1", keepaliveSec = 10): WelcomeMessage {
    this.readyState = 1;
    const msg: WelcomeMessage = {
      metadata: {
        message_id: `msg-welcome-${sessionId}`,
        message_type: "session_welcome",
        message_timestamp: "2026-01-01T00:00:00Z",
      },
      payload: {
        session: {
          id: sessionId,
          status: "connected",
          connected_at: "2026-01-01T00:00:00Z",
          keepalive_timeout_seconds: keepaliveSec,
          reconnect_url: null,
          recovery_url: null,
        },
      },
    };
    this.serverSend(msg);
    return msg;
  }

  serverKeepalive(): KeepAliveMessage {
    const msg: KeepAliveMessage = {
      metadata: {
        message_id: "msg-keepalive",
        message_type: "session_keepalive",
        message_timestamp: "2026-01-01T00:00:01Z",
      },
      payload: {},
    };
    this.serverSend(msg);
    return msg;
  }

  serverReconnect(reconnectUrl = "wss://eventsub.wss.twitch.tv/ws?reconnect=1"): ReconnectMessage {
    const msg: ReconnectMessage = {
      metadata: {
        message_id: "msg-reconnect",
        message_type: "session_reconnect",
        message_timestamp: "2026-01-01T00:00:02Z",
      },
      payload: {
        session: {
          id: "sess-1",
          status: "reconnecting",
          keepalive_timeout_seconds: null,
          reconnect_url: reconnectUrl,
          connected_at: "2026-01-01T00:00:00Z",
        },
      },
    };
    this.serverSend(msg);
    return msg;
  }

  serverRevocation(subId = "sub-1"): RevocationMessage {
    const msg: RevocationMessage = {
      metadata: {
        message_id: "msg-revocation",
        message_type: "revocation",
        message_timestamp: "2026-01-01T00:00:03Z",
      },
      payload: {
        subscription: {
          id: subId,
          status: "authorization_revoked",
          type: "channel.update",
          version: "2",
          cost: 0,
          condition: { broadcaster_user_id: "123" },
          transport: { method: "websocket", session_id: "sess-1" },
          created_at: "2026-01-01T00:00:00Z",
        },
      },
    };
    this.serverSend(msg);
    return msg;
  }

  serverStreamOnline(broadcasterId = "123"): NotificationMessage<"stream.online"> {
    const msg: NotificationMessage<"stream.online"> = {
      metadata: {
        message_id: "msg-notif",
        message_type: "notification",
        message_timestamp: "2026-01-01T00:00:04Z",
        subscription_type: "stream.online",
        subscription_version: "1",
      },
      payload: {
        subscription: {
          id: "sub-1",
          status: "enabled",
          type: "stream.online",
          version: "1",
          cost: 0,
          condition: { broadcaster_user_id: broadcasterId },
          transport: { method: "websocket", session_id: "sess-1" },
          created_at: "2026-01-01T00:00:00Z",
        },
        event: {
          id: "stream-1",
          broadcaster_user_id: broadcasterId,
          broadcaster_user_login: "streamer",
          broadcaster_user_name: "Streamer",
          type: "live",
          started_at: "2026-01-01T00:00:04Z",
        },
      },
    };
    this.serverSend(msg);
    return msg;
  }

  serverClose(code = 1006): void {
    this.close(code);
  }

  serverError(event: Event = new Event("error")): void {
    this.onerror?.(event);
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitFor(predicate: () => boolean, timeoutMs = 1_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (!predicate()) {
    if (Date.now() > deadline) throw new Error("waitFor timed out");
    await sleep(5);
  }
}

function createHarness(options: EventSubOptions = {}) {
  const sockets: FakeWebSocket[] = [];
  const logs: unknown[][] = [];

  const client = new EventSubWebSocket({
    log: (...args) => logs.push(args),
    ...options,
    createWebSocket:
      options.createWebSocket ??
      ((url, headers) => {
        const ws = new FakeWebSocket(url, headers);
        sockets.push(ws);
        return ws as unknown as WebSocket;
      }),
  });

  function socketAt(index: number): FakeWebSocket {
    const ws = sockets[index];
    if (!ws) throw new Error(`Expected socket at index ${index}, got ${sockets.length}`);
    return ws;
  }

  function lastSocket(): FakeWebSocket {
    return socketAt(sockets.length - 1);
  }

  return { client, sockets, logs, socketAt, lastSocket };
}

const activeClients: EventSubWebSocket[] = [];

function track(client: EventSubWebSocket): EventSubWebSocket {
  activeClients.push(client);
  return client;
}

afterEach(() => {
  while (activeClients.length > 0) {
    activeClients.pop()?.stop();
  }
});

// ───────────────────────────── tests ─────────────────────────────

describe("EventSubWebSocket", () => {
  test("initial state, URL options, getters and idempotent start/stop", () => {
    const h1 = createHarness();
    track(h1.client);

    expect(h1.client.connected).toBe(false);
    expect(h1.client.sessionId).toBe("");
    expect(h1.client.lastKeepalive).toBe(0);
    expect(h1.client.wsUrl).toBe("wss://eventsub.wss.twitch.tv/ws");

    expect(h1.client.start()).toBe(h1.client);
    expect(h1.sockets).toHaveLength(1);
    const ws1 = h1.socketAt(0);
    expect(ws1.url).toBe("wss://eventsub.wss.twitch.tv/ws");
    expect(ws1.headers).toEqual({});

    // start() while connecting is a no-op
    h1.client.start();
    expect(h1.sockets).toHaveLength(1);

    let stateInsideWelcome = false;
    let idInsideWelcome = "";
    h1.client.onEvent("welcome", () => {
      stateInsideWelcome = h1.client.connected;
      idInsideWelcome = h1.client.sessionId;
    });

    const closeEvents: CloseEvent[] = [];
    h1.client.onEvent("close", (ev) => closeEvents.push(ev));

    ws1.serverWelcome("s-100", 15);
    expect(stateInsideWelcome).toBe(true);
    expect(idInsideWelcome).toBe("s-100");
    expect(h1.client.connected).toBe(true);
    expect(h1.client.sessionId).toBe("s-100");
    expect(h1.client.lastKeepalive).toBeGreaterThan(0);

    // stop() must not emit "close" and must preserve listeners for restart
    h1.client.stop();
    h1.client.stop();
    expect(h1.client.connected).toBe(false);
    expect(ws1.closedCodes).toEqual([1000]);
    expect(closeEvents).toHaveLength(0);

    const sessions: string[] = [];
    h1.client.onEvent("new-session", (id) => sessions.push(id));
    h1.client.start();
    expect(h1.sockets).toHaveLength(2);
    h1.socketAt(1).serverWelcome("s-200", 15);
    expect(sessions).toEqual(["s-200"]);

    // keepaliveTimeoutSec + headers options
    const h2 = createHarness({
      keepaliveTimeoutSec: 30,
      headers: { "X-Custom": "abc" },
    });
    track(h2.client);
    h2.client.start();
    const ws2 = h2.socketAt(0);
    expect(ws2.url).toBe("wss://eventsub.wss.twitch.tv/ws?keepalive_timeout_seconds=30");
    expect(ws2.headers).toEqual({ "X-Custom": "abc" });

    // invalid keepaliveTimeoutSec
    expect(() => new EventSubWebSocket({ keepaliveTimeoutSec: 0 })).toThrow(EventSubWebSocketError);
    expect(() => new EventSubWebSocket({ keepaliveTimeoutSec: -10 })).toThrow(EventSubWebSocketError);
    expect(() => new EventSubWebSocket({ keepaliveTimeoutSec: 12.5 })).toThrow(EventSubWebSocketError);
    expect(() => new EventSubWebSocket({ keepaliveTimeoutSec: Number.NaN })).toThrow(EventSubWebSocketError);
  });

  test("dispatches notification, topic events, keepalive, revocation and ignores non-string frames", () => {
    const { client, socketAt } = createHarness();
    track(client);

    const rawNotifications: NotificationMessage[] = [];
    const onlineEvents: StreamOnlineEvent[] = [];
    const keepalives: KeepAliveMessage[] = [];
    const revocations: RevocationMessage[] = [];
    const errors: EventSubWebSocketError[] = [];

    client.onEvent("notification", (msg) => rawNotifications.push(msg));
    client.onEvent("stream.online", (ev) => onlineEvents.push(ev));
    client.onEvent("keepalive", (msg) => keepalives.push(msg));
    client.onEvent("revocation", (msg) => revocations.push(msg));
    client.onError((err) => errors.push(err));

    client.start();
    const ws = socketAt(0);
    ws.serverWelcome("s-1", 10);

    ws.serverSendRaw(new Uint8Array([1, 2, 3]));
    ws.serverSendRaw("{bad json");
    expect(errors).toHaveLength(1);
    expect(errors[0]?.fatal).toBe(false);

    ws.serverKeepalive();
    expect(keepalives).toHaveLength(1);

    ws.serverStreamOnline("999");
    expect(rawNotifications).toHaveLength(1);
    expect(onlineEvents).toHaveLength(1);
    expect(onlineEvents[0]?.broadcaster_user_id).toBe("999");

    // Unknown subscription type still reaches "notification" without throwing
    ws.serverSend({
      metadata: {
        message_id: "msg-unknown-topic",
        message_type: "notification",
        message_timestamp: "2026-01-01T00:00:05Z",
        subscription_type: "channel.follow",
        subscription_version: "2",
      },
      payload: {
        subscription: {
          id: "sub-unknown",
          status: "enabled",
          type: "channel.follow",
          version: "2",
          cost: 0,
          condition: { broadcaster_user_id: "123", moderator_user_id: "123" },
          transport: { method: "websocket", session_id: "s-1" },
          created_at: "2026-01-01T00:00:00Z",
        },
        event: { user_id: "456" },
      },
    });
    expect(rawNotifications).toHaveLength(2);
    expect(errors).toHaveLength(1);

    ws.serverRevocation("sub-rev");
    expect(revocations).toHaveLength(1);
    expect(revocations[0]?.payload.subscription.id).toBe("sub-rev");
  });

  test("ListenerSlot transitions 0 <-> 1 <-> 2 <-> 3 <-> 0 and stale disposer safety", () => {
    const { client, socketAt } = createHarness();
    track(client);

    const calls: string[] = [];
    const fn1 = () => calls.push("1");
    const fn2 = () => calls.push("2");
    const fn3 = () => calls.push("3");

    const u1 = client.onEvent("keepalive", fn1);
    const u2 = client.onEvent("keepalive", fn2);
    const u3 = client.onEvent("keepalive", fn3);

    client.start();
    const ws = socketAt(0);
    ws.serverWelcome("s-1");

    ws.serverKeepalive();
    expect(calls).toEqual(["1", "2", "3"]);

    // 3 -> 2 (remove middle)
    u2();
    u2(); // idempotent repeat
    calls.length = 0;
    ws.serverKeepalive();
    expect(calls).toEqual(["1", "3"]);

    // 2 -> 1 (collapse array back to single ListenerEntry)
    u1();
    calls.length = 0;
    ws.serverKeepalive();
    expect(calls).toEqual(["3"]);

    // Re-add fn1 and verify stale u1() cannot remove the new registration
    const u1b = client.onEvent("keepalive", fn1);
    u1();
    calls.length = 0;
    ws.serverKeepalive();
    expect(calls).toEqual(["3", "1"]);

    // 2 -> 1 -> 0
    u3();
    u1b();
    calls.length = 0;
    ws.serverKeepalive();
    expect(calls).toEqual([]);
  });

  test("onceEvent handles re-entrant dispatch and copy-on-write self-unsubscribe", () => {
    const { client, socketAt } = createHarness();
    track(client);

    client.start();
    const ws = socketAt(0);
    ws.serverWelcome("s-1");

    let countOnce = 0;
    let countPersistent = 0;

    client.onceEvent("keepalive", () => {
      countOnce++;
      // Synchronous re-entrant delivery of the exact same event
      ws.serverKeepalive();
    });
    const unsubPersistent = client.onEvent("keepalive", () => {
      countPersistent++;
      if (countPersistent === 1) unsubPersistent();
    });

    ws.serverKeepalive();
    expect(countOnce).toBe(1);
    // Once-first ran re-entrant (countPersistent -> 1, self-unsubbed), so outer loop still saw snapshot entry (2)
    expect(countPersistent).toBe(2);

    ws.serverKeepalive();
    expect(countOnce).toBe(1);
    expect(countPersistent).toBe(2);
  });

  test("error isolation across listeners, onError and no-recurse fail()", () => {
    const { client, socketAt, logs } = createHarness();
    track(client);

    const onlineCalls: string[] = [];
    const welcomeSessions: string[] = [];
    const errors: string[] = [];

    client.onEvent("notification", () => {
      throw new Error("notification boom");
    });
    client.onEvent("stream.online", (ev) => {
      onlineCalls.push(ev.id);
    });
    client.onEvent("welcome", () => {
      throw new Error("welcome boom");
    });
    client.onEvent("new-session", (id) => {
      welcomeSessions.push(id);
    });
    client.onEvent("close", () => {
      throw new Error("close boom");
    });

    // Without error listeners, errors are logged instead of throwing
    client.start();
    const ws1 = socketAt(0);
    ws1.serverWelcome("s-1");
    expect(client.connected).toBe(true);
    expect(welcomeSessions).toEqual(["s-1"]);
    expect(logs.some((entry) => String(entry[1]).includes('Listener for "welcome" threw'))).toBe(true);

    // Register 2 error listeners where the 1st throws -> 2nd still runs, no recursion
    let secondErrorCalls = 0;
    client.onError(() => {
      throw new Error("error listener boom");
    });
    client.onError((err) => {
      errors.push(err.message);
      secondErrorCalls++;
    });

    ws1.serverStreamOnline("123");
    expect(onlineCalls).toEqual(["stream-1"]);
    expect(secondErrorCalls).toBe(1);
    expect(errors).toEqual(['Listener for "notification" threw']);
    expect(logs.some((entry) => entry[1] === "Error listener threw:")).toBe(true);

    // Throwing close listener must not break close/reconnect flow
    ws1.serverClose(4003);
    expect(client.connected).toBe(false);
    expect(errors).toContain('Listener for "close" threw');

    // onceError fires once even on re-entrant error
    const h2 = createHarness();
    track(h2.client);
    let onceErrCount = 0;
    h2.client.onceError(() => {
      onceErrCount++;
      h2.socketAt(0).serverError(new ErrorEvent("error", { message: "nested" }));
    });
    h2.client.start();
    h2.socketAt(0).serverError(new ErrorEvent("error", { message: "first" }));
    expect(onceErrCount).toBe(1);
  });

  test("connectTimeoutMs triggers reconnect when welcome does not arrive", async () => {
    const { client, sockets, socketAt } = createHarness({
      connectTimeoutMs: 30,
      reconnectDelayMs: 10,
      maxRetries: 2,
    });
    track(client);

    client.start();
    expect(sockets).toHaveLength(1);
    socketAt(0).serverOpen(); // TCP open alone is not enough without session_welcome

    await waitFor(() => sockets.length >= 2);
    socketAt(1).serverWelcome("s-recovered");
    expect(client.connected).toBe(true);
    expect(client.sessionId).toBe("s-recovered");
  });

  test("watchdog triggers reconnect on silence and resets on activity", async () => {
    const { client, sockets, socketAt } = createHarness({
      keepaliveTimeoutMs: 60,
      reconnectDelayMs: 10,
      maxRetries: 2,
    });
    track(client);

    client.start();
    const ws1 = socketAt(0);
    ws1.serverWelcome("s-1", 10);

    await sleep(30);
    ws1.serverKeepalive();
    await sleep(30);
    ws1.serverStreamOnline("123");
    expect(sockets).toHaveLength(1);

    await waitFor(() => sockets.length >= 2);
    expect(client.connected).toBe(false);
    socketAt(1).serverWelcome("s-2", 10);
    expect(client.connected).toBe(true);
  });

  test("backoff, maxRetries fatal error and terminal vs reconnectable close codes", async () => {
    // Reconnectable codes: 4000, 4002, 4004, 1006 -> exhaust maxRetries -> fatal
    const h1 = createHarness({
      maxRetries: 2,
      reconnectDelayMs: 15,
      maxReconnectDelayMs: 30,
    });
    track(h1.client);

    const errs: EventSubWebSocketError[] = [];
    h1.client.onError((e) => errs.push(e));

    h1.client.start();
    h1.socketAt(0).serverWelcome("s-1");
    h1.socketAt(0).serverClose(4004); // retry 1 (immediate)

    await waitFor(() => h1.sockets.length === 2);
    h1.socketAt(1).serverClose(4002); // retry 2 (backoff)

    await waitFor(() => h1.sockets.length === 3);
    h1.socketAt(2).serverClose(4000); // retries exhausted -> fatal

    await waitFor(() => errs.some((e) => e.fatal));
    expect(h1.client.connected).toBe(false);
    expect(errs.at(-1)?.fatal).toBe(true);

    // Terminal code: 4001 (inbound traffic) does not reconnect and reports fatal error
    const h2 = createHarness({ maxRetries: 3, reconnectDelayMs: 5 });
    track(h2.client);
    const closes: number[] = [];
    const h2Errs: EventSubWebSocketError[] = [];
    h2.client.onEvent("close", (ev) => closes.push(ev.code));
    h2.client.onError((e) => h2Errs.push(e));

    h2.client.start();
    h2.socketAt(0).serverWelcome("s-term");
    h2.socketAt(0).serverClose(4001);

    await sleep(30);
    expect(h2.sockets).toHaveLength(1);
    expect(h2.client.connected).toBe(false);
    expect(closes).toEqual([4001]);
    expect(h2Errs.some((e) => e.fatal)).toBe(true);

    // 4003 (connection unused) reconnects with backoff and does not reset retries until keepalive/notification
    const h3 = createHarness({ maxRetries: 2, reconnectDelayMs: 15, maxReconnectDelayMs: 30 });
    track(h3.client);
    const h3Errs: EventSubWebSocketError[] = [];
    h3.client.onError((e) => h3Errs.push(e));

    h3.client.start();
    h3.socketAt(0).serverWelcome("s-unused-1");
    h3.socketAt(0).serverClose(4003); // retry 1 (delayed by backoff, not immediate)
    expect(h3.sockets).toHaveLength(1);

    await waitFor(() => h3.sockets.length === 2);
    h3.socketAt(1).serverWelcome("s-unused-2");
    h3.socketAt(1).serverClose(4003); // retry 2 (retries was not reset on welcome)

    await waitFor(() => h3.sockets.length === 3);
    h3.socketAt(2).serverWelcome("s-unused-3");
    h3.socketAt(2).serverClose(4003); // retries exhausted -> fatal

    await waitFor(() => h3Errs.some((e) => e.fatal));
    expect(h3.client.connected).toBe(false);

    // keepalive resets retries after a 4003 recovery; reconnect() forces a backoff reconnect
    const h4 = createHarness({ maxRetries: 1, reconnectDelayMs: 15, maxReconnectDelayMs: 30 });
    track(h4.client);
    const h4Errs: EventSubWebSocketError[] = [];
    h4.client.onError((e) => h4Errs.push(e));

    h4.client.start();
    h4.socketAt(0).serverWelcome("s-rec-1");
    h4.socketAt(0).serverClose(4003); // uses the 1 allowed retry

    await waitFor(() => h4.sockets.length === 2);
    h4.socketAt(1).serverWelcome("s-rec-2");
    h4.socketAt(1).serverKeepalive(); // resets retries back to 0

    h4.client.reconnect();
    expect(h4.client.connected).toBe(false);
    await waitFor(() => h4.sockets.length === 3);
    h4.socketAt(2).serverWelcome("s-rec-3");
    expect(h4.client.connected).toBe(true);
    expect(h4Errs).toHaveLength(0);
  });

  test("soft-reconnect keeps old socket until welcome, ignores early oldWs close, and always emits new-session", async () => {
    // 1) Normal soft-reconnect: same session id -> still emits new-session; oldWs closed silently after new welcome
    const h1 = createHarness();
    track(h1.client);

    const sessions: string[] = [];
    const closes: CloseEvent[] = [];
    const onlineEvents: string[] = [];
    h1.client.onEvent("new-session", (id) => sessions.push(id));
    h1.client.onEvent("close", (ev) => closes.push(ev));
    h1.client.onEvent("stream.online", (ev) => onlineEvents.push(ev.id));

    h1.client.start();
    const ws1 = h1.socketAt(0);
    ws1.serverWelcome("same-id", 10);

    ws1.serverReconnect("wss://eventsub.wss.twitch.tv/ws?token=abc");
    expect(h1.sockets).toHaveLength(2);
    const ws2 = h1.socketAt(1);
    expect(ws2.url).toBe("wss://eventsub.wss.twitch.tv/ws?token=abc");
    expect(h1.client.connected).toBe(true);

    // Duplicate session_reconnect while already in soft-reconnect is ignored
    ws1.serverReconnect("wss://eventsub.wss.twitch.tv/ws?token=duplicate");
    expect(h1.sockets).toHaveLength(2);

    // In-flight notifications on old socket still arrive before new welcome
    ws1.serverStreamOnline("111");
    expect(onlineEvents).toEqual(["stream-1"]);

    ws2.serverWelcome("same-id", 10);
    expect(ws1.closedCodes).toEqual([1000]);
    expect(closes).toHaveLength(0);
    expect(sessions).toEqual(["same-id", "same-id"]);

    // 2) Server closes oldWs early before new welcome -> soft-reconnect continues without aborting
    const h2 = createHarness();
    track(h2.client);
    const h2Sessions: string[] = [];
    const h2Closes: CloseEvent[] = [];
    h2.client.onEvent("new-session", (id) => h2Sessions.push(id));
    h2.client.onEvent("close", (ev) => h2Closes.push(ev));

    h2.client.start();
    const oldWs = h2.socketAt(0);
    oldWs.serverWelcome("id-old", 10);
    oldWs.serverReconnect("wss://eventsub.wss.twitch.tv/ws?token=early");

    const newWs = h2.socketAt(1);
    oldWs.serverClose(1000);
    expect(h2.sockets).toHaveLength(2);
    expect(h2Closes).toHaveLength(0);
    expect(h2.client.connected).toBe(true);

    newWs.serverWelcome("id-new", 10);
    expect(h2Sessions).toEqual(["id-old", "id-new"]);

    // 3) New socket fails during soft-reconnect -> falls back to hard reconnect to base wsUrl
    const h3 = createHarness({ reconnectDelayMs: 10, maxRetries: 2 });
    track(h3.client);
    const h3Closes: number[] = [];
    h3.client.onEvent("close", (ev) => h3Closes.push(ev.code));

    h3.client.start();
    h3.socketAt(0).serverWelcome("id-1", 10);
    h3.socketAt(0).serverReconnect("wss://eventsub.wss.twitch.tv/ws?token=fail");
    h3.socketAt(1).serverClose(1006);

    expect(h3Closes).toEqual([1006]);
    await waitFor(() => h3.sockets.length === 3);
    expect(h3.socketAt(2).url).toBe("wss://eventsub.wss.twitch.tv/ws");
  });

  test("defaultCreateWebSocket handles empty headers, Node { headers }, browser fallback and invalid URL errors", () => {
    const OriginalWebSocket = globalThis.WebSocket;
    try {
      // 1) Empty headers: called with 1 arg; Node-style with headers: passes { headers }
      const calls: { url: string; init: unknown }[] = [];
      class NodeStyleWebSocket {
        constructor(url: string, init?: unknown) {
          if (url === "bad-url") throw new SyntaxError("Invalid URL");
          calls.push({ url, init });
        }
      }
      globalThis.WebSocket = NodeStyleWebSocket as unknown as typeof WebSocket;

      defaultCreateWebSocket("wss://eventsub.wss.twitch.tv/ws", {});
      defaultCreateWebSocket("wss://eventsub.wss.twitch.tv/ws", { "X-Test": "1" });
      expect(calls).toEqual([
        { url: "wss://eventsub.wss.twitch.tv/ws", init: undefined },
        { url: "wss://eventsub.wss.twitch.tv/ws", init: { headers: { "X-Test": "1" } } },
      ]);
      expect(() => defaultCreateWebSocket("bad-url", { "X-Test": "1" })).toThrow(SyntaxError);

      // 2) Browser/Deno style: throws when 2nd arg is an object -> falls back to 1-arg constructor
      const browserCalls: { url: string; argsLen: number }[] = [];
      class BrowserStyleWebSocket {
        constructor(url: string, protocols?: unknown) {
          if (url === "bad-url") throw new SyntaxError("Invalid URL");
          if (protocols !== undefined) throw new SyntaxError("Invalid protocol");
          browserCalls.push({ url, argsLen: protocols === undefined ? 1 : 2 });
        }
      }
      globalThis.WebSocket = BrowserStyleWebSocket as unknown as typeof WebSocket;

      defaultCreateWebSocket("wss://eventsub.wss.twitch.tv/ws", { "X-Test": "1" });
      expect(browserCalls).toEqual([{ url: "wss://eventsub.wss.twitch.tv/ws", argsLen: 1 }]);
      expect(() => defaultCreateWebSocket("bad-url", { "X-Test": "1" })).toThrow(SyntaxError);
    } finally {
      globalThis.WebSocket = OriginalWebSocket;
    }
  });
});

// ───────────────────────────── compile-time checks ─────────────────────────────

function typeChecks(): void {
  const ws = new EventSubWebSocket();

  ws.onEvent("channel.chat.message", (ev) => {
    const _text: string = ev.message.text;
    void _text;
  });

  ws.onEvent("stream.online", (ev) => {
    const _startedAt: string = ev.started_at;
    void _startedAt;
  });

  ws.onEvent("notification", (msg) => {
    const _type: keyof EventSubEventMap = msg.metadata.subscription_type;
    void _type;
  });

  // @ts-expect-error unknown event name
  ws.onEvent("unknown.event", () => {});

  // @ts-expect-error errors must use onError/onceError
  ws.onEvent("error", () => {});

  ws.onEvent("stream.online", (ev) => {
    // @ts-expect-error wrong property on StreamOnlineEvent
    const _text: string = ev.message.text;
    void _text;
  });

  // @ts-expect-error new-session receives string, not number
  ws.onEvent("new-session", (id: number) => {
    void id;
  });

  // @ts-expect-error onError listener receives EventSubWebSocketError
  ws.onError((err: { fatal: string }) => {
    void err;
  });
}
void typeChecks;
