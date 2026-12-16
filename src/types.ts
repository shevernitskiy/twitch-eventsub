/**
 * Map of Twitch EventSub subscription types (latest versions) to their `payload.event` shapes.
 */
export interface EventSubEventMap {
  "automod.message.hold": AutomodMessageHoldEvent;
  "automod.message.update": AutomodMessageUpdateEvent;
  "automod.settings.update": AutomodSettingsUpdateEvent;
  "automod.terms.update": AutomodTermsUpdateEvent;
  "channel.ad_break.begin": ChannelAdBreakBeginEvent;
  "channel.ban": ChannelBanEvent;
  "channel.bits.use": ChannelBitsUseEvent;
  "channel.channel_points_automatic_reward_redemption.add": ChannelPointsAutomaticRewardRedemptionAddEvent;
  "channel.channel_points_custom_reward.add": ChannelPointsCustomRewardAddEvent;
  "channel.channel_points_custom_reward.remove": ChannelPointsCustomRewardRemoveEvent;
  "channel.channel_points_custom_reward.update": ChannelPointsCustomRewardUpdateEvent;
  "channel.channel_points_custom_reward_redemption.add": ChannelPointsCustomRewardRedemptionAddEvent;
  "channel.channel_points_custom_reward_redemption.update": ChannelPointsCustomRewardRedemptionUpdateEvent;
  "channel.charity_campaign.donate": ChannelCharityCampaignDonateEvent;
  "channel.charity_campaign.progress": ChannelCharityCampaignProgressEvent;
  "channel.charity_campaign.start": ChannelCharityCampaignStartEvent;
  "channel.charity_campaign.stop": ChannelCharityCampaignStopEvent;
  "channel.chat.clear": ChannelChatClearEvent;
  "channel.chat.clear_user_messages": ChannelChatClearUserMessagesEvent;
  "channel.chat.message": ChatMessageEvent;
  "channel.chat.message_delete": ChannelChatMessageDeleteEvent;
  "channel.chat.notification": ChannelChatNotificationEvent;
  "channel.chat.user_message_hold": ChannelChatUserMessageHoldEvent;
  "channel.chat.user_message_update": ChannelChatUserMessageUpdateEvent;
  "channel.chat_settings.update": ChannelChatSettingsUpdateEvent;
  "channel.cheer": ChannelCheerEvent;
  "channel.custom_power_up_redemption.add": ChannelCustomPowerUpRedemptionAddEvent;
  "channel.follow": ChannelFollowEvent;
  "channel.goal.begin": ChannelGoalBeginEvent;
  "channel.goal.end": ChannelGoalEndEvent;
  "channel.goal.progress": ChannelGoalProgressEvent;
  "channel.guest_star_guest.update": ChannelGuestStarGuestUpdateEvent;
  "channel.guest_star_session.begin": ChannelGuestStarSessionBeginEvent;
  "channel.guest_star_session.end": ChannelGuestStarSessionEndEvent;
  "channel.guest_star_settings.update": ChannelGuestStarSettingsUpdateEvent;
  "channel.hype_train.begin": ChannelHypeTrainBeginEvent;
  "channel.hype_train.end": ChannelHypeTrainEndEvent;
  "channel.hype_train.progress": ChannelHypeTrainProgressEvent;
  "channel.moderate": ChannelModerateEvent;
  "channel.moderator.add": ChannelModeratorAddEvent;
  "channel.moderator.remove": ChannelModeratorRemoveEvent;
  "channel.poll.begin": ChannelPollBeginEvent;
  "channel.poll.end": ChannelPollEndEvent;
  "channel.poll.progress": ChannelPollProgressEvent;
  "channel.prediction.begin": ChannelPredictionBeginEvent;
  "channel.prediction.end": ChannelPredictionEndEvent;
  "channel.prediction.lock": ChannelPredictionLockEvent;
  "channel.prediction.progress": ChannelPredictionProgressEvent;
  "channel.raid": ChannelRaidEvent;
  "channel.shared_chat.begin": ChannelSharedChatBeginEvent;
  "channel.shared_chat.end": ChannelSharedChatEndEvent;
  "channel.shared_chat.update": ChannelSharedChatUpdateEvent;
  "channel.shield_mode.begin": ChannelShieldModeBeginEvent;
  "channel.shield_mode.end": ChannelShieldModeEndEvent;
  "channel.shoutout.create": ChannelShoutoutCreateEvent;
  "channel.shoutout.receive": ChannelShoutoutReceiveEvent;
  "channel.subscribe": ChannelSubscribeEvent;
  "channel.subscription.end": ChannelSubscriptionEndEvent;
  "channel.subscription.gift": ChannelSubscriptionGiftEvent;
  "channel.subscription.message": ChannelSubscriptionMessageEvent;
  "channel.suspicious_user.message": ChannelSuspiciousUserMessageEvent;
  "channel.suspicious_user.update": ChannelSuspiciousUserUpdateEvent;
  "channel.unban": ChannelUnbanEvent;
  "channel.unban_request.create": ChannelUnbanRequestCreateEvent;
  "channel.unban_request.resolve": ChannelUnbanRequestResolveEvent;
  "channel.update": ChannelUpdateEvent;
  "channel.vip.add": ChannelVipAddEvent;
  "channel.vip.remove": ChannelVipRemoveEvent;
  "channel.warning.acknowledge": ChannelWarningAcknowledgeEvent;
  "channel.warning.send": ChannelWarningSendEvent;
  "conduit.shard.disabled": ConduitShardDisabledEvent;
  "drop.entitlement.grant": DropEntitlementGrantEvent;
  "extension.bits_transaction.create": ExtensionBitsTransactionCreateEvent;
  "stream.offline": StreamOfflineEvent;
  "stream.online": StreamOnlineEvent;
  "user.authorization.grant": UserAuthorizationGrantEvent;
  "user.authorization.revoke": UserAuthorizationRevokeEvent;
  "user.update": UserUpdateEvent;
  "user.whisper.message": WhisperMessageEvent;
}

// ============================================================================
// AutoMod
// ============================================================================

/**
 * Notifies a user if a message was caught by AutoMod for review (`automod.message.hold`, v2).
 *
 * Messages that match any of the channel's private blocked terms or blocked links don't trigger a notification.
 *
 * Authorization:
 * 🤖: `moderator:manage:automod` (for `moderator_user_id`)
 * 👤: `moderator:manage:automod` (matching `moderator_user_id`)
 */
export type AutomodMessageHoldEvent = {
  /** The ID of the broadcaster specified in the request. */
  broadcaster_user_id: string;
  /** The login of the broadcaster specified in the request. */
  broadcaster_user_login: string;
  /** The display name of the broadcaster specified in the request. */
  broadcaster_user_name: string;
  /** The message sender's user ID. */
  user_id: string;
  /** The message sender's login name. */
  user_login: string;
  /** The message sender's display name. */
  user_name: string;
  /** The ID of the held message. */
  message_id: string;
  /** The body of the message. */
  message: {
    /** The contents of the message caught by automod. */
    text: string;
    /** The message, split into text, emote and Cheermote fragments, in order. */
    fragments: {
      /** The type of fragment. Any part of the message that isn't an emote or a Cheermote is `text`. */
      type: "text" | "emote" | "cheermote";
      /** Message text in a fragment. */
      text: string;
      /** Metadata pertaining to the emote. */
      emote: {
        /** An ID that uniquely identifies this emote. */
        id: string;
        /** An ID that identifies the emote set that the emote belongs to. */
        emote_set_id: string;
      } | null;
      /** Metadata pertaining to the cheermote. */
      cheermote: {
        /** The name portion of the Cheermote string that you use in chat to cheer Bits, converted to lowercase. */
        prefix: string;
        /** The amount of Bits cheered. */
        bits: number;
        /** The minimum number of Bits for the Cheermote tier that the cheer reached. */
        tier: number;
      } | null;
    }[];
  };
  /** The UTC date and time (in RFC3339 format) of when Twitch received the chat message. */
  held_at: string;
  /** The reason AutoMod held the message. */
  reason: "automod" | "blocked_term" | "blocked_link" | "unknown";
  /** The details of the AutoMod check that caught the message. Is `null` unless `reason` is `automod`. */
  automod: {
    /** The category of the caught message. */
    category: string;
    /** The level of severity, from `1` (most severe) to `4`, or `0` if AutoMod couldn't determine the category. */
    level: number;
    /** The bounds of the text that caused the message to be caught. */
    boundaries: {
      /** The position of the first character of the problem text (0-based Unicode code points). */
      start_pos: number;
      /** The position of the last character of the problem text, inclusive (0-based Unicode code points). */
      end_pos: number;
    }[];
  } | null;
  /** The details of the blocked terms or blocked links that caught the message. Is `null` unless `reason` is `blocked_term` or `blocked_link`. */
  blocked_term: {
    /** The blocked terms and blocked links found in the message, one entry per occurrence. */
    terms_found: {
      /** The id of the blocked term found. */
      term_id: string;
      /** The bounds of the text that caused the message to be caught. */
      boundary: {
        /** The position of the first character of the problem text (0-based Unicode code points). */
        start_pos: number;
        /** The position of the last character of the problem text, inclusive (0-based Unicode code points). */
        end_pos: number;
      };
      /** The id of the broadcaster that owns the blocked term. */
      owner_broadcaster_user_id: string;
      /** The login of the broadcaster that owns the blocked term. */
      owner_broadcaster_user_login: string;
      /** The display name of the broadcaster that owns the blocked term. */
      owner_broadcaster_user_name: string;
    }[];
  } | null;
};

/**
 * Sends a notification when the broadcaster or a moderator approves or denies a message that AutoMod held for review (`automod.message.update`, v2).
 *
 * Authorization:
 * 🤖: `moderator:manage:automod` (for `moderator_user_id`)
 * 👤: `moderator:manage:automod` (matching `moderator_user_id`)
 */
export type AutomodMessageUpdateEvent = {
  /** The ID of the broadcaster specified in the request. */
  broadcaster_user_id: string;
  /** The login of the broadcaster specified in the request. */
  broadcaster_user_login: string;
  /** The display name of the broadcaster specified in the request. */
  broadcaster_user_name: string;
  /** The message sender's user ID. */
  user_id: string;
  /** The message sender's login name. */
  user_login: string;
  /** The message sender's display name. */
  user_name: string;
  /** The ID of the user who approved or denied the message. */
  moderator_user_id: string;
  /** The display name of the user who approved or denied the message. */
  moderator_user_name: string;
  /** The login of the user who approved or denied the message. */
  moderator_user_login: string;
  /** The ID of the message that was flagged by automod. */
  message_id: string;
  /** The body of the message. */
  message: {
    /** The contents of the message caught by automod. */
    text: string;
    /** The message, split into text, emote and Cheermote fragments, in order. */
    fragments: {
      /** Message text in a fragment. */
      text: string;
      /** The type of fragment. Any part of the message that isn't an emote or a Cheermote is `text`. */
      type: "text" | "emote" | "cheermote";
      /** Metadata pertaining to the emote. */
      emote: {
        /** An ID that uniquely identifies this emote. */
        id: string;
        /** An ID that identifies the emote set that the emote belongs to. */
        emote_set_id: string;
      } | null;
      /** Metadata pertaining to the cheermote. */
      cheermote: {
        /** The name portion of the Cheermote string that you use in chat to cheer Bits, converted to lowercase. */
        prefix: string;
        /** The amount of Bits cheered. */
        bits: number;
        /** The minimum number of Bits for the Cheermote tier that the cheer reached. */
        tier: number;
      } | null;
    }[];
  };
  /** The message's status. */
  status: "approved" | "denied";
  /** The UTC date and time (in RFC3339 format) of when Twitch received the chat message. */
  held_at: string;
  /** The reason why the message was caught. */
  reason: "automod" | "blocked_term" | "blocked_link" | "unknown";
  /** The details of the AutoMod check that caught the message. Is `null` unless `reason` is `automod`. */
  automod: {
    /** The category of the caught message. */
    category: string;
    /** The level of severity, from `1` (most severe) to `4`, or `0` if AutoMod couldn't determine the category. */
    level: number;
    /** The bounds of the text that caused the message to be caught. */
    boundaries: {
      /** The position of the first character of the problem text (0-based Unicode code points). */
      start_pos: number;
      /** The position of the last character of the problem text, inclusive (0-based Unicode code points). */
      end_pos: number;
    }[];
  } | null;
  /** The details of the blocked terms or blocked links that caught the message. Is `null` unless `reason` is `blocked_term` or `blocked_link`. */
  blocked_term: {
    /** The blocked terms and blocked links found in the message, one entry per occurrence. */
    terms_found: {
      /** The id of the blocked term found. */
      term_id: string;
      /** The bounds of the text that caused the message to be caught. */
      boundary: {
        /** The position of the first character of the problem text (0-based Unicode code points). */
        start_pos: number;
        /** The position of the last character of the problem text, inclusive (0-based Unicode code points). */
        end_pos: number;
      };
      /** The id of the broadcaster that owns the blocked term. */
      owner_broadcaster_user_id: string;
      /** The login of the broadcaster that owns the blocked term. */
      owner_broadcaster_user_login: string;
      /** The display name of the broadcaster that owns the blocked term. */
      owner_broadcaster_user_name: string;
    }[];
  } | null;
};

/**
 * Sends a notification each time a broadcaster's AutoMod settings are saved (`automod.settings.update`, v1).
 *
 * Authorization:
 * 🤖: `moderator:read:automod_settings` (for `moderator_user_id`)
 * 👤: `moderator:read:automod_settings` (matching `moderator_user_id`)
 */
export type AutomodSettingsUpdateEvent = {
  /** The ID of the broadcaster specified in the request. */
  broadcaster_user_id: string;
  /** The login of the broadcaster specified in the request. */
  broadcaster_user_login: string;
  /** The user name of the broadcaster specified in the request. */
  broadcaster_user_name: string;
  /** The ID of the user who changed the settings (`"12826"` if changed automatically by Twitch). */
  moderator_user_id: string;
  /** The login of the user who changed the settings. */
  moderator_user_login: string;
  /** The display name of the user who changed the settings. */
  moderator_user_name: string;
  /** The Automod level for hostility involving name calling or insults. */
  bullying: number;
  /** The default AutoMod level for the broadcaster. `null` if individual settings don't match a default preset. */
  overall_level: number | null;
  /** The Automod level for discrimination against disability. */
  disability: number;
  /** The Automod level for racial discrimination. */
  race_ethnicity_or_religion: number;
  /** The Automod level for discrimination against women. */
  misogyny: number;
  /** The AutoMod level for discrimination based on sexuality, sex, or gender. */
  sexuality_sex_or_gender: number;
  /** The Automod level for hostility involving aggression. */
  aggression: number;
  /** The Automod level for sexual content. */
  sex_based_terms: number;
  /** The Automod level for profanity. */
  swearing: number;
};

/**
 * Sends a notification when a term is added to or removed from the broadcaster's AutoMod blocked or permitted terms list (`automod.terms.update`, v1).
 *
 * Authorization:
 * 🤖: `moderator:manage:automod` (for `moderator_user_id`)
 * 👤: `moderator:manage:automod` (matching `moderator_user_id`)
 */
export type AutomodTermsUpdateEvent = {
  /** The ID of the broadcaster specified in the request. */
  broadcaster_user_id: string;
  /** The login of the broadcaster specified in the request. */
  broadcaster_user_login: string;
  /** The user name of the broadcaster specified in the request. */
  broadcaster_user_name: string;
  /** The ID of the user who added or removed the term. */
  moderator_user_id: string;
  /** The login of the user who added or removed the term. */
  moderator_user_login: string;
  /** The display name of the user who added or removed the term. */
  moderator_user_name: string;
  /** The status change applied to the terms. */
  action: "add_permitted" | "remove_permitted" | "add_blocked" | "remove_blocked";
  /** Indicates whether this term was added or removed due to an AutoMod message approve/deny action. */
  from_automod: boolean;
  /** The list of terms that had a status change. */
  terms: string[];
};

// ============================================================================
// Channel
// ============================================================================

/**
 * Sends a notification when a user runs a midroll commercial break, either manually or automatically via ads manager (`channel.ad_break.begin`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:ads`
 * 👤: `channel:read:ads`
 */
export type ChannelAdBreakBeginEvent = {
  /** Length in seconds of the mid-roll ad break. */
  duration_seconds: number;
  /** The UTC timestamp of when the ad break began, in RFC3339 format. */
  started_at: string;
  /** Indicates if the ad was automatically scheduled via Ads Manager. */
  is_automatic: boolean;
  /** The broadcaster's user ID for the channel the ad was run on. */
  broadcaster_user_id: string;
  /** The broadcaster's user login for the channel the ad was run on. */
  broadcaster_user_login: string;
  /** The broadcaster's user display name for the channel the ad was run on. */
  broadcaster_user_name: string;
  /** The ID of the user that requested the ad. For automatic ads, this is the ID of the broadcaster. */
  requester_user_id: string;
  /** The login of the user that requested the ad. */
  requester_user_login: string;
  /** The display name of the user that requested the ad. */
  requester_user_name: string;
};

/**
 * Sends a notification whenever Bits are used on a channel (`channel.bits.use`, v1).
 *
 * Emits on cheers, Power-ups, and Custom Power-Ups (excluding Twitch Extension Bits transactions and free streamer Power-ups).
 *
 * Authorization:
 * 🤖: `bits:read`
 * 👤: `bits:read`
 */
export type ChannelBitsUseEvent = {
  /** The User ID of the channel where the Bits were redeemed. */
  broadcaster_user_id: string;
  /** The login of the channel where the Bits were used. */
  broadcaster_user_login: string;
  /** The display name of the channel where the Bits were used. */
  broadcaster_user_name: string;
  /** The User ID of the redeeming user. */
  user_id: string;
  /** The login name of the redeeming user. */
  user_login: string;
  /** The display name of the redeeming user. */
  user_name: string;
  /** The number of Bits used. */
  bits: number;
  /** The type of Bits usage. */
  type: "cheer" | "power_up" | "custom_power_up";
  /** An object that contains the user message and emote information needed to recreate the message. */
  message: {
    /** The chat message in plain text (empty string if the user didn't include a message). */
    text: string;
    /** The ordered list of chat message fragments. */
    fragments: {
      /** The message text in fragment. */
      text: string;
      /** The type of message fragment. */
      type: "text" | "cheermote" | "emote";
      /** The metadata pertaining to the emote. */
      emote: {
        /** The ID that uniquely identifies this emote. */
        id: string;
        /** The ID that identifies the emote set that the emote belongs to. */
        emote_set_id: string;
        /** The ID of the broadcaster who owns the emote. */
        owner_id: string;
        /** The formats that the emote is available in (`static`, `animated`). */
        format: ("animated" | "static")[];
      } | null;
      /** The metadata pertaining to the cheermote. */
      cheermote: {
        /** The name portion of the Cheermote string that you use in chat to cheer Bits, converted to lowercase. */
        prefix: string;
        /** The amount of Bits cheered. */
        bits: number;
        /** The tier level of the cheermote. */
        tier: number;
      } | null;
    }[];
  };
  /** Data about a default (i.e. built-in) Power-up. */
  power_up: {
    /** The type of Power-up. */
    type: "message_effect" | "celebration" | "gigantify_an_emote";
    /** Emote associated with the reward. */
    emote: {
      /** The ID that uniquely identifies this emote. */
      id: string;
      /** The human readable emote token. */
      name: string;
    } | null;
    /** The ID of the message effect. */
    message_effect_id: string | null;
  } | null;
  /** Data about a Custom Power-up. */
  custom_power_up: {
    /** The title of the Custom Power-up. */
    title: string;
    /** The ID of the Custom Power-up. */
    reward_id: string;
  } | null;
};

/**
 * Sends a notification when a user cheers on the specified channel (`channel.cheer`, v1).
 *
 * Authorization:
 * 🤖: `bits:read`
 * 👤: `bits:read`
 */
export type ChannelCheerEvent = {
  /** Whether the user cheered anonymously or not. */
  is_anonymous: boolean;
  /** The user ID for the user who cheered on the specified channel. Is `null` if `is_anonymous` is `true`. */
  user_id: string | null;
  /** The user login for the user who cheered on the specified channel. Is `null` if `is_anonymous` is `true`. */
  user_login: string | null;
  /** The user display name for the user who cheered on the specified channel. Is `null` if `is_anonymous` is `true`. */
  user_name: string | null;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** The message sent with the cheer. */
  message: string;
  /** The number of Bits cheered. */
  bits: number;
};

/**
 * Sends a notification when a viewer has redeemed a Custom Power-up on the specified channel (`channel.custom_power_up_redemption.add`, v1).
 *
 * Authorization:
 * 🤖: `bits:read` | `channel:manage:power_ups`
 * 👤: `bits:read` | `channel:manage:power_ups`
 */
export type ChannelCustomPowerUpRedemptionAddEvent = {
  /** The redemption identifier. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** User ID of the user that redeemed the Custom Power-up. */
  user_id: string;
  /** Login of the user that redeemed the Custom Power-up. */
  user_login: string;
  /** Display name of the user that redeemed the Custom Power-up. */
  user_name: string;
  /** The user input provided. Empty string if not provided. */
  user_input: string;
  /** The redemption status (`fulfilled`). */
  status: "fulfilled";
  /** Basic information about the Custom Power-up that was redeemed, at the time it was redeemed. */
  custom_power_up: {
    /** The unique ID for this Custom Power-up. */
    id: string;
    /** The user-viewable name of this Custom Power-up. */
    title: string;
    /** The amount of Bits required for the Custom Power-up. */
    bits: number;
    /** The creator-provided description for this Power-up. */
    prompt: string;
  };
  /** RFC3339 timestamp of when the Custom Power-up was redeemed. */
  redeemed_at: string;
};

/**
 * Sends a notification when a specified channel receives a follow (`channel.follow`, v2).
 *
 * Authorization:
 * 🤖: `moderator:read:followers` (for `moderator_user_id`)
 * 👤: `moderator:read:followers` (matching `moderator_user_id`)
 */
export type ChannelFollowEvent = {
  /** The user ID for the user now following the specified channel. */
  user_id: string;
  /** The user login for the user now following the specified channel. */
  user_login: string;
  /** The user display name for the user now following the specified channel. */
  user_name: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** RFC3339 timestamp of when the follow occurred. */
  followed_at: string;
};

/**
 * Sends a notification when a broadcaster raids another broadcaster's channel (`channel.raid`, v1).
 *
 * Authorization:
 * 🤖: no scopes
 * 👤: no scopes
 */
export type ChannelRaidEvent = {
  /** The broadcaster ID that created the raid. */
  from_broadcaster_user_id: string;
  /** The broadcaster login that created the raid. */
  from_broadcaster_user_login: string;
  /** The broadcaster display name that created the raid. */
  from_broadcaster_user_name: string;
  /** The broadcaster ID that received the raid. */
  to_broadcaster_user_id: string;
  /** The broadcaster login that received the raid. */
  to_broadcaster_user_login: string;
  /** The broadcaster display name that received the raid. */
  to_broadcaster_user_name: string;
  /** The number of viewers in the raid. */
  viewers: number;
};

/**
 * Sends a notification when the specified broadcaster sends a Shoutout (`channel.shoutout.create`, v1).
 *
 * Authorization:
 * 🤖: `moderator:read:shoutouts` | `moderator:manage:shoutouts` (for `moderator_user_id`)
 * 👤: `moderator:read:shoutouts` | `moderator:manage:shoutouts` (matching `moderator_user_id`)
 */
export type ChannelShoutoutCreateEvent = {
  /** An ID that identifies the broadcaster that sent the Shoutout. */
  broadcaster_user_id: string;
  /** The broadcaster's login name. */
  broadcaster_user_login: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** An ID that identifies the broadcaster that received the Shoutout. */
  to_broadcaster_user_id: string;
  /** The receiving broadcaster's login name. */
  to_broadcaster_user_login: string;
  /** The receiving broadcaster's display name. */
  to_broadcaster_user_name: string;
  /** An ID that identifies the moderator that sent the Shoutout (same as `broadcaster_user_id` if sent by broadcaster). */
  moderator_user_id: string;
  /** The moderator's login name. */
  moderator_user_login: string;
  /** The moderator's display name. */
  moderator_user_name: string;
  /** The number of users that were watching the broadcaster's stream at the time of the Shoutout. */
  viewer_count: number;
  /** The UTC timestamp (in RFC3339 format) of when the moderator sent the Shoutout. */
  started_at: string;
  /** The UTC timestamp (in RFC3339 format) of when the broadcaster may send a Shoutout to a different broadcaster. */
  cooldown_ends_at: string;
  /** The UTC timestamp (in RFC3339 format) of when the broadcaster may send another Shoutout to `to_broadcaster_user_id`. */
  target_cooldown_ends_at: string;
};

/**
 * Sends a notification when the specified broadcaster receives a Shoutout (`channel.shoutout.receive`, v1).
 *
 * Authorization:
 * 🤖: `moderator:read:shoutouts` | `moderator:manage:shoutouts` (for `moderator_user_id`)
 * 👤: `moderator:read:shoutouts` | `moderator:manage:shoutouts` (matching `moderator_user_id`)
 */
export type ChannelShoutoutReceiveEvent = {
  /** An ID that identifies the broadcaster that received the Shoutout. */
  broadcaster_user_id: string;
  /** The broadcaster's login name. */
  broadcaster_user_login: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** An ID that identifies the broadcaster that sent the Shoutout. */
  from_broadcaster_user_id: string;
  /** The sending broadcaster's login name. */
  from_broadcaster_user_login: string;
  /** The sending broadcaster's display name. */
  from_broadcaster_user_name: string;
  /** The number of users that were watching the from-broadcaster's stream at the time of the Shoutout. */
  viewer_count: number;
  /** The UTC date and time (in RFC3339 format) of when the Shoutout was sent. */
  started_at: string;
};

/**
 * Sends a notification when a user starts a new subscription to the specified channel, including when receiving a gift subscription (`channel.subscribe`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:subscriptions`
 * 👤: `channel:read:subscriptions`
 */
export type ChannelSubscribeEvent = {
  /** The user ID for the user who subscribed to the specified channel. */
  user_id: string;
  /** The user login for the user who subscribed to the specified channel. */
  user_login: string;
  /** The user display name for the user who subscribed to the specified channel. */
  user_name: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** The tier of the subscription (`1000`, `2000`, or `3000`). */
  tier: "1000" | "2000" | "3000";
  /** Whether the subscription is a gift. */
  is_gift: boolean;
  /** Whether the subscription starts as a free trial. Is `true` if the user started a free trial. The notification is sent when the trial starts, before the user's first payment. */
  is_free_trial: boolean;
};

/**
 * Sends a notification when a subscription to the specified channel ends (`channel.subscription.end`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:subscriptions`
 * 👤: `channel:read:subscriptions`
 */
export type ChannelSubscriptionEndEvent = {
  /** The user ID for the user whose subscription ended. */
  user_id: string;
  /** The user login for the user whose subscription ended. */
  user_login: string;
  /** The user display name for the user whose subscription ended. */
  user_name: string;
  /** The broadcaster user ID. */
  broadcaster_user_id: string;
  /** The broadcaster login. */
  broadcaster_user_login: string;
  /** The broadcaster display name. */
  broadcaster_user_name: string;
  /** The tier of the subscription that ended (`1000`, `2000`, or `3000`). */
  tier: "1000" | "2000" | "3000";
  /** Whether the subscription was a gift. */
  is_gift: boolean;
  /** Whether the subscription that ended was a free trial the user never paid for. Is `true` if the trial ended or was canceled before the first payment. Is `false` if the user paid at least once, including a trial that converted and was later refunded. */
  is_free_trial: boolean;
};

/**
 * Sends a notification when a user gives one or more gifted subscriptions in a channel (`channel.subscription.gift`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:subscriptions`
 * 👤: `channel:read:subscriptions`
 */
export type ChannelSubscriptionGiftEvent = {
  /** The user ID of the user who sent the subscription gift. `null` if anonymous. */
  user_id: string | null;
  /** The user login of the user who sent the gift. `null` if anonymous. */
  user_login: string | null;
  /** The user display name of the user who sent the gift. `null` if anonymous. */
  user_name: string | null;
  /** The broadcaster user ID. */
  broadcaster_user_id: string;
  /** The broadcaster login. */
  broadcaster_user_login: string;
  /** The broadcaster display name. */
  broadcaster_user_name: string;
  /** The number of subscriptions in the subscription gift. */
  total: number;
  /** The tier of subscriptions in the subscription gift (`1000`, `2000`, or `3000`). */
  tier: "1000" | "2000" | "3000";
  /** Total subscriptions this user has gifted in the channel. `null` for anonymous gifts, broadcaster gifts, or if opted out. */
  cumulative_total: number | null;
  /** Whether the subscription gift was anonymous. */
  is_anonymous: boolean;
};

/**
 * Sends a notification when a user shares their resubscription in a specific channel's chat (`channel.subscription.message`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:subscriptions`
 * 👤: `channel:read:subscriptions`
 */
export type ChannelSubscriptionMessageEvent = {
  /** The user ID of the user who sent a resubscription chat message. */
  user_id: string;
  /** The user login of the user who sent a resubscription chat message. */
  user_login: string;
  /** The user display name of the user who sent a resubscription chat message. */
  user_name: string;
  /** The broadcaster user ID. */
  broadcaster_user_id: string;
  /** The broadcaster login. */
  broadcaster_user_login: string;
  /** The broadcaster display name. */
  broadcaster_user_name: string;
  /** The tier of the user's subscription (`1000`, `2000`, or `3000`). */
  tier: "1000" | "2000" | "3000";
  /** An object that contains the resubscription message and emote information needed to recreate the message. */
  message: {
    /** The text of the resubscription chat message (empty string if none). */
    text: string;
    /** Array of emote positions in `text`, or `null` if the message contains no emotes. */
    emotes:
      | {
          /** The zero-based byte offset in the UTF-8 encoded `text` where the emote starts. */
          begin: number;
          /** The zero-based byte offset in the UTF-8 encoded `text` of the emote's last byte, inclusive. */
          end: number;
          /** The emote ID. */
          id: string;
        }[]
      | null;
  };
  /** The total number of months the user has been subscribed to the channel. */
  cumulative_months: number;
  /** The number of consecutive months the user's current subscription has been active (`null` if opted out). */
  streak_months: number | null;
  /** The month duration of the subscription. */
  duration_months: number;
};

/**
 * Sends a notification when the category, title, content classification labels, or broadcast language of the broadcaster's channel changes (`channel.update`, v2).
 *
 * Authorization:
 * 🤖: no scopes
 * 👤: no scopes
 */
export type ChannelUpdateEvent = {
  /** The broadcaster's user ID. */
  broadcaster_user_id: string;
  /** The broadcaster's user login. */
  broadcaster_user_login: string;
  /** The broadcaster's user display name. */
  broadcaster_user_name: string;
  /** The channel's stream title (empty string if not set). */
  title: string;
  /** The channel's broadcast language (lowercase ISO 639-1 code, `asl`, `zh-hk`, `other`, or empty string). */
  language: string;
  /** The ID of the channel's category (empty string if none). */
  category_id: string;
  /** The name of the channel's category (empty string if none). */
  category_name: string;
  /** Array of content classification label IDs currently applied on the channel. */
  content_classification_labels: string[];
};

/**
 * Sends a notification when a VIP is added to the channel (`channel.vip.add`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:vips` | `channel:manage:vips`
 * 👤: `channel:read:vips` | `channel:manage:vips`
 */
export type ChannelVipAddEvent = {
  /** The ID of the user who was added as a VIP. */
  user_id: string;
  /** The login of the user who was added as a VIP. */
  user_login: string;
  /** The display name of the user who was added as a VIP. */
  user_name: string;
  /** The ID of the broadcaster. */
  broadcaster_user_id: string;
  /** The login of the broadcaster. */
  broadcaster_user_login: string;
  /** The display name of the broadcaster. */
  broadcaster_user_name: string;
};

/**
 * Sends a notification when a VIP is removed from the channel, including when the VIP is made a moderator (`channel.vip.remove`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:vips` | `channel:manage:vips`
 * 👤: `channel:read:vips` | `channel:manage:vips`
 */
export type ChannelVipRemoveEvent = {
  /** The ID of the user who was removed as a VIP. */
  user_id: string;
  /** The login of the user who was removed as a VIP. */
  user_login: string;
  /** The display name of the user who was removed as a VIP. */
  user_name: string;
  /** The ID of the broadcaster. */
  broadcaster_user_id: string;
  /** The login of the broadcaster. */
  broadcaster_user_login: string;
  /** The display name of the broadcaster. */
  broadcaster_user_name: string;
};

// ============================================================================
// Channel Moderation
// ============================================================================

/**
 * Sends a notification when a viewer is timed out or banned from the specified channel (`channel.ban`, v1).
 *
 * Authorization:
 * 🤖: `channel:moderate`
 * 👤: `channel:moderate`
 */
export type ChannelBanEvent = {
  /** The user ID for the user who was banned on the specified channel. */
  user_id: string;
  /** The user login for the user who was banned on the specified channel. */
  user_login: string;
  /** The user display name for the user who was banned on the specified channel. */
  user_name: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** The user ID of the issuer of the ban. */
  moderator_user_id: string;
  /** The user login of the issuer of the ban. */
  moderator_user_login: string;
  /** The display name of the issuer of the ban. */
  moderator_user_name: string;
  /** The reason behind the ban (empty string if no reason). */
  reason: string;
  /** The UTC date and time (in RFC3339 format) of when the user was banned or put in a timeout. */
  banned_at: string;
  /** The UTC date and time (in RFC3339 format) of when the timeout ends. `null` for permanent bans. */
  ends_at: string | null;
  /** Indicates whether the ban is permanent (`true`) or a timeout (`false`). */
  is_permanent: boolean;
};

/**
 * Sends a notification when a moderator performs a moderation action in a channel (`channel.moderate`, v2).
 *
 * Authorization:
 * 🤖: requires ALL of (`moderator:read:blocked_terms` | `moderator:manage:blocked_terms`), (`moderator:read:chat_settings` | `moderator:manage:chat_settings`), (`moderator:read:unban_requests` | `moderator:manage:unban_requests`), (`moderator:read:banned_users` | `moderator:manage:banned_users`), (`moderator:read:chat_messages` | `moderator:manage:chat_messages`), (`moderator:read:warnings` | `moderator:manage:warnings`), `moderator:read:moderators`, `moderator:read:vips` (for `moderator_user_id`)
 * 👤: requires ALL of (`moderator:read:blocked_terms` | `moderator:manage:blocked_terms`), (`moderator:read:chat_settings` | `moderator:manage:chat_settings`), (`moderator:read:unban_requests` | `moderator:manage:unban_requests`), (`moderator:read:banned_users` | `moderator:manage:banned_users`), (`moderator:read:chat_messages` | `moderator:manage:chat_messages`), (`moderator:read:warnings` | `moderator:manage:warnings`), `moderator:read:moderators`, `moderator:read:vips` (matching `moderator_user_id`)
 */
export type ChannelModerateEvent = {
  /** The ID of the broadcaster. */
  broadcaster_user_id: string;
  /** The login of the broadcaster. */
  broadcaster_user_login: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** The ID of the channel where the action originally took place. `null` unless `action` is a `shared_chat_*` action. */
  source_broadcaster_user_id: string | null;
  /** The login of the channel where the action originally took place. `null` unless `action` is a `shared_chat_*` action. */
  source_broadcaster_user_login: string | null;
  /** The display name of the channel where the action originally took place. `null` unless `action` is a `shared_chat_*` action. */
  source_broadcaster_user_name: string | null;
  /** The ID of the user who performed the action. */
  moderator_user_id: string;
  /** The login of the moderator. */
  moderator_user_login: string;
  /** The moderator's display name. */
  moderator_user_name: string;
  /** The action performed. */
  action:
    | "ban"
    | "timeout"
    | "unban"
    | "untimeout"
    | "clear"
    | "emoteonly"
    | "emoteonlyoff"
    | "followers"
    | "followersoff"
    | "uniquechat"
    | "uniquechatoff"
    | "slow"
    | "slowoff"
    | "subscribers"
    | "subscribersoff"
    | "unraid"
    | "delete"
    | "unvip"
    | "vip"
    | "raid"
    | "add_blocked_term"
    | "add_permitted_term"
    | "remove_blocked_term"
    | "remove_permitted_term"
    | "mod"
    | "unmod"
    | "approve_unban_request"
    | "deny_unban_request"
    | "warn"
    | "shared_chat_ban"
    | "shared_chat_timeout"
    | "shared_chat_unban"
    | "shared_chat_untimeout"
    | "shared_chat_delete";
  /** Metadata associated with the `followers` command. */
  followers: {
    /** The length of time, in minutes, that the followers must have followed the broadcaster to participate in chat. */
    follow_duration_minutes: number;
  } | null;
  /** Metadata associated with the `slow` command. */
  slow: {
    /** The amount of time, in seconds, that users need to wait between sending messages. */
    wait_time_seconds: number;
  } | null;
  /** Metadata associated with the `vip` command. */
  vip: {
    /** The ID of the user gaining VIP status. */
    user_id: string;
    /** The login of the user gaining VIP status. */
    user_login: string;
    /** The display name of the user gaining VIP status. */
    user_name: string;
  } | null;
  /** Metadata associated with the `unvip` command. */
  unvip: {
    /** The ID of the user losing VIP status. */
    user_id: string;
    /** The login of the user losing VIP status. */
    user_login: string;
    /** The display name of the user losing VIP status. */
    user_name: string;
  } | null;
  /** Metadata associated with the `mod` command. */
  mod: {
    /** The ID of the user gaining mod status. */
    user_id: string;
    /** The login of the user gaining mod status. */
    user_login: string;
    /** The display name of the user gaining mod status. */
    user_name: string;
  } | null;
  /** Metadata associated with the `unmod` command. */
  unmod: {
    /** The ID of the user losing mod status. */
    user_id: string;
    /** The login of the user losing mod status. */
    user_login: string;
    /** The display name of the user losing mod status. */
    user_name: string;
  } | null;
  /** Metadata associated with the `ban` command. */
  ban: {
    /** The ID of the user being banned. */
    user_id: string;
    /** The login of the user being banned. */
    user_login: string;
    /** The display name of the user being banned. */
    user_name: string;
    /** Reason given for the ban (empty string if none). */
    reason: string | null;
  } | null;
  /** Metadata associated with the `unban` command. */
  unban: {
    /** The ID of the user being unbanned. */
    user_id: string;
    /** The login of the user being unbanned. */
    user_login: string;
    /** The display name of the user being unbanned. */
    user_name: string;
  } | null;
  /** Metadata associated with the `timeout` command. */
  timeout: {
    /** The ID of the user being timed out. */
    user_id: string;
    /** The login of the user being timed out. */
    user_login: string;
    /** The display name of the user being timed out. */
    user_name: string;
    /** The reason given for the timeout (empty string if none). */
    reason: string | null;
    /** The time at which the timeout ends. */
    expires_at: string;
  } | null;
  /** Metadata associated with the `untimeout` command. */
  untimeout: {
    /** The ID of the user being untimed out. */
    user_id: string;
    /** The login of the user being untimed out. */
    user_login: string;
    /** The display name of the user being untimed out. */
    user_name: string;
  } | null;
  /** Metadata associated with the `raid` command. */
  raid: {
    /** The ID of the user being raided. */
    user_id: string;
    /** The login of the user being raided. */
    user_login: string;
    /** The display name of the user being raided. */
    user_name: string;
    /** The viewer count. */
    viewer_count: number;
  } | null;
  /** Metadata associated with the `unraid` command. */
  unraid: {
    /** The ID of the user no longer being raided. */
    user_id: string;
    /** The login of the user no longer being raided. */
    user_login: string;
    /** The display name of the user no longer being raided. */
    user_name: string;
  } | null;
  /** Metadata associated with the `delete` command. */
  delete: {
    /** The ID of the user whose message is being deleted. */
    user_id: string;
    /** The login of the user. */
    user_login: string;
    /** The display name of the user. */
    user_name: string;
    /** The ID of the message being deleted. */
    message_id: string;
    /** The message body of the message being deleted. */
    message_body: string;
  } | null;
  /** Metadata associated with the automod terms changes. */
  automod_terms: {
    /** Either `add` or `remove`. */
    action: "add" | "remove";
    /** Either `blocked` or `permitted`. */
    list: "blocked" | "permitted";
    /** Terms being added or removed. */
    terms: string[];
    /** Whether the terms were added due to an Automod message approve/deny action. */
    from_automod: boolean;
  } | null;
  /** Metadata associated with an unban request. */
  unban_request: {
    /** Whether or not the unban request was approved or denied. */
    is_approved: boolean;
    /** The ID of the banned user. */
    user_id: string;
    /** The login of the user. */
    user_login: string;
    /** The display name of the user. */
    user_name: string;
    /** The message included by the moderator explaining their approval or denial. */
    moderator_message: string;
  } | null;
  /** Metadata associated with the `warn` command. */
  warn: {
    /** The ID of the user being warned. */
    user_id: string;
    /** The login of the user being warned. */
    user_login: string;
    /** The display name of the user being warned. */
    user_name: string;
    /** Reason given for the warning. */
    reason: string | null;
    /** Chat rules cited for the warning. */
    chat_rules_cited: string[] | null;
  } | null;
  /** Information about the `shared_chat_ban` event. Is `null` if `action` is not `shared_chat_ban`. */
  shared_chat_ban: {
    /** The ID of the user being banned. */
    user_id: string;
    /** The login of the user being banned. */
    user_login: string;
    /** The display name of the user being banned. */
    user_name: string;
    /** Reason given for the ban. */
    reason: string | null;
  } | null;
  /** Information about the `shared_chat_unban` event. Is `null` if `action` is not `shared_chat_unban`. */
  shared_chat_unban: {
    /** The ID of the user being unbanned. */
    user_id: string;
    /** The login of the user being unbanned. */
    user_login: string;
    /** The display name of the user being unbanned. */
    user_name: string;
  } | null;
  /** Information about the `shared_chat_timeout` event. Is `null` if `action` is not `shared_chat_timeout`. */
  shared_chat_timeout: {
    /** The ID of the user being timed out. */
    user_id: string;
    /** The login of the user being timed out. */
    user_login: string;
    /** The display name of the user being timed out. */
    user_name: string;
    /** Reason given for the timeout. */
    reason: string | null;
    /** The time at which the timeout ends. */
    expires_at: string;
  } | null;
  /** Information about the `shared_chat_untimeout` event. Is `null` if `action` is not `shared_chat_untimeout`. */
  shared_chat_untimeout: {
    /** The ID of the user being untimed out. */
    user_id: string;
    /** The login of the user being untimed out. */
    user_login: string;
    /** The display name of the user being untimed out. */
    user_name: string;
  } | null;
  /** Information about the `shared_chat_delete` event. Is `null` if `action` is not `shared_chat_delete`. */
  shared_chat_delete: {
    /** The ID of the user whose message is being deleted. */
    user_id: string;
    /** The login of the user. */
    user_login: string;
    /** The display name of the user. */
    user_name: string;
    /** The ID of the message being deleted. */
    message_id: string;
    /** The message body of the message being deleted. */
    message_body: string;
  } | null;
};

/**
 * Sends a notification when a user is given moderator privileges on a specified channel (`channel.moderator.add`, v1).
 *
 * Authorization:
 * 🤖: `moderation:read`
 * 👤: `moderation:read`
 */
export type ChannelModeratorAddEvent = {
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** The user ID of the new moderator. */
  user_id: string;
  /** The user login of the new moderator. */
  user_login: string;
  /** The display name of the new moderator. */
  user_name: string;
};

/**
 * Sends a notification when a user has moderator privileges removed on a specified channel (`channel.moderator.remove`, v1).
 *
 * Authorization:
 * 🤖: `moderation:read`
 * 👤: `moderation:read`
 */
export type ChannelModeratorRemoveEvent = {
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** The user ID of the removed moderator. */
  user_id: string;
  /** The user login of the removed moderator. */
  user_login: string;
  /** The display name of the removed moderator. */
  user_name: string;
};

/**
 * Sends a notification when the broadcaster or one of the broadcaster's moderators activates Shield Mode (`channel.shield_mode.begin`, v1).
 *
 * Authorization:
 * 🤖: `moderator:read:shield_mode` | `moderator:manage:shield_mode` (for `moderator_user_id`)
 * 👤: `moderator:read:shield_mode` | `moderator:manage:shield_mode` (matching `moderator_user_id`)
 */
export type ChannelShieldModeBeginEvent = {
  /** An ID that identifies the broadcaster whose Shield Mode status was updated. */
  broadcaster_user_id: string;
  /** The broadcaster's login name. */
  broadcaster_user_login: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** An ID that identifies the moderator that updated Shield Mode (same as `broadcaster_user_id` if updated by broadcaster). */
  moderator_user_id: string;
  /** The moderator's login name. */
  moderator_user_login: string;
  /** The moderator's display name. */
  moderator_user_name: string;
  /** The UTC timestamp (in RFC3339 format) of when the moderator activated Shield Mode. */
  started_at: string;
};

/**
 * Sends a notification when the broadcaster or one of the broadcaster's moderators deactivates Shield Mode (`channel.shield_mode.end`, v1).
 *
 * Authorization:
 * 🤖: `moderator:read:shield_mode` | `moderator:manage:shield_mode` (for `moderator_user_id`)
 * 👤: `moderator:read:shield_mode` | `moderator:manage:shield_mode` (matching `moderator_user_id`)
 */
export type ChannelShieldModeEndEvent = {
  /** An ID that identifies the broadcaster whose Shield Mode status was updated. */
  broadcaster_user_id: string;
  /** The broadcaster's login name. */
  broadcaster_user_login: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** An ID that identifies the moderator that updated Shield Mode (same as `broadcaster_user_id` if updated by broadcaster). */
  moderator_user_id: string;
  /** The moderator's login name. */
  moderator_user_login: string;
  /** The moderator's display name. */
  moderator_user_name: string;
  /** The UTC timestamp (in RFC3339 format) of when the moderator deactivated Shield Mode. */
  ended_at: string;
};

/**
 * Sends a notification when a suspicious user (`active_monitoring` or `restricted`) sends a chat message in the broadcaster's channel (`channel.suspicious_user.message`, v1).
 *
 * Authorization:
 * 🤖: `moderator:read:suspicious_users` (for `moderator_user_id`)
 * 👤: `moderator:read:suspicious_users` (matching `moderator_user_id`)
 */
export type ChannelSuspiciousUserMessageEvent = {
  /** The ID of the channel where the suspicious user sent the message. */
  broadcaster_user_id: string;
  /** The display name of the channel where the suspicious user sent the message. */
  broadcaster_user_name: string;
  /** The login of the channel where the suspicious user sent the message. */
  broadcaster_user_login: string;
  /** The user ID of the user that sent the message. */
  user_id: string;
  /** The display name of the user that sent the message. */
  user_name: string;
  /** The user login of the user that sent the message. */
  user_login: string;
  /** The status set for the suspicious user. */
  low_trust_status: "active_monitoring" | "restricted";
  /** The IDs of channels sharing ban info where the suspicious user is permanently banned (`null` if none). */
  shared_ban_channel_ids: string[] | null;
  /** The user types that apply to the suspicious user. */
  types: ("manually_added" | "ban_evader" | "banned_in_shared_channel")[];
  /** A ban evasion likelihood value that Twitch applied to the user automatically. */
  ban_evasion_evaluation: "possible" | "likely" | "unknown";
  /** The structured chat message. */
  message: {
    /** The UUID that identifies the message. */
    message_id: string;
    /** The chat message in plain text. */
    text: string;
    /** Ordered list of chat message fragments. */
    fragments: {
      /** The type of message fragment. */
      type: "text" | "cheermote" | "emote";
      /** Message text in fragment. */
      text: string;
      /** Metadata pertaining to the cheermote. */
      cheermote: {
        /** The name portion of the Cheermote string that you use in chat to cheer Bits. */
        prefix: string;
        /** The amount of Bits cheered. */
        bits: number;
        /** The minimum number of Bits for the Cheermote tier that the cheer reached. */
        tier: number;
      } | null;
      /** Metadata pertaining to the emote. */
      emote: {
        /** An ID that uniquely identifies this emote. */
        id: string;
        /** An ID that identifies the emote set that the emote belongs to. */
        emote_set_id: string;
      } | null;
    }[];
  };
};

/**
 * Sends a notification when the broadcaster or one of their moderators manually changes a user's suspicious user status (`channel.suspicious_user.update`, v1).
 *
 * Authorization:
 * 🤖: `moderator:read:suspicious_users` (for `moderator_user_id`)
 * 👤: `moderator:read:suspicious_users` (matching `moderator_user_id`)
 */
export type ChannelSuspiciousUserUpdateEvent = {
  /** The ID of the channel where the treatment for a suspicious user was updated. */
  broadcaster_user_id: string;
  /** The display name of the channel where the treatment for a suspicious user was updated. */
  broadcaster_user_name: string;
  /** The login of the channel where the treatment for a suspicious user was updated. */
  broadcaster_user_login: string;
  /** The ID of the broadcaster or moderator who changed the status. */
  moderator_user_id: string;
  /** The display name of the user who changed the status. */
  moderator_user_name: string;
  /** The login name of the user who changed the status. */
  moderator_user_login: string;
  /** The ID of the suspicious user whose treatment was updated. */
  user_id: string;
  /** The display name of the suspicious user whose treatment was updated. */
  user_name: string;
  /** The login of the suspicious user whose treatment was updated. */
  user_login: string;
  /** The suspicious user status that the broadcaster or moderator set for the user. */
  low_trust_status: "active_monitoring" | "restricted" | "no_treatment";
};

/**
 * Sends a notification when a viewer is unbanned from the specified channel, or when a viewer's timeout is removed early (`channel.unban`, v1).
 *
 * Authorization:
 * 🤖: `channel:moderate`
 * 👤: `channel:moderate`
 */
export type ChannelUnbanEvent = {
  /** The user id for the user who was unbanned on the specified channel. */
  user_id: string;
  /** The user login for the user who was unbanned on the specified channel. */
  user_login: string;
  /** The user display name for the user who was unbanned on the specified channel. */
  user_name: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** The user ID of the issuer of the unban. */
  moderator_user_id: string;
  /** The user login of the issuer of the unban. */
  moderator_user_login: string;
  /** The user display name of the issuer of the unban. */
  moderator_user_name: string;
};

/**
 * Sends a notification when a user creates an unban request (`channel.unban_request.create`, v1).
 *
 * Authorization:
 * 🤖: `moderator:read:unban_requests` | `moderator:manage:unban_requests` (for `moderator_user_id`)
 * 👤: `moderator:read:unban_requests` | `moderator:manage:unban_requests` (matching `moderator_user_id`)
 */
export type ChannelUnbanRequestCreateEvent = {
  /** The ID of the unban request. */
  id: string;
  /** The broadcaster's user ID for the channel the unban request was created for. */
  broadcaster_user_id: string;
  /** The broadcaster's login name. */
  broadcaster_user_login: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** User ID of user that is requesting to be unbanned. */
  user_id: string;
  /** The user's login name. */
  user_login: string;
  /** The user's display name. */
  user_name: string;
  /** Message sent in the unban request (empty string if none). */
  text: string;
  /** The UTC timestamp (in RFC3339 format) of when the unban request was created. */
  created_at: string;
};

/**
 * Sends a notification when an unban request is resolved (`channel.unban_request.resolve`, v1).
 *
 * Authorization:
 * 🤖: `moderator:read:unban_requests` | `moderator:manage:unban_requests` (for `moderator_user_id`)
 * 👤: `moderator:read:unban_requests` | `moderator:manage:unban_requests` (matching `moderator_user_id`)
 */
export type ChannelUnbanRequestResolveEvent = {
  /** The ID of the unban request. */
  id: string;
  /** The broadcaster's user ID for the channel the unban request was updated for. */
  broadcaster_user_id: string;
  /** The broadcaster's login name. */
  broadcaster_user_login: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** The ID of the broadcaster or moderator who approved or denied the request. `null` if canceled by user or auto-approved on unban. */
  moderator_user_id: string | null;
  /** The login name of the broadcaster or moderator who approved or denied the request. `null` if canceled or auto-approved. */
  moderator_user_login: string | null;
  /** The display name of the broadcaster or moderator who approved or denied the request. `null` if canceled or auto-approved. */
  moderator_user_name: string | null;
  /** User ID of user that requested to be unbanned. */
  user_id: string;
  /** The user's login name. */
  user_login: string;
  /** The user's display name. */
  user_name: string;
  /** The text supplied by the broadcaster or moderator when approving or denying (empty string if none, `null` if canceled or auto-approved). */
  resolution_text: string | null;
  /** The request's resolution. */
  status: "approved" | "canceled" | "denied";
};

/**
 * Sends a notification when a user acknowledges a warning they received in the broadcaster's chat (`channel.warning.acknowledge`, v1).
 *
 * Authorization:
 * 🤖: `moderator:read:warnings` | `moderator:manage:warnings` (for `moderator_user_id`)
 * 👤: `moderator:read:warnings` | `moderator:manage:warnings` (matching `moderator_user_id`)
 */
export type ChannelWarningAcknowledgeEvent = {
  /** The user ID of the broadcaster. */
  broadcaster_user_id: string;
  /** The login of the broadcaster. */
  broadcaster_user_login: string;
  /** The user name of the broadcaster. */
  broadcaster_user_name: string;
  /** The ID of the user that has acknowledged their warning. */
  user_id: string;
  /** The login of the user that has acknowledged their warning. */
  user_login: string;
  /** The user name of the user that has acknowledged their warning. */
  user_name: string;
};

/**
 * Sends a notification when a warning is sent to a user (`channel.warning.send`, v1).
 *
 * Authorization:
 * 🤖: `moderator:read:warnings` | `moderator:manage:warnings` (for `moderator_user_id`)
 * 👤: `moderator:read:warnings` | `moderator:manage:warnings` (matching `moderator_user_id`)
 */
export type ChannelWarningSendEvent = {
  /** The user ID of the broadcaster. */
  broadcaster_user_id: string;
  /** The login of the broadcaster. */
  broadcaster_user_login: string;
  /** The user name of the broadcaster. */
  broadcaster_user_name: string;
  /** The user ID of the moderator who sent the warning (same as `broadcaster_user_id` if sent by broadcaster). */
  moderator_user_id: string;
  /** The login of the moderator. */
  moderator_user_login: string;
  /** The user name of the moderator. */
  moderator_user_name: string;
  /** The ID of the user being warned. */
  user_id: string;
  /** The login of the user being warned. */
  user_login: string;
  /** The user name of the user being warned. */
  user_name: string;
  /** The reason given for the warning (`null` if no custom reason, in which case `chat_rules_cited` is set). */
  reason: string | null;
  /** The chat rules cited for the warning (`null` if none cited, in which case `reason` is set). */
  chat_rules_cited: string[] | null;
};

// ============================================================================
// Channel Points
// ============================================================================

/**
 * Sends a notification when a viewer has redeemed an automatic channel points reward on the specified channel (`channel.channel_points_automatic_reward_redemption.add`, v2).
 *
 * Authorization:
 * 🤖: `channel:read:redemptions` | `channel:manage:redemptions`
 * 👤: `channel:read:redemptions` | `channel:manage:redemptions`
 */
export type ChannelPointsAutomaticRewardRedemptionAddEvent = {
  /** The ID of the channel where the reward was redeemed. */
  broadcaster_user_id: string;
  /** The login of the channel where the reward was redeemed. */
  broadcaster_user_login: string;
  /** The display name of the channel where the reward was redeemed. */
  broadcaster_user_name: string;
  /** The ID of the redeeming user. */
  user_id: string;
  /** The login of the redeeming user. */
  user_login: string;
  /** The display name of the redeeming user. */
  user_name: string;
  /** The ID of the Redemption. */
  id: string;
  /** An object that contains the reward information. */
  reward: {
    /** The type of reward. */
    type:
      | "single_message_bypass_sub_mode"
      | "send_highlighted_message"
      | "random_sub_emote_unlock"
      | "chosen_sub_emote_unlock"
      | "chosen_modified_sub_emote_unlock";
    /** The reward's cost in Channel Points. */
    channel_points: number;
    /** Emote associated with the reward. */
    emote: {
      /** The emote ID. */
      id: string;
      /** The human readable emote token. */
      name: string;
    } | null;
  };
  /** An object that contains the user message and emote information needed to recreate the message. `null` for emote unlock rewards or if AutoMod held the message. */
  message: {
    /** The chat message in plain text. */
    text: string;
    /** The ordered list of chat message fragments. */
    fragments: {
      /** The message text in fragment. */
      text: string;
      /** The type of message fragment. */
      type: "text" | "emote";
      /** The metadata pertaining to the emote. */
      emote: {
        /** The ID that uniquely identifies this emote. */
        id: string;
      } | null;
    }[];
  } | null;
  /** The UTC date and time (in RFC3339 format) of when the reward was redeemed. */
  redeemed_at: string;
};

/**
 * Sends a notification when a user redeems a custom channel points reward on the specified channel (`channel.channel_points_custom_reward_redemption.add`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:redemptions` | `channel:manage:redemptions`
 * 👤: `channel:read:redemptions` | `channel:manage:redemptions`
 */
export type ChannelPointsCustomRewardRedemptionAddEvent = {
  /** The redemption identifier. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** User ID of the user that redeemed the reward. */
  user_id: string;
  /** Login of the user that redeemed the reward. */
  user_login: string;
  /** Display name of the user that redeemed the reward. */
  user_name: string;
  /** The user input provided. Empty string if not provided. */
  user_input: string;
  /** The redemption's status. */
  status: "unknown" | "unfulfilled" | "fulfilled" | "canceled";
  /** RFC3339 timestamp of when the reward was redeemed. */
  redeemed_at: string;
  /** Basic information about the reward that was redeemed, at the time it was redeemed. */
  reward: {
    /** The reward identifier. */
    id: string;
    /** The reward name. */
    title: string;
    /** The reward cost. */
    cost: number;
    /** The reward description. */
    prompt: string;
  };
};

/**
 * Sends a notification when the status of a redemption of a channel points custom reward changes on the specified channel (`channel.channel_points_custom_reward_redemption.update`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:redemptions` | `channel:manage:redemptions`
 * 👤: `channel:read:redemptions` | `channel:manage:redemptions`
 */
export type ChannelPointsCustomRewardRedemptionUpdateEvent = {
  /** The redemption identifier. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** User ID of the user that redeemed the reward. */
  user_id: string;
  /** Login of the user that redeemed the reward. */
  user_login: string;
  /** Display name of the user that redeemed the reward. */
  user_name: string;
  /** The user input provided. Empty string if not provided. */
  user_input: string;
  /** The updated status (will be `fulfilled` or `canceled`). */
  status: "unknown" | "unfulfilled" | "fulfilled" | "canceled";
  /** Basic information about the reward that was redeemed, at the time it was redeemed. */
  reward: {
    /** The reward identifier. */
    id: string;
    /** The reward name. */
    title: string;
    /** The reward cost. */
    cost: number;
    /** The reward description. */
    prompt: string;
  };
  /** RFC3339 timestamp of when the reward was redeemed. */
  redeemed_at: string;
};

/**
 * Sends a notification when a custom channel points reward has been created for the specified channel (`channel.channel_points_custom_reward.add`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:redemptions` | `channel:manage:redemptions`
 * 👤: `channel:read:redemptions` | `channel:manage:redemptions`
 */
export type ChannelPointsCustomRewardAddEvent = {
  /** The reward identifier. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** Is the reward currently enabled. If `false`, the reward won't show up to viewers. */
  is_enabled: boolean;
  /** Is the reward currently paused. If `true`, viewers can't redeem. */
  is_paused: boolean;
  /** Is the reward currently in stock. If `false`, viewers can't redeem. */
  is_in_stock: boolean;
  /** The reward title. */
  title: string;
  /** The reward cost. */
  cost: number;
  /** The reward description. */
  prompt: string;
  /** Does the viewer need to enter information when redeeming the reward. */
  is_user_input_required: boolean;
  /** Should redemptions be set to `fulfilled` status immediately when redeemed and skip the request queue. */
  should_redemptions_skip_request_queue: boolean;
  /** Whether a maximum per stream is enabled and what the maximum is. */
  max_per_stream: {
    /** Is the setting enabled. */
    is_enabled: boolean;
    /** The max per stream limit. */
    value: number;
  };
  /** Whether a maximum per user per stream is enabled and what the maximum is. */
  max_per_user_per_stream: {
    /** Is the setting enabled. */
    is_enabled: boolean;
    /** The max per user per stream limit. */
    value: number;
  };
  /** Custom background color for the reward (`#RRGGBB`, or empty string if not set). */
  background_color: string;
  /** Set of custom images of 1x, 2x and 4x sizes for the reward. Always `null` on creation. */
  image: {
    /** URL for the image at 1x size. */
    url_1x: string;
    /** URL for the image at 2x size. */
    url_2x: string;
    /** URL for the image at 4x size. */
    url_4x: string;
  } | null;
  /** Set of default images of 1x, 2x and 4x sizes for the reward. */
  default_image: {
    /** URL for the image at 1x size. */
    url_1x: string;
    /** URL for the image at 2x size. */
    url_2x: string;
    /** URL for the image at 4x size. */
    url_4x: string;
  };
  /** Whether a cooldown is enabled and what the cooldown is in seconds. */
  global_cooldown: {
    /** Is the setting enabled. */
    is_enabled: boolean;
    /** The cooldown in seconds. */
    seconds: number;
  };
  /** Timestamp of the cooldown expiration. `null` if the reward isn't on cooldown. */
  cooldown_expires_at: string | null;
  /** The number of redemptions redeemed during the current live stream. `null` if stream isn't live or `max_per_stream` isn't enabled. */
  redemptions_redeemed_current_stream: number | null;
};

/**
 * Sends a notification when a custom channel points reward has been removed from the specified channel (`channel.channel_points_custom_reward.remove`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:redemptions` | `channel:manage:redemptions`
 * 👤: `channel:read:redemptions` | `channel:manage:redemptions`
 */
export type ChannelPointsCustomRewardRemoveEvent = {
  /** The reward identifier. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** Is the reward currently enabled. */
  is_enabled: boolean;
  /** Is the reward currently paused. */
  is_paused: boolean;
  /** Is the reward currently in stock. */
  is_in_stock: boolean;
  /** The reward title. */
  title: string;
  /** The reward cost. */
  cost: number;
  /** The reward description. */
  prompt: string;
  /** Does the viewer need to enter information when redeeming the reward. */
  is_user_input_required: boolean;
  /** Should redemptions be set to `fulfilled` status immediately when redeemed and skip the request queue. */
  should_redemptions_skip_request_queue: boolean;
  /** Whether a maximum per stream is enabled and what the maximum is. */
  max_per_stream: {
    /** Is the setting enabled. */
    is_enabled: boolean;
    /** The max per stream limit. */
    value: number;
  };
  /** Whether a maximum per user per stream is enabled and what the maximum is. */
  max_per_user_per_stream: {
    /** Is the setting enabled. */
    is_enabled: boolean;
    /** The max per user per stream limit. */
    value: number;
  };
  /** Custom background color for the reward (`#RRGGBB`, or empty string if none). */
  background_color: string;
  /** Set of custom images of 1x, 2x and 4x sizes for the reward (`null` if no custom images uploaded). */
  image: {
    /** URL for the image at 1x size. */
    url_1x: string;
    /** URL for the image at 2x size. */
    url_2x: string;
    /** URL for the image at 4x size. */
    url_4x: string;
  } | null;
  /** Set of default images of 1x, 2x and 4x sizes for the reward. */
  default_image: {
    /** URL for the image at 1x size. */
    url_1x: string;
    /** URL for the image at 2x size. */
    url_2x: string;
    /** URL for the image at 4x size. */
    url_4x: string;
  };
  /** Whether a cooldown is enabled and what the cooldown is in seconds. */
  global_cooldown: {
    /** Is the setting enabled. */
    is_enabled: boolean;
    /** The cooldown in seconds. */
    seconds: number;
  };
  /** Timestamp of the cooldown expiration (`null` if not on cooldown). */
  cooldown_expires_at: string | null;
  /** The number of redemptions redeemed during the current live stream (`null` if offline or `max_per_stream` disabled). */
  redemptions_redeemed_current_stream: number | null;
};

/**
 * Sends a notification when a custom channel points reward is updated for the specified channel (`channel.channel_points_custom_reward.update`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:redemptions` | `channel:manage:redemptions`
 * 👤: `channel:read:redemptions` | `channel:manage:redemptions`
 */
export type ChannelPointsCustomRewardUpdateEvent = {
  /** The reward identifier. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** Is the reward currently enabled. */
  is_enabled: boolean;
  /** Is the reward currently paused. */
  is_paused: boolean;
  /** Is the reward currently in stock. */
  is_in_stock: boolean;
  /** The reward title. */
  title: string;
  /** The reward cost. */
  cost: number;
  /** The reward description. */
  prompt: string;
  /** Does the viewer need to enter information when redeeming the reward. */
  is_user_input_required: boolean;
  /** Should redemptions be set to `fulfilled` status immediately when redeemed and skip the request queue. */
  should_redemptions_skip_request_queue: boolean;
  /** Whether a maximum per stream is enabled and what the maximum is. */
  max_per_stream: {
    /** Is the setting enabled. */
    is_enabled: boolean;
    /** The max per stream limit. */
    value: number;
  };
  /** Whether a maximum per user per stream is enabled and what the maximum is. */
  max_per_user_per_stream: {
    /** Is the setting enabled. */
    is_enabled: boolean;
    /** The max per user per stream limit. */
    value: number;
  };
  /** Custom background color for the reward (`#RRGGBB`, or empty string if none). */
  background_color: string;
  /** Set of custom images of 1x, 2x and 4x sizes for the reward (`null` if no custom images uploaded). */
  image: {
    /** URL for the image at 1x size. */
    url_1x: string;
    /** URL for the image at 2x size. */
    url_2x: string;
    /** URL for the image at 4x size. */
    url_4x: string;
  } | null;
  /** Set of default images of 1x, 2x and 4x sizes for the reward. */
  default_image: {
    /** URL for the image at 1x size. */
    url_1x: string;
    /** URL for the image at 2x size. */
    url_2x: string;
    /** URL for the image at 4x size. */
    url_4x: string;
  };
  /** Whether a cooldown is enabled and what the cooldown is in seconds. */
  global_cooldown: {
    /** Is the setting enabled. */
    is_enabled: boolean;
    /** The cooldown in seconds. */
    seconds: number;
  };
  /** Timestamp of the cooldown expiration (`null` if not on cooldown). */
  cooldown_expires_at: string | null;
  /** The number of redemptions redeemed during the current live stream (`null` if offline or `max_per_stream` disabled). */
  redemptions_redeemed_current_stream: number | null;
};

// ============================================================================
// Charity
// ============================================================================

/**
 * Sends a notification when a user donates to the broadcaster's charity campaign (`channel.charity_campaign.donate`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:charity`
 * 👤: `channel:read:charity`
 */
export type ChannelCharityCampaignDonateEvent = {
  /** An ID that identifies the donation. The ID is unique across campaigns. */
  id: string;
  /** An ID that identifies the charity campaign. */
  campaign_id: string;
  /** An ID that identifies the broadcaster that's running the campaign. */
  broadcaster_user_id: string;
  /** The broadcaster's login name. */
  broadcaster_user_login: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** An ID that identifies the user that donated to the campaign. */
  user_id: string;
  /** The user's login name. */
  user_login: string;
  /** The user's display name. */
  user_name: string;
  /** The charity's name. */
  charity_name: string;
  /** A description of the charity. */
  charity_description: string;
  /** A URL to an image of the charity's logo (typically PNG 100px x 100px). */
  charity_logo: string;
  /** A URL to the charity's website. Is an empty string if the charity doesn't have a website. */
  charity_website: string;
  /** An object that contains the amount of money that the user donated. */
  amount: {
    /** The monetary amount specified in the currency's minor unit (e.g. cents for USD). */
    value: number;
    /** The number of decimal places used by the currency (`value / 10^decimal_places`). */
    decimal_places: number;
    /** The ISO-4217 three-letter currency code that identifies the type of currency in `value`. */
    currency: string;
  };
};

/**
 * Sends notifications when progress is made towards the campaign's goal or when the broadcaster changes the fundraising goal (`channel.charity_campaign.progress`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:charity`
 * 👤: `channel:read:charity`
 */
export type ChannelCharityCampaignProgressEvent = {
  /** An ID that identifies the charity campaign. */
  id: string;
  /** An ID that identifies the broadcaster that's running the campaign. */
  broadcaster_user_id: string;
  /** The broadcaster's login name. */
  broadcaster_user_login: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** The charity's name. */
  charity_name: string;
  /** A description of the charity. */
  charity_description: string;
  /** A URL to an image of the charity's logo. */
  charity_logo: string;
  /** A URL to the charity's website. Is an empty string if the charity doesn't have a website. */
  charity_website: string;
  /** An object that contains the current amount of donations that the campaign has received. */
  current_amount: {
    /** The monetary amount specified in the currency's minor unit. */
    value: number;
    /** The number of decimal places used by the currency (`value / 10^decimal_places`). */
    decimal_places: number;
    /** The ISO-4217 three-letter currency code that identifies the type of currency in `value`. */
    currency: string;
  };
  /** An object that contains the campaign's target fundraising goal. If the broadcaster didn't set a goal, `value` is `0`. */
  target_amount: {
    /** The monetary amount specified in the currency's minor unit. */
    value: number;
    /** The number of decimal places used by the currency (`value / 10^decimal_places`). */
    decimal_places: number;
    /** The ISO-4217 three-letter currency code that identifies the type of currency in `value`. */
    currency: string;
  };
};

/**
 * Sends a notification when the broadcaster starts a charity campaign, or resumes a charity campaign that they stopped (`channel.charity_campaign.start`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:charity`
 * 👤: `channel:read:charity`
 */
export type ChannelCharityCampaignStartEvent = {
  /** An ID that identifies the charity campaign. */
  id: string;
  /** An ID that identifies the broadcaster that's running the campaign. */
  broadcaster_user_id: string;
  /** The broadcaster's login name. */
  broadcaster_user_login: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** The charity's name. */
  charity_name: string;
  /** A description of the charity. */
  charity_description: string;
  /** A URL to an image of the charity's logo. */
  charity_logo: string;
  /** A URL to the charity's website. Is an empty string if the charity doesn't have a website. */
  charity_website: string;
  /** An object that contains the current amount of donations that the campaign has received. */
  current_amount: {
    /** The monetary amount specified in the currency's minor unit. */
    value: number;
    /** The number of decimal places used by the currency (`value / 10^decimal_places`). */
    decimal_places: number;
    /** The ISO-4217 three-letter currency code that identifies the type of currency in `value`. */
    currency: string;
  };
  /** An object that contains the campaign's target fundraising goal. If the broadcaster didn't set a goal, `value` is `0`. */
  target_amount: {
    /** The monetary amount specified in the currency's minor unit. */
    value: number;
    /** The number of decimal places used by the currency (`value / 10^decimal_places`). */
    decimal_places: number;
    /** The ISO-4217 three-letter currency code that identifies the type of currency in `value`. */
    currency: string;
  };
  /** The UTC date and time (in RFC3339 format) of when the broadcaster started the campaign, or most recently resumed it. */
  started_at: string;
};

/**
 * Sends a notification when a charity campaign stops (`channel.charity_campaign.stop`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:charity`
 * 👤: `channel:read:charity`
 */
export type ChannelCharityCampaignStopEvent = {
  /** An ID that identifies the charity campaign. */
  id: string;
  /** An ID that identifies the broadcaster that ran the campaign. */
  broadcaster_user_id: string;
  /** The broadcaster's login name. */
  broadcaster_user_login: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** The charity's name. */
  charity_name: string;
  /** A description of the charity. */
  charity_description: string;
  /** A URL to an image of the charity's logo. */
  charity_logo: string;
  /** A URL to the charity's website. Is an empty string if the charity doesn't have a website. */
  charity_website: string;
  /** An object that contains the amount of donations that the campaign received as of when it stopped. */
  current_amount: {
    /** The monetary amount specified in the currency's minor unit. */
    value: number;
    /** The number of decimal places used by the currency (`value / 10^decimal_places`). */
    decimal_places: number;
    /** The ISO-4217 three-letter currency code that identifies the type of currency in `value`. */
    currency: string;
  };
  /** An object that contains the campaign's target fundraising goal. If the broadcaster didn't set a goal, `value` is `0`. */
  target_amount: {
    /** The monetary amount specified in the currency's minor unit. */
    value: number;
    /** The number of decimal places used by the currency (`value / 10^decimal_places`). */
    decimal_places: number;
    /** The ISO-4217 three-letter currency code that identifies the type of currency in `value`. */
    currency: string;
  };
  /** The UTC date and time (in RFC3339 format) of when the campaign stopped. */
  stopped_at: string;
};

// ============================================================================
// Chat
// ============================================================================

/**
 * Sends a notification when emote-only, followers-only, slow, subscriber-only, or unique chat mode changes in the broadcaster's chat room (`channel.chat_settings.update`, v1).
 *
 * Authorization:
 * 🤖: `user:read:chat` + `user:bot` (for `user_id`), and `channel:bot` (for `broadcaster_user_id`, unless `user_id` is broadcaster or moderator)
 * 👤: `user:read:chat` (matching `user_id`)
 */
export type ChannelChatSettingsUpdateEvent = {
  /** The ID of the broadcaster specified in the request. */
  broadcaster_user_id: string;
  /** The login of the broadcaster specified in the request. */
  broadcaster_user_login: string;
  /** The user name of the broadcaster specified in the request. */
  broadcaster_user_name: string;
  /** `true` if only messages that are 100% emotes are allowed; otherwise `false`. */
  emote_mode: boolean;
  /** `true` if the broadcaster restricts the chat room to followers only; otherwise `false`. */
  follower_mode: boolean;
  /** The length of time, in minutes, that the followers must have followed the broadcaster to participate in chat. `null` if `follower_mode` is `false`. */
  follower_mode_duration_minutes: number | null;
  /** `true` if the broadcaster applies a delay between sending messages; otherwise `false`. */
  slow_mode: boolean;
  /** The amount of time, in seconds, that users need to wait between sending messages. `null` if `slow_mode` is `false`. */
  slow_mode_wait_time_seconds: number | null;
  /** `true` if the broadcaster restricts the chat room to subscribers only; otherwise `false`. */
  subscriber_mode: boolean;
  /** `true` if the broadcaster requires unique messages only; otherwise `false`. */
  unique_chat_mode: boolean;
};

/**
 * Sends a notification when the broadcaster or one of their moderators clears all messages from the chat room (`channel.chat.clear`, v1).
 *
 * Authorization:
 * 🤖: `user:read:chat` + `user:bot` (for `user_id`), and `channel:bot` (for `broadcaster_user_id`, unless `user_id` is broadcaster or moderator)
 * 👤: `user:read:chat` (matching `user_id`)
 */
export type ChannelChatClearEvent = {
  /** The broadcaster user ID. */
  broadcaster_user_id: string;
  /** The broadcaster display name. */
  broadcaster_user_name: string;
  /** The broadcaster login. */
  broadcaster_user_login: string;
};

/**
 * Sends a notification when a user is banned or put in a timeout, which clears all of that user's messages from chat (`channel.chat.clear_user_messages`, v1).
 *
 * Authorization:
 * 🤖: `user:read:chat` + `user:bot` (for `user_id`), and `channel:bot` (for `broadcaster_user_id`, unless `user_id` is broadcaster or moderator)
 * 👤: `user:read:chat` (matching `user_id`)
 */
export type ChannelChatClearUserMessagesEvent = {
  /** The broadcaster user ID. */
  broadcaster_user_id: string;
  /** The broadcaster display name. */
  broadcaster_user_name: string;
  /** The broadcaster login. */
  broadcaster_user_login: string;
  /** The ID of the user that was banned or put in a timeout. All of their messages are deleted. */
  target_user_id: string;
  /** The user name of the user that was banned or put in a timeout. */
  target_user_name: string;
  /** The user login of the user that was banned or put in a timeout. */
  target_user_login: string;
};

/**
 * Sends a notification when any user sends a message to a channel's chat room (`channel.chat.message`, v1).
 *
 * Authorization:
 * 🤖: `user:read:chat` + `user:bot` (for `user_id`), and `channel:bot` (for `broadcaster_user_id`, unless `user_id` is broadcaster or moderator)
 * 👤: `user:read:chat` (matching `user_id`)
 */
export type ChatMessageEvent = {
  /** The broadcaster user ID. */
  broadcaster_user_id: string;
  /** The broadcaster login. */
  broadcaster_user_login: string;
  /** The broadcaster display name. */
  broadcaster_user_name: string;
  /** The user ID of the user that sent the message. */
  chatter_user_id: string;
  /** The user login of the user that sent the message. */
  chatter_user_login: string;
  /** The user name of the user that sent the message. */
  chatter_user_name: string;
  /** A UUID that identifies the message. */
  message_id: string;
  /** The structured chat message. */
  message: {
    /** The chat message in plain text. */
    text: string;
    /** Ordered list of chat message fragments. */
    fragments: {
      /** The type of message fragment. */
      type: "text" | "cheermote" | "emote" | "mention" | "gif";
      /** Message text in fragment. */
      text: string;
      /** Metadata pertaining to the cheermote. */
      cheermote: {
        /** The name portion of the Cheermote string that you use in chat to cheer Bits, converted to lowercase. */
        prefix: string;
        /** The amount of Bits cheered. */
        bits: number;
        /** The minimum number of Bits for the Cheermote tier that the cheer reached. */
        tier: number;
      } | null;
      /** Metadata pertaining to the emote. */
      emote: {
        /** An ID that uniquely identifies this emote. */
        id: string;
        /** An ID that identifies the emote set that the emote belongs to. */
        emote_set_id: string;
        /** The ID of the broadcaster who owns the emote. */
        owner_id: string;
        /** The formats that the emote is available in (`static`, `animated`). */
        format: ("animated" | "static")[];
      } | null;
      /** Metadata pertaining to the mention. */
      mention: {
        /** The user ID of the mentioned user. */
        user_id: string;
        /** The user name of the mentioned user. */
        user_name: string;
        /** The user login of the mentioned user. */
        user_login: string;
      } | null;
      /** Metadata pertaining to the GIF. */
      gif: {
        /** An ID that uniquely identifies this GIF. */
        id: string;
        /** The URL of the GIF asset. Must be used unmodified. */
        url: string;
      } | null;
    }[];
  };
  /** The type of message. In a shared chat session, copies delivered to other participants' channels always have `text`. */
  message_type:
    | "text"
    | "channel_points_highlighted"
    | "channel_points_sub_only"
    | "power_ups_message_effect"
    | "power_ups_gigantified_emote";
  /** List of chat badges. */
  badges: {
    /** An ID that identifies this set of chat badges (e.g., `bits` or `subscriber`). */
    set_id: string;
    /** An ID that identifies this version of the badge. */
    id: string;
    /** Contains metadata related to the badge, or an empty string if the badge has none. */
    info: string;
  }[];
  /** Metadata if this message is a cheer. */
  cheer: {
    /** The amount of Bits the user cheered. */
    bits: number;
  } | null;
  /** The color of the user's name in the chat room as `#<RGB>`. May be empty if never set. */
  color: string;
  /** Metadata if this message is a reply. */
  reply: {
    /** An ID that uniquely identifies the parent message that this message is replying to. */
    parent_message_id: string;
    /** The message body of the parent message. */
    parent_message_body: string;
    /** User ID of the sender of the parent message. */
    parent_user_id: string;
    /** User name of the sender of the parent message. */
    parent_user_name: string;
    /** User login of the sender of the parent message. */
    parent_user_login: string;
    /** An ID that identifies the parent message of the reply thread. */
    thread_message_id: string;
    /** User ID of the sender of the thread's parent message. */
    thread_user_id: string;
    /** User name of the sender of the thread's parent message. */
    thread_user_name: string;
    /** User login of the sender of the thread's parent message. */
    thread_user_login: string;
  } | null;
  /** The ID of a channel points custom reward that was redeemed. */
  channel_points_custom_reward_id: string | null;
  /** An ID for the type of animation selected as part of a Power-ups message effect. Is `null` unless `message_type` is `power_ups_message_effect`. */
  channel_points_animation_id: string | null;
  /** The broadcaster user ID of the channel the message was sent from (in shared chat). `null` if sent in the same channel. */
  source_broadcaster_user_id: string | null;
  /** The user name of the broadcaster of the channel the message was sent from (in shared chat). `null` if sent in the same channel. */
  source_broadcaster_user_name: string | null;
  /** The login of the broadcaster of the channel the message was sent from (in shared chat). `null` if sent in the same channel. */
  source_broadcaster_user_login: string | null;
  /** The UUID that identifies the source message from the channel the message was sent from (in shared chat). `null` if sent in the same channel. */
  source_message_id: string | null;
  /** The list of chat badges for the chatter in the channel the message was sent from (in shared chat). `null` if sent in the same channel. */
  source_badges:
    | {
        /** The ID that identifies this set of chat badges. */
        set_id: string;
        /** The ID that identifies this version of the badge. */
        id: string;
        /** Contains metadata related to the badge, or an empty string if the badge has none. */
        info: string;
      }[]
    | null;
  /** Whether a message sent during a shared chat session was sent only to the source channel. `null` if not in a shared chat session. */
  is_source_only: boolean | null;
};

/**
 * Sends a notification when the broadcaster or a moderator removes a specific message from the chat room (`channel.chat.message_delete`, v1).
 *
 * Authorization:
 * 🤖: `user:read:chat` + `user:bot` (for `user_id`), and `channel:bot` (for `broadcaster_user_id`, unless `user_id` is broadcaster or moderator)
 * 👤: `user:read:chat` (matching `user_id`)
 */
export type ChannelChatMessageDeleteEvent = {
  /** The broadcaster user ID. */
  broadcaster_user_id: string;
  /** The broadcaster display name. */
  broadcaster_user_name: string;
  /** The broadcaster login. */
  broadcaster_user_login: string;
  /** The ID of the user whose message was deleted. */
  target_user_id: string;
  /** The user name of the user whose message was deleted. */
  target_user_name: string;
  /** The user login of the user whose message was deleted. */
  target_user_login: string;
  /** A UUID that identifies the message that was removed. */
  message_id: string;
};

/**
 * Sends a notification when an event that appears in chat occurs, such as someone subscribing to the channel or a subscription gift (`channel.chat.notification`, v1).
 *
 * Authorization:
 * 🤖: `user:read:chat` + `user:bot` (for `user_id`), and `channel:bot` (for `broadcaster_user_id`, unless `user_id` is broadcaster or moderator)
 * 👤: `user:read:chat` (matching `user_id`)
 */
export type ChannelChatNotificationEvent = {
  /** The broadcaster user ID. */
  broadcaster_user_id: string;
  /** The broadcaster display name. */
  broadcaster_user_name: string;
  /** The broadcaster login. */
  broadcaster_user_login: string;
  /** The user ID of the user that sent the message. `null` if `chatter_is_anonymous` is `true`. */
  chatter_user_id: string | null;
  /** The display name of the user that sent the message. `null` if `chatter_is_anonymous` is `true`. */
  chatter_user_name: string | null;
  /** The user login of the user that sent the message. `null` if `chatter_is_anonymous` is `true`. */
  chatter_user_login: string | null;
  /** Whether or not the chatter is anonymous. */
  chatter_is_anonymous: boolean;
  /** The color of the user's name in the chat room. */
  color: string;
  /** The list of chat badges for the chatter in the broadcaster's channel. */
  badges: {
    /** An ID that identifies this set of chat badges. */
    set_id: string;
    /** An ID that identifies this version of the badge. */
    id: string;
    /** Contains metadata related to the chat badge, or an empty string. */
    info: string;
  }[];
  /** The message Twitch shows in the chat room for this notice (empty string for announcements). */
  system_message: string;
  /** A UUID that identifies the message. */
  message_id: string;
  /** The structured chat message. */
  message: {
    /** The chat message in plain text. */
    text: string;
    /** Ordered list of chat message fragments. */
    fragments: {
      /** The type of message fragment. */
      type: "text" | "emote" | "mention";
      /** Message text in fragment. */
      text: string;
      /** Always `null`. Notification messages don't contain Cheermotes. */
      cheermote: null;
      /** Metadata pertaining to the emote. */
      emote: {
        /** An ID that uniquely identifies this emote. */
        id: string;
        /** An ID that identifies the emote set that the emote belongs to. */
        emote_set_id: string;
        /** The ID of the broadcaster who owns the emote. */
        owner_id: string;
        /** The formats that the emote is available in (`static`, `animated`). */
        format: ("animated" | "static")[];
      } | null;
      /** Metadata pertaining to the mention. */
      mention: {
        /** The user ID of the mentioned user. */
        user_id: string;
        /** The user name of the mentioned user. */
        user_name: string;
        /** The user login of the mentioned user. */
        user_login: string;
      } | null;
    }[];
  };
  /** The type of notice. */
  notice_type:
    | "sub"
    | "resub"
    | "sub_gift"
    | "community_sub_gift"
    | "gift_paid_upgrade"
    | "prime_paid_upgrade"
    | "raid"
    | "unraid"
    | "pay_it_forward"
    | "announcement"
    | "bits_badge_tier"
    | "charity_donation"
    | "watch_streak"
    | "modiversary"
    | "gifted_drops_summary"
    | "shared_chat_sub"
    | "shared_chat_resub"
    | "shared_chat_sub_gift"
    | "shared_chat_community_sub_gift"
    | "shared_chat_gift_paid_upgrade"
    | "shared_chat_prime_paid_upgrade"
    | "shared_chat_raid"
    | "shared_chat_pay_it_forward"
    | "shared_chat_announcement"
    | "shared_chat_modiversary"
    | "shared_chat_gifted_drops_summary"
    | "unknown";
  /** Information about the `sub` event. `null` if `notice_type` is not `sub`. */
  sub: {
    /** The type of subscription plan being used (`1000`, `2000`, or `3000`). */
    sub_tier: "1000" | "2000" | "3000";
    /** Indicates if the subscription was obtained through Amazon Prime. */
    is_prime: boolean;
    /** The number of months the subscription is for. */
    duration_months: number;
    /** Whether the notice is for the start of a free trial. Is `true` if the user started a free trial. A trial start is usually a `sub` notice, but it's a `resub` notice if the user subscribed to the channel before through Prime or a gift. */
    is_free_trial: boolean;
  } | null;
  /** Information about the `resub` event. `null` if `notice_type` is not `resub`. */
  resub: {
    /** The total number of months the user has subscribed. */
    cumulative_months: number;
    /** The number of months the subscription is for. */
    duration_months: number;
    /** The number of consecutive months the user has been subscribed (`null` if opted out). */
    streak_months: number | null;
    /** The type of subscription plan being used (`1000`, `2000`, or `3000`). */
    sub_tier: "1000" | "2000" | "3000";
    /** Whether or not this subscription is a Prime subscription. */
    is_prime: boolean;
    /** Whether or not the resub was a result of a gift. */
    is_gift: boolean;
    /** Whether the gift was anonymous (`null` if `is_gift` is `false`). */
    gifter_is_anonymous: boolean | null;
    /** The user ID of the subscription gifter (`null` if `is_gift` is `false` or anonymous). */
    gifter_user_id: string | null;
    /** The user name of the subscription gifter (`null` if `is_gift` is `false` or anonymous). */
    gifter_user_name: string | null;
    /** The user login of the subscription gifter (`null` if `is_gift` is `false` or anonymous). */
    gifter_user_login: string | null;
    /** Whether the notice is for the start of a free trial. Is `true` if the user started a free trial. A trial start is usually a `sub` notice, but it's a `resub` notice if the user subscribed to the channel before through Prime or a gift. */
    is_free_trial: boolean;
  } | null;
  /** Information about the `sub_gift` event. `null` if `notice_type` is not `sub_gift`. */
  sub_gift: {
    /** The number of months the subscription is for. */
    duration_months: number;
    /** The number of gifts the gifter has given in this channel (`null` if anonymous, `0` if hidden/unavailable). */
    cumulative_total: number | null;
    /** The user ID of the subscription gift recipient. */
    recipient_user_id: string;
    /** The user name of the subscription gift recipient. */
    recipient_user_name: string;
    /** The user login of the subscription gift recipient. */
    recipient_user_login: string;
    /** The type of subscription plan being used (`1000`, `2000`, or `3000`). */
    sub_tier: "1000" | "2000" | "3000";
    /** The ID of the associated community gift (`null` if not associated). */
    community_gift_id: string | null;
  } | null;
  /** Information about the `community_sub_gift` event. `null` if `notice_type` is not `community_sub_gift`. */
  community_sub_gift: {
    /** The ID of the associated community gift. */
    id: string;
    /** Number of subscriptions being gifted. */
    total: number;
    /** The type of subscription plan being used (`1000`, `2000`, or `3000`). */
    sub_tier: "1000" | "2000" | "3000";
    /** The number of gifts the gifter has given in this channel (`null` if anonymous, `0` if hidden/unavailable). */
    cumulative_total: number | null;
  } | null;
  /** Information about the `gift_paid_upgrade` event. `null` if `notice_type` is not `gift_paid_upgrade`. */
  gift_paid_upgrade: {
    /** Whether the gift was given anonymously. */
    gifter_is_anonymous: boolean;
    /** The user ID of the user who gifted the subscription (`null` if anonymous). */
    gifter_user_id: string | null;
    /** The user name of the user who gifted the subscription (`null` if anonymous). */
    gifter_user_name: string | null;
    /** The user login of the user who gifted the subscription (`null` if anonymous). */
    gifter_user_login: string | null;
  } | null;
  /** Information about the `prime_paid_upgrade` event. `null` if `notice_type` is not `prime_paid_upgrade`. */
  prime_paid_upgrade: {
    /** The type of subscription plan being used (`1000`, `2000`, or `3000`). */
    sub_tier: "1000" | "2000" | "3000";
  } | null;
  /** Information about the `pay_it_forward` event. `null` if `notice_type` is not `pay_it_forward`. */
  pay_it_forward: {
    /** The user ID of the recipient (`null` if paid forward to the community). */
    recipient_user_id: string | null;
    /** The user name of the recipient (`null` if paid forward to the community). */
    recipient_user_name: string | null;
    /** The user login of the recipient (`null` if paid forward to the community). */
    recipient_user_login: string | null;
    /** Whether the user who originally gifted the chatter's subscription did so anonymously. */
    gifter_is_anonymous: boolean;
    /** The user ID of the original gifter (`null` if anonymous). */
    gifter_user_id: string | null;
    /** The user name of the original gifter (`null` if anonymous). */
    gifter_user_name: string | null;
    /** The user login of the original gifter (`null` if anonymous). */
    gifter_user_login: string | null;
  } | null;
  /** Information about the `raid` event. `null` if `notice_type` is not `raid`. */
  raid: {
    /** The user ID of the broadcaster raiding this channel. */
    user_id: string;
    /** The user name of the broadcaster raiding this channel. */
    user_name: string;
    /** The login name of the broadcaster raiding this channel. */
    user_login: string;
    /** The number of viewers raiding this channel. */
    viewer_count: number;
    /** Profile image URL of the broadcaster raiding this channel. */
    profile_image_url: string;
  } | null;
  /** Empty object if `notice_type` is `unraid`, otherwise `null`. */
  unraid: Record<string, never> | null;
  /** Information about the `announcement` event. `null` if `notice_type` is not `announcement`. */
  announcement: {
    /** The color used to highlight the announcement (`PRIMARY`, `BLUE`, `GREEN`, `ORANGE`, `PURPLE`, or empty string). */
    color: "PRIMARY" | "BLUE" | "GREEN" | "ORANGE" | "PURPLE" | "";
  } | null;
  /** Information about the `bits_badge_tier` event. `null` if `notice_type` is not `bits_badge_tier`. */
  bits_badge_tier: {
    /** The tier of the Bits badge the user just earned (e.g., `100`, `1000`, `10000`). */
    tier: number;
  } | null;
  /** Information about the `charity_donation` event. `null` if `notice_type` is not `charity_donation`. */
  charity_donation: {
    /** Name of the charity. */
    charity_name: string;
    /** An object that contains the amount of money that the user paid. */
    amount: {
      /** The monetary amount specified in the currency's minor unit. */
      value: number;
      /** The number of decimal places used by the currency. */
      decimal_places: number;
      /** The ISO-4217 three-letter currency code. */
      currency: string;
    };
  } | null;
  /** Information about the `watch_streak` event. `null` if `notice_type` is not `watch_streak`. */
  watch_streak: {
    /** The number of consecutive broadcasts for which the user has been watching. */
    streak_count: number;
    /** The number of channel points awarded for the Watch Streak milestone. */
    channel_points_awarded: number;
  } | null;
  /** Information about the `modiversary` event. `null` if `notice_type` is not `modiversary`. */
  modiversary: {
    /** The number of months the user has been a moderator in this channel. */
    months: number;
  } | null;
  /** Information about the `gifted_drops_summary` event. `null` if `notice_type` is not `gifted_drops_summary`. */
  gifted_drops_summary: {
    /** The number of users who received a gifted Drop. */
    recipient_count: number;
  } | null;
  /** The broadcaster user ID of the channel the notice was sent from (in shared chat). `null` if in the same channel. */
  source_broadcaster_user_id: string | null;
  /** The user name of the broadcaster of the channel the notice was sent from (in shared chat). `null` if in the same channel. */
  source_broadcaster_user_name: string | null;
  /** The login of the broadcaster of the channel the notice was sent from (in shared chat). `null` if in the same channel. */
  source_broadcaster_user_login: string | null;
  /** The UUID that identifies the source message from the channel the notice was sent from (in shared chat). `null` if in the same channel. */
  source_message_id: string | null;
  /** The list of chat badges for the chatter in the channel the notice was sent from (in shared chat). `null` if in the same channel. */
  source_badges:
    | {
        /** The ID that identifies this set of chat badges. */
        set_id: string;
        /** The ID that identifies this version of the badge. */
        id: string;
        /** Contains metadata related to the chat badge, or an empty string if none. */
        info: string;
      }[]
    | null;
  /** Whether the notification is only sent to the source channel. `null` if not in a shared chat session. */
  is_source_only: boolean | null;
  /** Information about the `shared_chat_sub` event. `null` if `notice_type` is not `shared_chat_sub`. */
  shared_chat_sub: {
    /** The type of subscription plan being used (`1000`, `2000`, or `3000`). */
    sub_tier: "1000" | "2000" | "3000";
    /** Indicates if the subscription was obtained through Amazon Prime. */
    is_prime: boolean;
    /** The number of months the subscription is for. */
    duration_months: number;
    /** Whether the notice is for the start of a free trial. Is `true` if the user started a free trial. A trial start is usually a `sub` notice, but it's a `resub` notice if the user subscribed to the channel before through Prime or a gift. */
    is_free_trial: boolean;
  } | null;
  /** Information about the `shared_chat_resub` event. `null` if `notice_type` is not `shared_chat_resub`. */
  shared_chat_resub: {
    /** The total number of months the user has subscribed. */
    cumulative_months: number;
    /** The number of months the subscription is for. */
    duration_months: number;
    /** The number of consecutive months the user has been subscribed (`null` if opted out). */
    streak_months: number | null;
    /** The type of subscription plan being used (`1000`, `2000`, or `3000`). */
    sub_tier: "1000" | "2000" | "3000";
    /** Whether or not this subscription is a Prime subscription. */
    is_prime: boolean;
    /** Whether or not the resub was a result of a gift. */
    is_gift: boolean;
    /** Whether the gift was anonymous (`null` if `is_gift` is `false`). */
    gifter_is_anonymous: boolean | null;
    /** The user ID of the subscription gifter (`null` if `is_gift` is `false` or anonymous). */
    gifter_user_id: string | null;
    /** The user name of the subscription gifter (`null` if `is_gift` is `false` or anonymous). */
    gifter_user_name: string | null;
    /** The user login of the subscription gifter (`null` if `is_gift` is `false` or anonymous). */
    gifter_user_login: string | null;
    /** Whether the notice is for the start of a free trial. Is `true` if the user started a free trial. A trial start is usually a `sub` notice, but it's a `resub` notice if the user subscribed to the channel before through Prime or a gift. */
    is_free_trial: boolean;
  } | null;
  /** Information about the `shared_chat_sub_gift` event. `null` if `notice_type` is not `shared_chat_sub_gift`. */
  shared_chat_sub_gift: {
    /** The number of months the subscription is for. */
    duration_months: number;
    /** The number of gifts the gifter has given in that channel (`null` if anonymous, `0` if hidden/unavailable). */
    cumulative_total: number | null;
    /** The user ID of the subscription gift recipient. */
    recipient_user_id: string;
    /** The user name of the subscription gift recipient. */
    recipient_user_name: string;
    /** The user login of the subscription gift recipient. */
    recipient_user_login: string;
    /** The type of subscription plan being used (`1000`, `2000`, or `3000`). */
    sub_tier: "1000" | "2000" | "3000";
    /** The ID of the associated community gift (`null` if not associated). */
    community_gift_id: string | null;
  } | null;
  /** Information about the `shared_chat_community_sub_gift` event. `null` if `notice_type` is not `shared_chat_community_sub_gift`. */
  shared_chat_community_sub_gift: {
    /** The ID of the associated community gift. */
    id: string;
    /** Number of subscriptions being gifted. */
    total: number;
    /** The type of subscription plan being used (`1000`, `2000`, or `3000`). */
    sub_tier: "1000" | "2000" | "3000";
    /** The number of gifts the gifter has given in that channel (`null` if anonymous, `0` if hidden/unavailable). */
    cumulative_total: number | null;
  } | null;
  /** Information about the `shared_chat_gift_paid_upgrade` event. `null` if `notice_type` is not `shared_chat_gift_paid_upgrade`. */
  shared_chat_gift_paid_upgrade: {
    /** Whether the gift was given anonymously. */
    gifter_is_anonymous: boolean;
    /** The user ID of the user who gifted the subscription (`null` if anonymous). */
    gifter_user_id: string | null;
    /** The user name of the user who gifted the subscription (`null` if anonymous). */
    gifter_user_name: string | null;
    /** The user login of the user who gifted the subscription (`null` if anonymous). */
    gifter_user_login: string | null;
  } | null;
  /** Information about the `shared_chat_prime_paid_upgrade` event. `null` if `notice_type` is not `shared_chat_prime_paid_upgrade`. */
  shared_chat_prime_paid_upgrade: {
    /** The type of subscription plan being used (`1000`, `2000`, or `3000`). */
    sub_tier: "1000" | "2000" | "3000";
  } | null;
  /** Information about the `shared_chat_pay_it_forward` event. `null` if `notice_type` is not `shared_chat_pay_it_forward`. */
  shared_chat_pay_it_forward: {
    /** The user ID of the recipient (`null` if paid forward to the community). */
    recipient_user_id: string | null;
    /** The user name of the recipient (`null` if paid forward to the community). */
    recipient_user_name: string | null;
    /** The user login of the recipient (`null` if paid forward to the community). */
    recipient_user_login: string | null;
    /** Whether the user who originally gifted the chatter's subscription did so anonymously. */
    gifter_is_anonymous: boolean;
    /** The user ID of the original gifter (`null` if anonymous). */
    gifter_user_id: string | null;
    /** The user name of the original gifter (`null` if anonymous). */
    gifter_user_name: string | null;
    /** The user login of the original gifter (`null` if anonymous). */
    gifter_user_login: string | null;
  } | null;
  /** Information about the `shared_chat_raid` event. `null` if `notice_type` is not `shared_chat_raid`. */
  shared_chat_raid: {
    /** The user ID of the broadcaster raiding that channel. */
    user_id: string;
    /** The user name of the broadcaster raiding that channel. */
    user_name: string;
    /** The login name of the broadcaster raiding that channel. */
    user_login: string;
    /** The number of viewers raiding that channel. */
    viewer_count: number;
    /** Profile image URL of the broadcaster raiding that channel. */
    profile_image_url: string;
  } | null;
  /** Information about the `shared_chat_announcement` event. `null` if `notice_type` is not `shared_chat_announcement`. */
  shared_chat_announcement: {
    /** The color used to highlight the announcement (`PRIMARY`, `BLUE`, `GREEN`, `ORANGE`, `PURPLE`, or empty string). */
    color: "PRIMARY" | "BLUE" | "GREEN" | "ORANGE" | "PURPLE" | "";
  } | null;
  /** Information about the `shared_chat_modiversary` event. `null` if `notice_type` is not `shared_chat_modiversary`. */
  shared_chat_modiversary: {
    /** The number of months the user has been a moderator in that channel. */
    months: number;
  } | null;
  /** Information about the `shared_chat_gifted_drops_summary` event. `null` if `notice_type` is not `shared_chat_gifted_drops_summary`. */
  shared_chat_gifted_drops_summary: {
    /** The number of users who received a gifted Drop. */
    recipient_count: number;
  } | null;
};

/**
 * Notifies a user if their message is caught by AutoMod (`channel.chat.user_message_hold`, v1).
 *
 * Authorization:
 * 🤖: `user:read:chat` + `user:bot` (for `user_id`), and `channel:bot` (for `broadcaster_user_id`, unless `user_id` is broadcaster or moderator)
 * 👤: `user:read:chat` (matching `user_id`)
 */
export type ChannelChatUserMessageHoldEvent = {
  /** The ID of the broadcaster specified in the request. */
  broadcaster_user_id: string;
  /** The login of the broadcaster specified in the request. */
  broadcaster_user_login: string;
  /** The user name of the broadcaster specified in the request. */
  broadcaster_user_name: string;
  /** The User ID of the message sender. */
  user_id: string;
  /** The message sender's login. */
  user_login: string;
  /** The message sender's display name. */
  user_name: string;
  /** The ID of the message that was flagged by automod. */
  message_id: string;
  /** The body of the message. */
  message: {
    /** The contents of the message caught by automod. */
    text: string;
    /** Ordered list of chat message fragments. */
    fragments: {
      /** The type of message fragment. */
      type: "text" | "cheermote" | "emote" | "gif";
      /** Message text in a fragment. */
      text: string;
      /** Metadata pertaining to the emote. */
      emote: {
        /** An ID that uniquely identifies this emote. */
        id: string;
        /** An ID that identifies the emote set that the emote belongs to. */
        emote_set_id: string;
      } | null;
      /** Metadata pertaining to the cheermote. */
      cheermote: {
        /** The name portion of the Cheermote string that you use in chat to cheer Bits, converted to lowercase. */
        prefix: string;
        /** The amount of Bits cheered. */
        bits: number;
        /** The minimum number of Bits for the Cheermote tier that the cheer reached. */
        tier: number;
      } | null;
    }[];
  };
};

/**
 * Notifies a user when a moderator approves or denies their message that AutoMod is holding for review (`channel.chat.user_message_update`, v1).
 *
 * Authorization:
 * 🤖: `user:read:chat` + `user:bot` (for `user_id`), and `channel:bot` (for `broadcaster_user_id`, unless `user_id` is broadcaster or moderator)
 * 👤: `user:read:chat` (matching `user_id`)
 */
export type ChannelChatUserMessageUpdateEvent = {
  /** The ID of the broadcaster specified in the request. */
  broadcaster_user_id: string;
  /** The login of the broadcaster specified in the request. */
  broadcaster_user_login: string;
  /** The user name of the broadcaster specified in the request. */
  broadcaster_user_name: string;
  /** The User ID of the message sender. */
  user_id: string;
  /** The message sender's login. */
  user_login: string;
  /** The message sender's user name. */
  user_name: string;
  /** The message's status. */
  status: "approved" | "denied" | "invalid";
  /** The ID of the message that was flagged by automod. */
  message_id: string;
  /** The body of the message. */
  message: {
    /** The contents of the message caught by automod. */
    text: string;
    /** Ordered list of chat message fragments. Mentions and links are sent as `text` fragments. */
    fragments: {
      /** The type of message fragment. */
      type: "text" | "cheermote" | "emote" | "gif";
      /** Message text in a fragment. */
      text: string;
      /** Metadata pertaining to the emote. */
      emote: {
        /** An ID that uniquely identifies this emote. */
        id: string;
        /** An ID that identifies the emote set that the emote belongs to. */
        emote_set_id: string;
      } | null;
      /** Metadata pertaining to the cheermote. */
      cheermote: {
        /** The name portion of the Cheermote string that you use in chat to cheer Bits, converted to lowercase. */
        prefix: string;
        /** The amount of Bits cheered. */
        bits: number;
        /** The minimum number of Bits for the Cheermote tier that the cheer reached. */
        tier: number;
      } | null;
    }[];
  };
};

/**
 * Sends a notification when the channel in the subscription condition becomes active in an active shared chat session (`channel.shared_chat.begin`, v1).
 *
 * Authorization:
 * 🤖: no scopes
 * 👤: no scopes
 */
export type ChannelSharedChatBeginEvent = {
  /** The unique identifier for the shared chat session. */
  session_id: string;
  /** The User ID of the channel in the subscription condition which is now active in the shared chat session. */
  broadcaster_user_id: string;
  /** The display name of the channel in the subscription condition which is now active in the shared chat session. */
  broadcaster_user_name: string;
  /** The user login of the channel in the subscription condition which is now active in the shared chat session. */
  broadcaster_user_login: string;
  /** The User ID of the host channel. */
  host_broadcaster_user_id: string;
  /** The display name of the host channel. */
  host_broadcaster_user_name: string;
  /** The user login of the host channel. */
  host_broadcaster_user_login: string;
  /** The list of channels that are active in the session, including the host and the channel in the condition. */
  participants: {
    /** The User ID of the participant channel. */
    broadcaster_user_id: string;
    /** The display name of the participant channel. */
    broadcaster_user_name: string;
    /** The user login of the participant channel. */
    broadcaster_user_login: string;
  }[];
};

/**
 * Sends a notification when the channel stops being active in an active shared chat session (`channel.shared_chat.end`, v1).
 *
 * Authorization:
 * 🤖: no scopes
 * 👤: no scopes
 */
export type ChannelSharedChatEndEvent = {
  /** The unique identifier for the shared chat session. */
  session_id: string;
  /** The User ID of the channel in the subscription condition which is no longer active in the shared chat session. */
  broadcaster_user_id: string;
  /** The display name of the channel in the subscription condition which is no longer active in the shared chat session. */
  broadcaster_user_name: string;
  /** The user login of the channel in the subscription condition which is no longer active in the shared chat session. */
  broadcaster_user_login: string;
  /** The User ID of the host channel. */
  host_broadcaster_user_id: string;
  /** The display name of the host channel. */
  host_broadcaster_user_name: string;
  /** The user login of the host channel. */
  host_broadcaster_user_login: string;
};

/**
 * Sends a notification when another channel joins or leaves the active shared chat session (`channel.shared_chat.update`, v1).
 *
 * Authorization:
 * 🤖: no scopes
 * 👤: no scopes
 */
export type ChannelSharedChatUpdateEvent = {
  /** The unique identifier for the shared chat session. */
  session_id: string;
  /** The User ID of the channel in the subscription condition. */
  broadcaster_user_id: string;
  /** The display name of the channel in the subscription condition. */
  broadcaster_user_name: string;
  /** The user login of the channel in the subscription condition. */
  broadcaster_user_login: string;
  /** The User ID of the host channel. */
  host_broadcaster_user_id: string;
  /** The display name of the host channel. */
  host_broadcaster_user_name: string;
  /** The user login of the host channel. */
  host_broadcaster_user_login: string;
  /** The list of channels that are active in the session after the change. */
  participants: {
    /** The User ID of the participant channel. */
    broadcaster_user_id: string;
    /** The display name of the participant channel. */
    broadcaster_user_name: string;
    /** The user login of the participant channel. */
    broadcaster_user_login: string;
  }[];
};

// ============================================================================
// Conduit
// ============================================================================

/**
 * Sends a notification when a conduit shard that was `enabled` changes to any other status (`conduit.shard.disabled`, v1).
 *
 * Note: Not supported with the WebSocket transport.
 *
 * Authorization:
 * 🤖: no user scopes (App access token matching `client_id`; Webhooks & Conduits only)
 */
export type ConduitShardDisabledEvent = {
  /** The ID of the conduit. */
  conduit_id: string;
  /** The ID of the disabled shard. */
  shard_id: string;
  /** The shard's new status. */
  status:
    | "webhook_callback_verification_pending"
    | "webhook_callback_verification_failed"
    | "notification_failures_exceeded"
    | "websocket_disconnected"
    | "websocket_failed_ping_pong"
    | "websocket_received_inbound_traffic"
    | "websocket_internal_error"
    | "websocket_network_timeout"
    | "websocket_network_error"
    | "websocket_failed_to_reconnect";
  /** The shard's transport. */
  transport: {
    /** `websocket` or `webhook`. */
    method: "websocket" | "webhook";
    /** Webhook callback URL. `null` if `method` is set to `websocket`. */
    callback: string | null;
    /** WebSocket session ID. `null` if `method` is set to `webhook`. */
    session_id: string | null;
    /** Time that the WebSocket session connected. `null` if `method` is set to `webhook`. */
    connected_at: string | null;
    /** Time that the WebSocket session disconnected. `null` if `method` is set to `webhook`. */
    disconnected_at: string | null;
  };
};

// ============================================================================
// Drop
// ============================================================================

/**
 * Sends a notification when an entitlement for a Drop is granted to a user (`drop.entitlement.grant`, v1).
 *
 * Note: This subscription type batches notifications under `payload.events` (rather than `payload.event`) and is only supported by Webhooks and Conduits.
 *
 * Authorization:
 * 🤖: no user scopes (App access token owned by a user in the organization; Webhooks & Conduits only)
 */
export type DropEntitlementGrantEvent = {
  /** Individual event ID, as assigned by EventSub. Use this for de-duplicating messages. */
  id: string;
  /** The granted entitlement. */
  data: {
    /** The ID of the organization that owns the game that has Drops enabled. */
    organization_id: string;
    /** Twitch category ID of the game that was being played when this benefit was entitled. */
    category_id: string;
    /** The category name. */
    category_name: string;
    /** The campaign this entitlement is associated with. */
    campaign_id: string;
    /** Twitch user ID of the user who was granted the entitlement. */
    user_id: string;
    /** The user display name of the user who was granted the entitlement. */
    user_name: string;
    /** The user login of the user who was granted the entitlement. */
    user_login: string;
    /** Unique identifier of the entitlement. Use this to de-duplicate entitlements. */
    entitlement_id: string;
    /** Identifier of the Benefit. */
    benefit_id: string;
    /** UTC timestamp in ISO format when this entitlement was granted on Twitch. */
    created_at: string;
  };
}[];

// ============================================================================
// Extension
// ============================================================================

/**
 * Sends a notification when a new Bits transaction is created for a Twitch Extension (`extension.bits_transaction.create`, v1).
 *
 * Note: Cannot be created with the WebSocket transport directly (use Webhooks or Conduits).
 *
 * Authorization:
 * 🤖: no user scopes (App access token matching `extension_client_id`; Webhooks & Conduits only)
 */
export type ExtensionBitsTransactionCreateEvent = {
  /** Client ID of the extension. */
  extension_client_id: string;
  /** Transaction ID. */
  id: string;
  /** The transaction's broadcaster ID. */
  broadcaster_user_id: string;
  /** The transaction's broadcaster login. */
  broadcaster_user_login: string;
  /** The transaction's broadcaster display name. */
  broadcaster_user_name: string;
  /** The transaction's user ID. */
  user_id: string;
  /** The transaction's user login. */
  user_login: string;
  /** The transaction's user display name. */
  user_name: string;
  /** Additional extension product information. */
  product: {
    /** Product name. */
    name: string;
    /** Bits involved in the transaction (`0` if `in_development` is `true`). */
    bits: number;
    /** Unique identifier for the product acquired. */
    sku: string;
    /** Indicates whether this was a test transaction in which no Bits were used. */
    in_development: boolean;
  };
};

// ============================================================================
// Goal
// ============================================================================

/**
 * Notifies the subscriber when a creator goal begins on the specified broadcaster's channel (`channel.goal.begin`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:goals`
 * 👤: `channel:read:goals`
 */
export type ChannelGoalBeginEvent = {
  /** An ID that identifies the goal. */
  id: string;
  /** An ID that uniquely identifies the broadcaster. */
  broadcaster_user_id: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** The broadcaster's user handle. */
  broadcaster_user_login: string;
  /** The type of goal. */
  type:
    | "follow"
    | "subscription"
    | "subscription_count"
    | "new_subscription"
    | "new_subscription_count"
    | "new_bit"
    | "new_cheerer";
  /** A description of the goal. Is an empty string if not specified (or for `new_bit` / `new_cheerer` goals). */
  description: string;
  /** The goal's starting value. */
  current_amount: number;
  /** The goal's target value. */
  target_amount: number;
  /** The UTC timestamp in RFC3339 format, which indicates when the goal began. */
  started_at: string;
};

/**
 * Notifies the subscriber when the specified broadcaster, or one of their editors, ends a goal (`channel.goal.end`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:goals`
 * 👤: `channel:read:goals`
 */
export type ChannelGoalEndEvent = {
  /** An ID that identifies the goal. */
  id: string;
  /** An ID that uniquely identifies the broadcaster. */
  broadcaster_user_id: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** The broadcaster's user handle. */
  broadcaster_user_login: string;
  /** The type of goal. */
  type:
    | "follow"
    | "subscription"
    | "subscription_count"
    | "new_subscription"
    | "new_subscription_count"
    | "new_bit"
    | "new_cheerer";
  /** A description of the goal. Is an empty string if not specified. */
  description: string;
  /** Indicates whether the broadcaster achieved their goal (`current_amount >= target_amount` when the goal ended). */
  is_achieved: boolean;
  /** The goal's current value. */
  current_amount: number;
  /** The goal's target value. */
  target_amount: number;
  /** The UTC timestamp in RFC3339 format, which indicates when the broadcaster created the goal. */
  started_at: string;
  /** The UTC timestamp in RFC3339 format, which indicates when the broadcaster ended the goal. */
  ended_at: string;
};

/**
 * Notifies the subscriber when the specified broadcaster's goal is updated (`channel.goal.progress`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:goals`
 * 👤: `channel:read:goals`
 */
export type ChannelGoalProgressEvent = {
  /** An ID that identifies the goal. */
  id: string;
  /** An ID that uniquely identifies the broadcaster. */
  broadcaster_user_id: string;
  /** The broadcaster's display name. */
  broadcaster_user_name: string;
  /** The broadcaster's user handle. */
  broadcaster_user_login: string;
  /** The type of goal. */
  type:
    | "follow"
    | "subscription"
    | "subscription_count"
    | "new_subscription"
    | "new_subscription_count"
    | "new_bit"
    | "new_cheerer";
  /** A description of the goal. Is an empty string if not specified. */
  description: string;
  /** The goal's current value. */
  current_amount: number;
  /** The goal's target value. */
  target_amount: number;
  /** The UTC timestamp in RFC3339 format, which indicates when the broadcaster created the goal. */
  started_at: string;
};

// ============================================================================
// Guest Star (Beta)
// ============================================================================

/**
 * [Beta] Sends a notification when a guest or a slot is updated in an active Guest Star session (`channel.guest_star_guest.update`, `beta`).
 *
 * Authorization:
 * 🤖: `channel:read:guest_star` | `channel:manage:guest_star` | `moderator:read:guest_star` | `moderator:manage:guest_star` (for `moderator_user_id`)
 * 👤: `channel:read:guest_star` | `channel:manage:guest_star` | `moderator:read:guest_star` | `moderator:manage:guest_star` (matching `moderator_user_id`)
 */
export type ChannelGuestStarGuestUpdateEvent = {
  /** The ID of the broadcaster whose channel the notification is for. */
  broadcaster_user_id: string;
  /** The display name of the broadcaster whose channel the notification is for. */
  broadcaster_user_name: string;
  /** The login of the broadcaster whose channel the notification is for. */
  broadcaster_user_login: string;
  /** ID representing the unique session that was started. */
  session_id: string;
  /** The user ID of the user who made the change, or `null` if the guest made the change themselves. */
  moderator_user_id: string | null;
  /** The display name of the user who made the change, or `null` if the guest made the change themselves. */
  moderator_user_name: string | null;
  /** The login of the user who made the change, or `null` if the guest made the change themselves. */
  moderator_user_login: string | null;
  /** The user ID of the guest who transitioned states in the session. `null` if the slot is now empty. */
  guest_user_id: string | null;
  /** The guest display name. `null` if the slot is now empty. */
  guest_user_name: string | null;
  /** The guest login. `null` if the slot is now empty. */
  guest_user_login: string | null;
  /** The ID of the slot (`"0"` for broadcaster, `"1"+` for guests, `"SCREENSHARE"` for screen share). `null` if the guest doesn't have a slot. */
  slot_id: string | null;
  /** The current state of the user after the update has taken place. `null` if the slot is now empty. */
  state: "invited" | "accepted" | "backstage" | "live" | "removed" | null;
  /** User ID of the host channel. */
  host_user_id: string;
  /** The host display name. */
  host_user_name: string;
  /** The host login. */
  host_user_login: string;
  /** Flag that signals whether the host is allowing the slot's video to be seen by participants. `null` if the guest is not slotted. */
  host_video_enabled: boolean | null;
  /** Flag that signals whether the host is allowing the slot's audio to be heard by participants. `null` if the guest is not slotted. */
  host_audio_enabled: boolean | null;
  /** Value from 0 to 200 representing the slot's audio level (default `100`). `null` if the guest is not slotted. */
  host_volume: number | null;
};

/**
 * [Beta] Sends a notification when a new Guest Star session begins on the broadcaster's channel (`channel.guest_star_session.begin`, `beta`).
 *
 * Authorization:
 * 🤖: `channel:read:guest_star` | `channel:manage:guest_star` | `moderator:read:guest_star` | `moderator:manage:guest_star` (for `moderator_user_id`)
 * 👤: `channel:read:guest_star` | `channel:manage:guest_star` | `moderator:read:guest_star` | `moderator:manage:guest_star` (matching `moderator_user_id`)
 */
export type ChannelGuestStarSessionBeginEvent = {
  /** The broadcaster user ID. */
  broadcaster_user_id: string;
  /** The broadcaster display name. */
  broadcaster_user_name: string;
  /** The broadcaster login. */
  broadcaster_user_login: string;
  /** ID representing the session that was started. */
  session_id: string;
  /** RFC3339 timestamp indicating the time the session began. */
  started_at: string;
};

/**
 * [Beta] Sends a notification when a running Guest Star session is ended by the host, or automatically by the system (`channel.guest_star_session.end`, `beta`).
 *
 * Authorization:
 * 🤖: `channel:read:guest_star` | `channel:manage:guest_star` | `moderator:read:guest_star` | `moderator:manage:guest_star` (for `moderator_user_id`)
 * 👤: `channel:read:guest_star` | `channel:manage:guest_star` | `moderator:read:guest_star` | `moderator:manage:guest_star` (matching `moderator_user_id`)
 */
export type ChannelGuestStarSessionEndEvent = {
  /** The ID of the broadcaster whose channel the notification is for. */
  broadcaster_user_id: string;
  /** The display name of the broadcaster whose channel the notification is for. */
  broadcaster_user_name: string;
  /** The login of the broadcaster whose channel the notification is for. */
  broadcaster_user_login: string;
  /** The ID of the session that ended. */
  session_id: string;
  /** RFC3339 timestamp indicating the time the session began. */
  started_at: string;
  /** RFC3339 timestamp indicating the time the session ended. */
  ended_at: string;
  /** User ID of the host channel. */
  host_user_id: string;
  /** The host display name. */
  host_user_name: string;
  /** The host login. */
  host_user_login: string;
};

/**
 * [Beta] Sends a notification each time the broadcaster saves their Guest Star preferences (`channel.guest_star_settings.update`, `beta`).
 *
 * Authorization:
 * 🤖: `channel:read:guest_star` | `channel:manage:guest_star` | `moderator:read:guest_star` | `moderator:manage:guest_star` (for `moderator_user_id`)
 * 👤: `channel:read:guest_star` | `channel:manage:guest_star` | `moderator:read:guest_star` | `moderator:manage:guest_star` (matching `moderator_user_id`)
 */
export type ChannelGuestStarSettingsUpdateEvent = {
  /** User ID of the host channel. */
  broadcaster_user_id: string;
  /** The broadcaster display name. */
  broadcaster_user_name: string;
  /** The broadcaster login. */
  broadcaster_user_login: string;
  /** Flag determining if Guest Star moderators can make a guest live once the guest is assigned to a slot. */
  is_moderator_send_live_enabled: boolean;
  /** Number of slots the Guest Star call interface will allow the host to add to a call. */
  slot_count: number;
  /** Flag determining if browser sources subscribed to sessions on this channel should output audio. */
  is_browser_source_audio_enabled: boolean;
  /** Determines how the guests within a session should be laid out within a group browser source. */
  group_layout: "tiled" | "screenshare" | "horizontal_top" | "horizontal_bottom" | "vertical_left" | "vertical_right";
};

// ============================================================================
// Hype Train
// ============================================================================

/**
 * Sends a notification when a Hype Train begins on the specified channel (`channel.hype_train.begin`, v2).
 *
 * Authorization:
 * 🤖: `channel:read:hype_train`
 * 👤: `channel:read:hype_train`
 */
export type ChannelHypeTrainBeginEvent = {
  /** The Hype Train ID. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** Total points contributed to the Hype Train. */
  total: number;
  /** The number of points contributed to the Hype Train at the current level. */
  progress: number;
  /** The number of points required to reach the next level. */
  goal: number;
  /** For each contribution type used, the contributor with the most points that started the Hype Train. */
  top_contributions: {
    /** The ID of the user that made the contribution. */
    user_id: string;
    /** The user's login name. */
    user_login: string;
    /** The user's display name. */
    user_name: string;
    /** The contribution method used. */
    type: "bits" | "subscription" | "other";
    /** The total points the user contributed with this contribution type. */
    total: number;
  }[];
  /** The current level of the Hype Train. */
  level: number;
  /** The level of the highest-scoring earlier Hype Train (`1` if none). */
  all_time_high_level: number;
  /** The total points of the highest-scoring earlier Hype Train (`0` if none). */
  all_time_high_total: number;
  /** Non-null for a shared Hype Train. Lists broadcasters whose channels have contributed to the shared Hype Train. */
  shared_train_participants:
    | {
        /** The ID of the broadcaster participating in the shared Hype Train. */
        broadcaster_user_id: string;
        /** The login of the broadcaster participating in the shared Hype Train. */
        broadcaster_user_login: string;
        /** The display name of the broadcaster participating in the shared Hype Train. */
        broadcaster_user_name: string;
      }[]
    | null;
  /** The time when the Hype Train started. */
  started_at: string;
  /** The time when the Hype Train expires. */
  expires_at: string;
  /** The type of the Hype Train. */
  type: "treasure" | "golden_kappa" | "mythic" | "regular";
  /** Indicates if the Hype Train is shared. */
  is_shared_train: boolean;
};

/**
 * Sends a notification when a Hype Train ends on the specified channel (`channel.hype_train.end`, v2).
 *
 * Authorization:
 * 🤖: `channel:read:hype_train`
 * 👤: `channel:read:hype_train`
 */
export type ChannelHypeTrainEndEvent = {
  /** The Hype Train ID. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** Total points contributed to the Hype Train. */
  total: number;
  /** The top contributor for each contribution type (`bits` / `subscription`), excluding anonymous contributors. */
  top_contributions: {
    /** The ID of the user that made the contribution. */
    user_id: string;
    /** The user's login name. */
    user_login: string;
    /** The user's display name. */
    user_name: string;
    /** The contribution method used. */
    type: "bits" | "subscription";
    /** The total points the user contributed with this contribution type. */
    total: number;
  }[];
  /** The current level of the Hype Train. */
  level: number;
  /** Non-null for a shared Hype Train. Lists broadcasters whose channels have contributed to the shared Hype Train. */
  shared_train_participants:
    | {
        /** The ID of the broadcaster participating in the shared Hype Train. */
        broadcaster_user_id: string;
        /** The login of the broadcaster participating in the shared Hype Train. */
        broadcaster_user_login: string;
        /** The display name of the broadcaster participating in the shared Hype Train. */
        broadcaster_user_name: string;
      }[]
    | null;
  /** The time when the Hype Train started. */
  started_at: string;
  /** The time when the Hype Train cooldown ends so that the next Hype Train can start. */
  cooldown_ends_at: string;
  /** The time when the Hype Train ended. */
  ended_at: string;
  /** The type of the Hype Train. */
  type: "treasure" | "golden_kappa" | "mythic" | "regular";
  /** Indicates if the Hype Train is shared. */
  is_shared_train: boolean;
};

/**
 * Sends a notification when a Hype Train makes progress on the specified channel (`channel.hype_train.progress`, v2).
 *
 * Authorization:
 * 🤖: `channel:read:hype_train`
 * 👤: `channel:read:hype_train`
 */
export type ChannelHypeTrainProgressEvent = {
  /** The Hype Train ID. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** Total points contributed to the Hype Train. */
  total: number;
  /** The number of points contributed to the Hype Train at the current level. */
  progress: number;
  /** The number of points required to reach the next level. */
  goal: number;
  /** The top contributor for each contribution type (`bits` / `subscription`), excluding anonymous contributors. */
  top_contributions: {
    /** The ID of the user that made the contribution. */
    user_id: string;
    /** The user's login name. */
    user_login: string;
    /** The user's display name. */
    user_name: string;
    /** The contribution method used. */
    type: "bits" | "subscription";
    /** The total points the user contributed with this contribution type. */
    total: number;
  }[];
  /** The current level of the Hype Train. */
  level: number;
  /** Non-null for a shared Hype Train. Lists broadcasters whose channels have contributed to the shared Hype Train. */
  shared_train_participants:
    | {
        /** The ID of the broadcaster participating in the shared Hype Train. */
        broadcaster_user_id: string;
        /** The login of the broadcaster participating in the shared Hype Train. */
        broadcaster_user_login: string;
        /** The display name of the broadcaster participating in the shared Hype Train. */
        broadcaster_user_name: string;
      }[]
    | null;
  /** The time when the Hype Train started. */
  started_at: string;
  /** The time when the Hype Train expires. */
  expires_at: string;
  /** The type of the Hype Train. */
  type: "treasure" | "golden_kappa" | "mythic" | "regular";
  /** Indicates if the Hype Train is shared. */
  is_shared_train: boolean;
};

// ============================================================================
// Poll
// ============================================================================

/**
 * Sends a notification when a poll begins on the specified channel (`channel.poll.begin`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:polls` | `channel:manage:polls`
 * 👤: `channel:read:polls` | `channel:manage:polls`
 */
export type ChannelPollBeginEvent = {
  /** ID of the poll. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** Question displayed for the poll. */
  title: string;
  /** An array of choices for the poll. */
  choices: {
    /** ID for the choice. */
    id: string;
    /** Text displayed for the choice. */
    title: string;
  }[];
  /** Bits voting settings (Not supported / deprecated). */
  bits_voting: {
    /** Indicates if Bits can be used for voting. */
    is_enabled: boolean;
    /** Number of Bits required to vote once with Bits. */
    amount_per_vote: number;
  };
  /** The Channel Points voting settings for the poll. */
  channel_points_voting: {
    /** Indicates if Channel Points can be used for voting. */
    is_enabled: boolean;
    /** Number of Channel Points required to vote once with Channel Points. */
    amount_per_vote: number;
  };
  /** The time the poll started. */
  started_at: string;
  /** The time the poll will end. */
  ends_at: string;
};

/**
 * Sends a notification when a poll ends on the specified channel (`channel.poll.end`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:polls` | `channel:manage:polls`
 * 👤: `channel:read:polls` | `channel:manage:polls`
 */
export type ChannelPollEndEvent = {
  /** ID of the poll. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** Question displayed for the poll. */
  title: string;
  /** An array of choices for the poll, including vote counts. */
  choices: {
    /** ID for the choice. */
    id: string;
    /** Text displayed for the choice. */
    title: string;
    /** Number of votes received via Bits (Not supported). */
    bits_votes: number;
    /** Number of votes received via Channel Points. */
    channel_points_votes: number;
    /** Total number of votes received for the choice across all methods of voting. */
    votes: number;
  }[];
  /** Bits voting settings (Not supported). */
  bits_voting: {
    /** Indicates if Bits can be used for voting. */
    is_enabled: boolean;
    /** Number of Bits required to vote once with Bits. */
    amount_per_vote: number;
  };
  /** The Channel Points voting settings for the poll. */
  channel_points_voting: {
    /** Indicates if Channel Points can be used for voting. */
    is_enabled: boolean;
    /** Number of Channel Points required to vote once with Channel Points. */
    amount_per_vote: number;
  };
  /** The status of the poll. */
  status: "completed" | "archived" | "terminated";
  /** The time the poll started. */
  started_at: string;
  /** The time the poll ended. */
  ended_at: string;
};

/**
 * Sends a notification when a user responds to a poll on the specified channel (`channel.poll.progress`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:polls` | `channel:manage:polls`
 * 👤: `channel:read:polls` | `channel:manage:polls`
 */
export type ChannelPollProgressEvent = {
  /** ID of the poll. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** Question displayed for the poll. */
  title: string;
  /** An array of choices for the poll, including current vote counts. */
  choices: {
    /** ID for the choice. */
    id: string;
    /** Text displayed for the choice. */
    title: string;
    /** Number of votes received via Bits (Not supported). */
    bits_votes: number;
    /** Number of votes received via Channel Points. */
    channel_points_votes: number;
    /** Total number of votes received for the choice across all methods of voting. */
    votes: number;
  }[];
  /** Bits voting settings (Not supported). */
  bits_voting: {
    /** Indicates if Bits can be used for voting. */
    is_enabled: boolean;
    /** Number of Bits required to vote once with Bits. */
    amount_per_vote: number;
  };
  /** The Channel Points voting settings for the poll. */
  channel_points_voting: {
    /** Indicates if Channel Points can be used for voting. */
    is_enabled: boolean;
    /** Number of Channel Points required to vote once with Channel Points. */
    amount_per_vote: number;
  };
  /** The time the poll started. */
  started_at: string;
  /** The time the poll will end. */
  ends_at: string;
};

// ============================================================================
// Prediction
// ============================================================================

/**
 * Sends a notification when a Prediction begins on the specified channel (`channel.prediction.begin`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:predictions` | `channel:manage:predictions`
 * 👤: `channel:read:predictions` | `channel:manage:predictions`
 */
export type ChannelPredictionBeginEvent = {
  /** Channel Points Prediction ID. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** Title for the Channel Points Prediction. */
  title: string;
  /** An array of outcomes for the Channel Points Prediction. */
  outcomes: {
    /** The outcome ID. */
    id: string;
    /** The outcome title. */
    title: string;
    /** The color for the outcome (`blue` or `pink`). */
    color: "blue" | "pink";
  }[];
  /** The time the Channel Points Prediction started. */
  started_at: string;
  /** The time the Channel Points Prediction will automatically lock. */
  locks_at: string;
};

/**
 * Sends a notification when a Prediction ends on the specified channel (`channel.prediction.end`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:predictions` | `channel:manage:predictions`
 * 👤: `channel:read:predictions` | `channel:manage:predictions`
 */
export type ChannelPredictionEndEvent = {
  /** Channel Points Prediction ID. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** Title for the Channel Points Prediction. */
  title: string;
  /** ID of the winning outcome. */
  winning_outcome_id: string;
  /** An array of outcomes for the Channel Points Prediction. */
  outcomes: {
    /** The outcome ID. */
    id: string;
    /** The outcome title. */
    title: string;
    /** The color for the outcome (`blue` or `pink`). */
    color: "blue" | "pink";
    /** The number of users who predicted this outcome. */
    users: number;
    /** The total number of Channel Points allocated to this outcome. */
    channel_points: number;
    /** An array of users who predicted the most Channel Points on this outcome (up to 10). */
    top_predictors: {
      /** The ID of the user. */
      user_id: string;
      /** The login of the user. */
      user_login: string;
      /** The display name of the user. */
      user_name: string;
      /** The number of Channel Points won. */
      channel_points_won: number;
      /** The number of Channel Points used to participate in the Prediction. */
      channel_points_used: number;
    }[];
  }[];
  /** The status of the Channel Points Prediction. */
  status: "resolved" | "canceled";
  /** The time the Channel Points Prediction started. */
  started_at: string;
  /** The time the Channel Points Prediction ended. */
  ended_at: string;
};

/**
 * Sends a notification when a Prediction is locked on the specified channel (`channel.prediction.lock`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:predictions` | `channel:manage:predictions`
 * 👤: `channel:read:predictions` | `channel:manage:predictions`
 */
export type ChannelPredictionLockEvent = {
  /** Channel Points Prediction ID. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** Title for the Channel Points Prediction. */
  title: string;
  /** An array of outcomes for the Channel Points Prediction. */
  outcomes: {
    /** The outcome ID. */
    id: string;
    /** The outcome title. */
    title: string;
    /** The color for the outcome (`blue` or `pink`). */
    color: "blue" | "pink";
    /** The number of users who predicted this outcome. */
    users: number;
    /** The total number of Channel Points allocated to this outcome. */
    channel_points: number;
    /** An array of users who predicted the most Channel Points on this outcome (up to 10). */
    top_predictors: {
      /** The ID of the user. */
      user_id: string;
      /** The login of the user. */
      user_login: string;
      /** The display name of the user. */
      user_name: string;
      /** The number of Channel Points won (`null` until resolved). */
      channel_points_won: number | null;
      /** The number of Channel Points used to participate in the Prediction. */
      channel_points_used: number;
    }[];
  }[];
  /** The time the Channel Points Prediction started. */
  started_at: string;
  /** The time the Channel Points Prediction was locked. */
  locked_at: string;
};

/**
 * Sends a notification when a user participates in a Prediction on the specified channel (`channel.prediction.progress`, v1).
 *
 * Authorization:
 * 🤖: `channel:read:predictions` | `channel:manage:predictions`
 * 👤: `channel:read:predictions` | `channel:manage:predictions`
 */
export type ChannelPredictionProgressEvent = {
  /** Channel Points Prediction ID. */
  id: string;
  /** The requested broadcaster ID. */
  broadcaster_user_id: string;
  /** The requested broadcaster login. */
  broadcaster_user_login: string;
  /** The requested broadcaster display name. */
  broadcaster_user_name: string;
  /** Title for the Channel Points Prediction. */
  title: string;
  /** An array of outcomes for the Channel Points Prediction. */
  outcomes: {
    /** The outcome ID. */
    id: string;
    /** The outcome title. */
    title: string;
    /** The color for the outcome (`blue` or `pink`). */
    color: "blue" | "pink";
    /** The number of users who predicted this outcome. */
    users: number;
    /** The total number of Channel Points allocated to this outcome. */
    channel_points: number;
    /** An array of users who predicted the most Channel Points on this outcome (up to 10). */
    top_predictors: {
      /** The ID of the user. */
      user_id: string;
      /** The login of the user. */
      user_login: string;
      /** The display name of the user. */
      user_name: string;
      /** The number of Channel Points won (`null` until resolved). */
      channel_points_won: number | null;
      /** The number of Channel Points used to participate in the Prediction. */
      channel_points_used: number;
    }[];
  }[];
  /** The time the Channel Points Prediction started. */
  started_at: string;
  /** The time the Channel Points Prediction will automatically lock. */
  locks_at: string;
};

// ============================================================================
// Stream
// ============================================================================

/**
 * The specified broadcaster stops a stream (`stream.offline`, v1).
 *
 * Authorization:
 * 🤖: no scopes
 * 👤: no scopes
 */
export type StreamOfflineEvent = {
  /** The ID of the stream. */
  id: string;
  /** The broadcaster's user ID. */
  broadcaster_user_id: string;
  /** The broadcaster's user login. */
  broadcaster_user_login: string;
  /** The broadcaster's user display name. */
  broadcaster_user_name: string;
};

/**
 * The specified broadcaster starts a stream (`stream.online`, v1).
 *
 * Authorization:
 * 🤖: no scopes
 * 👤: no scopes
 */
export type StreamOnlineEvent = {
  /** The ID of the stream. */
  id: string;
  /** The broadcaster's user ID. */
  broadcaster_user_id: string;
  /** The broadcaster's user login. */
  broadcaster_user_login: string;
  /** The broadcaster's user display name. */
  broadcaster_user_name: string;
  /** The stream type. */
  type: "live" | "playlist" | "watch_party" | "premiere" | "rerun";
  /** The timestamp at which the stream went online at. */
  started_at: string;
};

// ============================================================================
// User
// ============================================================================

/**
 * A user's authorization has been granted to your client id (`user.authorization.grant`, v1).
 *
 * Note: Not supported with the WebSocket transport.
 *
 * Authorization:
 * 🤖: no user scopes (App access token matching `client_id`; Webhooks & Conduits only)
 */
export type UserAuthorizationGrantEvent = {
  /** The client ID of the application that was granted user access. */
  client_id: string;
  /** The user ID for the user who has granted authorization for your client ID. */
  user_id: string;
  /** The user login for the user who has granted authorization for your client ID. */
  user_login: string;
  /** The user display name for the user who has granted authorization for your client ID. */
  user_name: string;
};

/**
 * A user's authorization has been revoked for your client id (`user.authorization.revoke`, v1).
 *
 * Note: Not supported with the WebSocket transport.
 *
 * Authorization:
 * 🤖: no user scopes (App access token matching `client_id`; Webhooks & Conduits only)
 */
export type UserAuthorizationRevokeEvent = {
  /** The client ID of the application with revoked user access. */
  client_id: string;
  /** The user ID for the user who has revoked authorization for your client ID. */
  user_id: string;
  /** The user login for the user who has revoked authorization for your client ID (`null` if user no longer exists). */
  user_login: string | null;
  /** The user display name for the user who has revoked authorization for your client ID (`null` if user no longer exists). */
  user_name: string | null;
};

/**
 * A user has updated their account (`user.update`, v1).
 *
 * Authorization:
 * 🤖: no scopes (`user:read:email` optional to include the `email` field)
 * 👤: no scopes (`user:read:email` optional to include the `email` field)
 */
export type UserUpdateEvent = {
  /** The user's user ID. */
  user_id: string;
  /** The user's user login. */
  user_login: string;
  /** The user's user display name. */
  user_name: string;
  /** The user's email address. Included only if you have the `user:read:email` scope for the user. */
  email?: string;
  /** Whether Twitch has verified the user's email address (`true` if verified). Included only if you have `user:read:email`. */
  email_verified?: boolean;
  /** The user's description. */
  description: string;
};

/**
 * Sends a notification when a user receives a whisper (`user.whisper.message`, v1).
 *
 * Authorization:
 * 🤖: `user:read:whispers` | `user:manage:whispers`
 * 👤: `user:read:whispers` | `user:manage:whispers`
 */
export type WhisperMessageEvent = {
  /** The ID of the user sending the message. */
  from_user_id: string;
  /** The login of the user sending the message. */
  from_user_login: string;
  /** The name of the user sending the message. */
  from_user_name: string;
  /** The ID of the user receiving the message. */
  to_user_id: string;
  /** The login of the user receiving the message. */
  to_user_login: string;
  /** The name of the user receiving the message. */
  to_user_name: string;
  /** The whisper ID. */
  whisper_id: string;
  /** Object containing whisper information. */
  whisper: {
    /** The body of the whisper message. */
    text: string;
  };
};

// ============================================================================
// WebSocket Protocol Messages
// ============================================================================

/**
 * WebSocket welcome message sent by EventSub immediately after connecting (`session_welcome`).
 */
export type WelcomeMessage = {
  /** Metadata identifying the WebSocket message. */
  metadata: {
    /** An ID that uniquely identifies the message. */
    message_id: string;
    /** The type of message (`session_welcome`). */
    message_type: "session_welcome";
    /** The UTC date and time that the message was sent. */
    message_timestamp: string;
  };
  /** Message payload containing the WebSocket session details. */
  payload: {
    /** Session details. */
    session: {
      /** An ID that uniquely identifies this WebSocket connection. Use this ID to set `session_id` when subscribing to events. */
      id: string;
      /** The connection's status (`connected`). */
      status: string;
      /** The UTC date and time that the connection was created. */
      connected_at: string;
      /** The maximum number of seconds that you should expect silence before receiving a keepalive message. */
      keepalive_timeout_seconds: number;
      /** The URL to reconnect to if you get a `session_reconnect` message (`null` in welcome message). */
      reconnect_url: string | null;
      /** Recovery URL if provided (`null` by default). */
      recovery_url: string | null;
    };
  };
};

/**
 * WebSocket keepalive message sent when no notifications occur within `keepalive_timeout_seconds` (`session_keepalive`).
 */
export type KeepAliveMessage = {
  /** Metadata identifying the WebSocket message. */
  metadata: {
    /** An ID that uniquely identifies the message. */
    message_id: string;
    /** The type of message (`session_keepalive`). */
    message_type: "session_keepalive";
    /** The UTC date and time that the message was sent. */
    message_timestamp: string;
  };
  /** Empty payload object. */
  payload: Record<string | number | symbol, never>;
};

/**
 * WebSocket reconnect message indicating that the server is about to close the connection and the client must reconnect to `reconnect_url` (`session_reconnect`).
 */
export type ReconnectMessage = {
  /** Metadata identifying the WebSocket message. */
  metadata: {
    /** An ID that uniquely identifies the message. */
    message_id: string;
    /** The type of message (`session_reconnect`). */
    message_type: "session_reconnect";
    /** The UTC date and time that the message was sent. */
    message_timestamp: string;
  };
  /** Message payload containing the session and reconnect URL. */
  payload: {
    /** Session details. */
    session: {
      /** An ID that uniquely identifies this WebSocket connection. */
      id: string;
      /** The connection's status (`reconnecting`). */
      status: string;
      /** Keepalive timeout in seconds (`null` in reconnect message). */
      keepalive_timeout_seconds: number | null;
      /** The URL to use to reconnect within 30 seconds while preserving subscriptions. */
      reconnect_url: string;
      /** The UTC date and time that the connection was created. */
      connected_at: string;
    };
  };
};

/**
 * WebSocket notification message sent when a subscribed EventSub event occurs (`notification`).
 */
export type NotificationMessage<T extends keyof EventSubEventMap = keyof EventSubEventMap> = {
  /** Metadata identifying the notification message and subscription. */
  metadata: {
    /** An ID that uniquely identifies the message. */
    message_id: string;
    /** The type of message (`notification`). */
    message_type: "notification";
    /** The UTC date and time that the message was sent. */
    message_timestamp: string;
    /** The type of event sent in the message. */
    subscription_type: T;
    /** The version number of the subscription type's definition. */
    subscription_version: string;
  };
  /** Notification payload containing subscription info and event data. */
  payload: {
    /** Subscription metadata. */
    subscription: {
      /** An ID that uniquely identifies the subscription. */
      id: string;
      /** The subscription's status (`enabled`). */
      status: string;
      /** The type of event. */
      type: T;
      /** The version number of the subscription type's definition. */
      version: string;
      /** The cost of the subscription against the limit. */
      cost: number;
      /** The condition parameters used when creating the subscription. */
      condition: Record<string, string>;
      /** Transport metadata for the subscription. */
      transport: {
        /** The transport method (`websocket`). */
        method: string;
        /** The WebSocket session ID. */
        session_id: string;
      };
      /** The UTC date and time that the subscription was created. */
      created_at: string;
    };
    /** The event payload corresponding to `subscription.type`. */
    event: EventSubEventMap[T];
  };
};

/**
 * Discriminated union of all typed EventSub notification messages.
 */
export type AnyNotificationMessage = {
  [K in keyof EventSubEventMap]: NotificationMessage<K>;
}[keyof EventSubEventMap];

/**
 * WebSocket revocation message sent when Twitch revokes a subscription (`revocation`).
 */
export type RevocationMessage = {
  /** Metadata identifying the revocation message. */
  metadata: {
    /** An ID that uniquely identifies the message. */
    message_id: string;
    /** The type of message (`revocation`). */
    message_type: "revocation";
    /** The UTC date and time that the message was sent. */
    message_timestamp: string;
  };
  /** Revocation payload containing the revoked subscription details. */
  payload: {
    /** Revoked subscription metadata. */
    subscription: {
      /** An ID that uniquely identifies the subscription. */
      id: string;
      /** Reason the subscription was revoked (`authorization_revoked`, `user_removed`, `chat_user_banned`, `version_removed`). */
      status: string;
      /** The type of event. */
      type: string;
      /** The version number of the subscription type's definition. */
      version: string;
      /** The cost of the subscription. */
      cost: number;
      /** The condition parameters used when creating the subscription. */
      condition: Record<string, string>;
      /** Transport metadata for the subscription. */
      transport: {
        /** The transport method (`websocket`). */
        method: string;
        /** The WebSocket session ID. */
        session_id: string;
      };
      /** The UTC date and time that the subscription was created. */
      created_at: string;
    };
  };
};

/**
 * Union of all possible EventSub WebSocket messages.
 */
export type EventSubMessage =
  WelcomeMessage | KeepAliveMessage | ReconnectMessage | RevocationMessage | AnyNotificationMessage;
