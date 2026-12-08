import { resetAllStores } from "@/stores";
import type { Session } from "@supabase/supabase-js";
import { create } from "zustand";

await supabase.auth.signOut();
resetAllStores();

export const useAuth = create<{
  session: Session | null;
  ready: boolean;
  recovering: boolean;
}>(() => ({ session: null, ready: false, recovering: false }));
