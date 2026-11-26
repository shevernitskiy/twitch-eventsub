export interface EventSubEventMap {
  "channel.chat.message": ChatMessageEvent;
  "channel.update": ChannelUpdateEvent;
  "stream.online": StreamOnlineEvent;
  "stream.offline": StreamOfflineEvent;
  "user.whisper.message": WhisperMessageEvent;
}

export type ChannelUpdateEvent = {
  broadcaster_user_id: string;
  broadcaster_user_login: string;
  broadcaster_user_name: string;
  title: string;
  language: string;
  category_id: string;
  category_name: string;
  content_classification_labels: string[];
};

export type StreamOnlineEvent = {
  id: string;
  broadcaster_user_id: string;
  broadcaster_user_login: string;
  broadcaster_user_name: string;
  type: string;
  started_at: string;
};

export type StreamOfflineEvent = {
  broadcaster_user_id: string;
  broadcaster_user_login: string;
  broadcaster_user_name: string;
};

export type WhisperMessageEvent = {
  from_user_id: string;
  from_user_login: string;
  from_user_name: string;
  to_user_id: string;
  to_user_login: string;
  to_user_name: string;
  whisper_id: string;
  whisper: {
    text: string;
  };
};

export type ChatMessageEvent = {
  broadcaster_user_id: string;
  broadcaster_user_login: string;
  broadcaster_user_name: string;
  source_broadcaster_user_id: string | null;
  source_broadcaster_user_login: string | null;
  source_broadcaster_user_name: string | null;
  chatter_user_id: string;
  chatter_user_login: string;
  chatter_user_name: string;
  message_id: string;
  source_message_id: string | null;
  is_source_only: boolean | null;
  message: {
    text: string;
    fragments: {
      type: string;
      text: string;
      cheermote: string | null;
      emote: string | null;
      mention: string | null;
    }[];
  };
  color: string;
  badges: {
    set_id: string;
    id: string;
    info: string;
  }[];
  source_badges:
    | {
        set_id: string;
        id: string;
        info: string;
      }[]
    | null;
  message_type: string;
  cheer: {
    bits: number;
  } | null;
  reply: {
    parent_message_id: string;
    parent_message_body: string;
    parent_user_id: string;
    parent_user_login: string;
    parent_user_name: string;
    parent_thread_message_id: string;
    parent_thread_user_id: string;
    parent_thread_user_login: string;
    parent_thread_user_name: string;
  } | null;
  channel_points_custom_reward_id: string | null;
  channel_points_animation_id: string | null;
};

export type WelcomeMessage = {
  metadata: {
    message_id: string;
    message_type: "session_welcome";
    message_timestamp: string;
  };
  payload: {
    session: {
      id: string;
      status: string;
      connected_at: string;
      keepalive_timeout_seconds: number;
      reconnect_url: string | null;
      recovery_url: string | null;
    };
  };
};

export type KeepAliveMessage = {
  metadata: {
    message_id: string;
    message_type: "session_keepalive";
    message_timestamp: string;
  };
  payload: Record<string | number | symbol, never>;
};

export type ReconnectMessage = {
  metadata: {
    message_id: string;
    message_type: "session_reconnect";
    message_timestamp: string;
  };
  payload: {
    session: {
      id: string;
      status: string;
      keepalive_timeout_seconds: number | null;
      reconnect_url: string;
      connected_at: string;
    };
  };
};

export type NotificationMessage<T extends keyof EventSubEventMap = keyof EventSubEventMap> = {
  metadata: {
    message_id: string;
    message_type: "notification";
    message_timestamp: string;
    subscription_type: T;
    subscription_version: string;
  };
  payload: {
    subscription: {
      id: string;
      status: string;
      type: T;
      version: string;
      cost: number;
      condition: Record<string, string>;
      transport: {
        method: string;
        session_id: string;
      };
      created_at: string;
    };
    event: EventSubEventMap[T];
  };
};

export type AnyNotificationMessage = {
  [K in keyof EventSubEventMap]: NotificationMessage<K>;
}[keyof EventSubEventMap];

export type RevocationMessage = {
  metadata: {
    message_id: string;
    message_type: "revocation";
    message_timestamp: string;
  };
  payload: {
    subscription: {
      id: string;
      status: string;
      type: string;
      version: string;
      cost: number;
      condition: Record<string, string>;
      transport: {
        method: string;
        session_id: string;
      };
      created_at: string;
    };
  };
};

export type EventSubMessage =
  WelcomeMessage | KeepAliveMessage | ReconnectMessage | RevocationMessage | AnyNotificationMessage;
