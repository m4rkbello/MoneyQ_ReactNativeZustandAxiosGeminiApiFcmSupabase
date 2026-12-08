import { useChatMessages } from "@/stores";
import type { ChatMessage, ChatMessageInput } from "@/types/database";
import { cap } from "@/utils/format";
import { defineModule, opts } from "../modules/helper";

export const chatMessagesModule = defineModule<ChatMessage, ChatMessageInput>({
  table: "chat_messages",
  title: "Chat messages",
  singular: "Message",
  useStore: useChatMessages,
  search: "server",
  searchPlaceholder: "Search messages",
  fields: [
    {
      key: "role",
      label: "Role",
      type: "select",
      options: opts("user", "assistant"),
      default: "user",
      required: true,
    },
    { key: "content", label: "Content", type: "multiline", required: true },
  ],
  rowTitle: (r) =>
    r.content.length > 70 ? `${r.content.slice(0, 70)}…` : r.content,
  rowSubtitle: (r) =>
    `${cap(r.role)} · ${r.created_at.slice(0, 16).replace("T", " ")}`,
});
