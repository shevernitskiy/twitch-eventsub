# 📡 twitch-eventsub

[![npm](https://img.shields.io/npm/v/@shevernitskiy/twitch-eventsub?logo=npm&style=flat&labelColor=000)](https://www.npmjs.com/package/@shevernitskiy/twitch-eventsub)
[![JSR](https://jsr.io/badges/@shevernitskiy/twitch-eventsub)](https://jsr.io/@shevernitskiy/twitch-eventsub)
![bun](https://img.shields.io/badge/bun-1.4.5-black?style=flat&logo=bun&logoColor=white)
![dependencies](https://img.shields.io/badge/dependencies-0-green?style=flat&labelColor=000)
![types](https://img.shields.io/badge/types-TypeScript-blue?style=flat&labelColor=000)
[![license](https://img.shields.io/github/license/shevernitskiy/twitch-eventsub?style=flat&labelColor=000)](https://github.com/shevernitskiy/twitch-eventsub/blob/master/LICENSE)

A zero-dependency, fully typed Twitch EventSub WebSocket client.

`twitch-eventsub` manages the WebSocket transport: connection lifecycle, keepalive watchdog, soft and hard reconnects, and
type-safe event dispatch. Subscription management stays in your application and can use the Twitch Helix API.

The runtime has no dependencies and no Node-specific APIs, so it works in browsers, Web Workers, Bun, Deno, and Node 22+.
The JSR package ships TypeScript source as-is; the npm package ships compiled ESM with type declarations.

- 79 typed EventSub subscription types;
- Typed topic listeners with payload narrowing from the subscription name;
- Full raw notifications with subscription metadata;
- Automatic soft reconnect on `session_reconnect`;
- Hard reconnect with exponential backoff and jitter;
- Connect timeout and keepalive watchdog;
- Copy-on-write listener storage with no dispatch allocation on the hot path;
- Pluggable WebSocket factory for proxies, custom transports, and tests.

> [!NOTE]
> This is an unofficial client. It implements Twitch's public EventSub WebSocket protocol, but Twitch may change the
> protocol without notice.

---

## 📦 Installation

### npm

```bash
npm install @shevernitskiy/twitch-eventsub
```

### JSR

```bash
bunx jsr add @shevernitskiy/twitch-eventsub
deno add jsr:@shevernitskiy/twitch-eventsub
```

```ts
import { EventSubWebSocket } from "@shevernitskiy/twitch-eventsub";
```

The JSR package is published as TypeScript source, without a build step. The npm package is compiled to ESM with `.d.ts`
declarations.

---

## 🚀 Quick start

```ts
import { EventSubWebSocket } from "@shevernitskiy/twitch-eventsub";

const client = new EventSubWebSocket();

client.onEvent("stream.online", (event) => {
  console.log(`${event.broadcaster_user_name} is live`);
  console.log(`Started at ${event.started_at}`);
});

client.onEvent("channel.chat.message", (event) => {
  console.log(`${event.chatter_user_name}: ${event.message.text}`);
});

client.onEvent("new-session", (sessionId) => {
  console.log(`EventSub session: ${sessionId}`);
});

client.onError((error) => {
  console.error(error.message, error.cause);
});

client.start();
```

The payload type is inferred from the event name. For example, `stream.online` always receives `StreamOnlineEvent`, while
`channel.chat.message` receives `ChatMessageEvent`.

### Creating subscriptions and the 10-second rule

The WebSocket transport does not create subscriptions by itself. After Twitch sends `session_welcome`, you have **10 seconds**
to create at least one EventSub subscription. Otherwise, Twitch closes the connection with code `4003` (`Connection unused`).
This is a server-side subscription deadline; `connectTimeoutMs` in this client only controls how long the client waits for
`session_welcome`.

Create subscriptions through the Twitch Helix API and pass the WebSocket session ID in `transport.session_id`. WebSocket
subscriptions require a **user access token**; an app access token is rejected.

The library's `new-session` event is the convenient hook for this. It runs after every accepted `session_welcome`, and its
argument is the current session ID. `client.sessionId` is updated before the event is emitted, so the two values are equivalent.
The event fires for initial connections and reconnects. The ID can remain the same or change, so compare it if your application
needs to detect a new logical session.

```ts
import { EventSubWebSocket } from "@shevernitskiy/twitch-eventsub";

const client = new EventSubWebSocket();
const clientId = process.env.TWITCH_CLIENT_ID!;
const accessToken = process.env.TWITCH_ACCESS_TOKEN!;

const subscriptions = [
  {
    type: "stream.online",
    version: "1",
    condition: { broadcaster_user_id: "123456" },
  },
  {
    type: "channel.follow",
    version: "2",
    condition: {
      broadcaster_user_id: "123456",
      moderator_user_id: "123456",
    },
  },
];

async function subscribeAll(sessionId: string): Promise<void> {
  await Promise.all(
    subscriptions.map(async (subscription) => {
      const response = await fetch("https://api.twitch.tv/helix/eventsub/subscriptions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${accessToken}`,
          "Client-Id": clientId,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...subscription,
          transport: {
            method: "websocket",
            session_id: sessionId,
          },
        }),
      });

      if (response.ok || response.status === 409) return;

      throw new Error(`Failed to create ${subscription.type}: ${await response.text()}`);
    }),
  );
}

let activeSessionId = "";

client.onEvent("new-session", (sessionId) => {
  if (sessionId === activeSessionId) return;

  activeSessionId = sessionId;
  void subscribeAll(sessionId).catch(console.error);
});

client.start();
```

A `409` response means that the same subscription already exists. It is expected if Twitch has already transferred the
subscription to a new session during a server-requested reconnect; the example treats it as success.

### Stopping

```ts
const off = client.onEvent("stream.online", handler);

off();
client.stop();
```

`stop()` closes the socket, cancels pending reconnects, and keeps listeners so that `start()` can be called again later.

---

## 🧠 Session lifecycle and reconnects

### Initial connection

1. The client opens `wss://eventsub.wss.twitch.tv/ws` and waits for `session_welcome`.
2. The client stores `payload.session.id`, then emits `welcome` followed by `new-session`.
3. The application must create at least one subscription through Helix within 10 seconds, using that session ID as
   `transport.session_id`.
4. If no subscription is created in time, Twitch closes the connection with code `4003`.
5. Every notification is dispatched to the generic `notification` listener and to the listener for its subscription type.

`new-session` is a client event, not a separate Twitch protocol message. The library emits it after every accepted
`session_welcome`, including reconnects. It does **not** guarantee that the ID changed: a reconnect can emit the same ID again.

See the official [Welcome message](https://dev.twitch.tv/docs/eventsub/handling-websocket-events/#welcome-message) and
[Managing subscriptions](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscribing-to-events) documentation.

### Server-requested reconnect (soft reconnect)

Twitch sends `session_reconnect` about 30 seconds before it needs to close the current edge connection. The message contains a
`reconnect_url` that must be used unchanged.

The client implements the uninterrupted reconnect flow:

1. It opens `reconnect_url` immediately.
2. The old socket stays open and continues delivering notifications.
3. After the new socket receives `session_welcome`, the client updates the session ID, emits `welcome` and `new-session`, and
   closes the old socket.
4. Twitch transfers the existing subscriptions to the new connection, so they do not need to be created again. If the session
   ID changes, the `new-session` handler still runs; a duplicate create request is rejected by Twitch and can be ignored.

If the new socket does not connect, or the old socket is not closed within the reconnect grace period, Twitch closes it with
code `4004`.

See the official [Reconnect message](https://dev.twitch.tv/docs/eventsub/handling-websocket-events/#reconnect-message)
documentation.

### Lost connection (hard reconnect)

A network failure, reconnectable socket error, connect timeout, or stale connection is different from `session_reconnect`. The
client reconnects to the base EventSub URL with exponential backoff and receives a new `session_welcome`.

Subscriptions attached to a disconnected WebSocket session are disabled. After the hard reconnect:

- the session ID is normally different;
- `new-session` fires with the new ID;
- subscriptions must be recreated for the new ID within the 10-second window;
- events lost while the connection was down are not replayed.

See the official [Which events is my WebSocket subscribed to?](https://dev.twitch.tv/docs/eventsub/handling-websocket-events/#which-events-is-my-websocket-subscribed-to)
documentation.

---

## ⚙️ API

```ts
const client = new EventSubWebSocket({
  keepaliveTimeoutSec: 30,
  connectTimeoutMs: 10_000,
  maxRetries: 5,
  log: (...args) => console.log(...args),
});
```

### Constructor options

| Option                | Type                           | Default                         | Description                                                                                |
| --------------------- | ------------------------------ | ------------------------------- | ------------------------------------------------------------------------------------------ |
| `keepaliveTimeoutSec` | `number`                       | —                               | Requested server keepalive interval in seconds. Twitch accepts 10–600.                     |
| `headers`             | `Record<string, string>`       | `{}`                            | Handshake headers passed to `createWebSocket`. Browsers cannot override WebSocket headers. |
| `createWebSocket`     | `(url, headers) => WebSocket`  | global `WebSocket`              | Custom socket factory for proxies, custom transports, or a fake socket in tests.           |
| `maxRetries`          | `number`                       | `5`                             | Consecutive failed reconnects before giving up. `Infinity` is allowed.                     |
| `reconnectDelayMs`    | `number`                       | `5000`                          | Base of the exponential backoff. The first retry is immediate.                             |
| `maxReconnectDelayMs` | `number`                       | `30000`                         | Backoff ceiling.                                                                           |
| `connectTimeoutMs`    | `number`                       | `10000`                         | Maximum time from opening the socket to `session_welcome`.                                 |
| `keepaliveTimeoutMs`  | `number`                       | `2 × keepalive_timeout_seconds` | Silence threshold. Longer silence means the connection is stale.                           |
| `log`                 | `(...args: unknown[]) => void` | —                               | Diagnostic logger. Without it, internal diagnostics are discarded.                         |

### Methods

| Method                      | Returns       | Description                                                 |
| --------------------------- | ------------- | ----------------------------------------------------------- |
| `onEvent(event, handler)`   | `Unsubscribe` | Listen to a lifecycle, diagnostic, or EventSub topic event. |
| `onceEvent(event, handler)` | `Unsubscribe` | The same as `onEvent`, but removed after the first event.   |
| `onError(handler)`          | `Unsubscribe` | Listen to client errors.                                    |
| `onceError(handler)`        | `Unsubscribe` | The same as `onError`, but removed after the first error.   |
| `start()`                   | `this`        | Opens the connection. Calling it while active is a no-op.   |
| `stop()`                    | `void`        | Closes the socket and cancels reconnects.                   |

Every listener method returns an idempotent `Unsubscribe` function.

### Properties

| Property        | Type      | Description                                                               |
| --------------- | --------- | ------------------------------------------------------------------------- |
| `connected`     | `boolean` | `true` while running or performing a soft reconnect.                      |
| `sessionId`     | `string`  | Current EventSub session ID, or an empty string before the first welcome. |
| `lastKeepalive` | `number`  | Timestamp of the last inbound activity.                                   |
| `wsUrl`         | `string`  | Effective WebSocket URL, including the requested keepalive interval.      |

`EventSubWebSocket.WS_URL` contains the default Twitch EventSub URL.

---

## 📨 Events

Lifecycle and diagnostic events are subscribed with `onEvent()` or `onceEvent()`:

| Event          | Argument                 | When                                                                     |
| -------------- | ------------------------ | ------------------------------------------------------------------------ |
| `new-session`  | `string`                 | An accepted `session_welcome`; fires for initial and reconnect sessions. |
| `welcome`      | `WelcomeMessage`         | The server sent `session_welcome`; emitted before `new-session`.         |
| `reconnect`    | `ReconnectMessage`       | The server sent `session_reconnect`.                                     |
| `keepalive`    | `KeepAliveMessage`       | The server sent `session_keepalive`.                                     |
| `revocation`   | `RevocationMessage`      | Twitch revoked a subscription.                                           |
| `close`        | `CloseEvent`             | The active socket closed before the reconnect decision.                  |
| `notification` | `AnyNotificationMessage` | Any raw notification, including notifications with unknown topic types.  |

Topic listeners use the subscription type as the event name:

```ts
client.onEvent("channel.follow", (event) => {
  console.log(`${event.user_name} followed ${event.broadcaster_user_name}`);
});

client.onEvent("channel.subscription.gift", (event) => {
  console.log(`${event.total} gift subscriptions`);
});
```

A topic listener receives `payload.event`. Use the `notification` listener when subscription metadata is needed.

---

## 🧩 Types

The root entry re-exports every public type:

```ts
import type {
  AnyNotificationMessage,
  ChatMessageEvent,
  EventSubEventMap,
  EventSubMessage,
  KeepAliveMessage,
  NotificationMessage,
  ReconnectMessage,
  RevocationMessage,
  StreamOnlineEvent,
  WelcomeMessage,
} from "@shevernitskiy/twitch-eventsub";
```

- `EventSubEventMap` maps subscription names to their payload types;
- `NotificationMessage<T>` describes a notification for one subscription type;
- `AnyNotificationMessage` is the discriminated union of all typed notifications;
- `EventSubMessage` is the union of all protocol messages;
- every EventSub event payload has its own exported type.

The event map is the source of truth for supported names:

```ts
import type { EventSubEventMap } from "@shevernitskiy/twitch-eventsub";

type SubscriptionType = keyof EventSubEventMap;
type SubscriptionPayload<T extends SubscriptionType> = EventSubEventMap[T];
```

### Supported subscription types

| Prefix      | Typed types |
| ----------- | ----------: |
| `automod`   |           4 |
| `channel`   |          66 |
| `conduit`   |           1 |
| `drop`      |           1 |
| `extension` |           1 |
| `stream`    |           2 |
| `user`      |           4 |
| **Total**   |      **79** |

See [`src/types.ts`](./src/types.ts) for the complete map and payload definitions.

---

## 🛡️ Errors and reconnects

Client errors are instances of `EventSubWebSocketError` with a `fatal` flag and an optional `cause`:

```ts
import { EventSubWebSocketError } from "@shevernitskiy/twitch-eventsub";

client.onError((error: EventSubWebSocketError) => {
  console.error(error.message, {
    fatal: error.fatal,
    cause: error.cause,
  });
});
```

- A socket error, malformed JSON, or a listener exception is reported as non-fatal;
- Exceptions thrown by one listener do not prevent other listeners from running;
- The first reconnect attempt is immediate; later attempts use exponential backoff with ±20% jitter;
- `maxRetries` is reset after a successful welcome;
- close code `4001` is terminal because the client sent forbidden inbound traffic;
- close code `4003` is terminal because no subscription was created within Twitch's 10-second window;
- close code `4004` means the server-requested reconnect grace period expired;
- when the retry limit is exhausted, the client closes and reports a fatal error.

If no error listener is registered, errors are passed to `log`. With no `log` callback, diagnostics are discarded.

---

## 🧪 Tests

```bash
bun test
bun run typecheck
bun run format
```

Tests use a fake WebSocket and never connect to Twitch. They cover dispatch, listener lifecycle, error isolation, connect
timeouts, the keepalive watchdog, reconnect backoff, terminal close codes, soft reconnects, browser fallback, and
compile-time event/payload checks.

---

## ⚠️ Limitations

- **Subscriptions are not managed by the client.** Create, update, and delete them through the Twitch Helix API.
- **The 10-second subscription deadline belongs to the application.** Create at least one subscription after `new-session`.
- **A hard reconnect creates a new session.** Recreate subscriptions for the new session ID; a server-requested soft reconnect
  already carries them over.
- **Events lost during a hard reconnect are not replayed.**
- **The client never sends WebSocket messages.** EventSub WebSocket traffic is server-to-client only.
- **Browser WebSocket headers cannot be customized.** `headers` works only with runtimes that support them, such as Node and
  Bun, or with a custom `createWebSocket` factory.
- **No subscription batching or rate limiting.** The application controls Helix requests.
- **Unknown notification topics are not typed.** They still reach the raw `notification` listener.

---

## 🔗 Links

- [GitHub repository](https://github.com/shevernitskiy/twitch-eventsub)
- [npm package](https://www.npmjs.com/package/@shevernitskiy/twitch-eventsub)
- [JSR package](https://jsr.io/@shevernitskiy/twitch-eventsub)
- [Twitch EventSub WebSocket documentation](https://dev.twitch.tv/docs/eventsub/handling-websocket-events/)
- [Twitch EventSub subscription documentation](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/)
- [Type definitions](./src/types.ts)
- [Client source](./src/eventsub.ts)

---

## 📄 License

MIT — see the [LICENSE](./LICENSE) file.
