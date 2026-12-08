import { usePushTokens } from "@/stores";
import type { PushToken, PushTokenInput } from "@/types/database";
import { defineModule } from "../modules/helper";

export const pushTokensModule = defineModule<PushToken, PushTokenInput>({
  table: "push_tokens",
  pk: "token",
  title: "Push tokens",
  singular: "Push token",
  useStore: usePushTokens,
  search: "server",
  searchPlaceholder: "Search tokens",
  canEdit: false, // the token is the primary key
  fields: [
    { key: "token", label: "Expo push token", type: "text", required: true },
  ],
  rowTitle: (r) => r.token,
});
