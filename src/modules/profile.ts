import { useProfiles } from "@/stores";
import type { Profile, ProfileInput } from "@/types/database";
import { defineModule } from "../modules/helper";

export const profilesModule = defineModule<Profile, ProfileInput>({
  table: "profiles",
  title: "Profile",
  singular: "Profile",
  useStore: useProfiles,
  search: "none",
  canCreate: false,
  canDelete: false, // created by your signup trigger
  fields: [
    { key: "full_name", label: "Full name", type: "text" },
    {
      key: "currency",
      label: "Currency",
      type: "text",
      required: true,
      default: "PHP",
    },
  ],
  rowTitle: (r) => r.full_name || "My profile",
  rowSubtitle: (r) => r.currency,
});
