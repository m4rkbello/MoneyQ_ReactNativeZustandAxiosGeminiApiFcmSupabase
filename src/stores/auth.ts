import type { Session } from "@supabase/supabase-js";
import { create } from "zustand";

export const useAuth = create<{
  session: Session | null;
  ready: boolean;
  recovering: boolean;
}>(() => ({ session: null, ready: false, recovering: false }));
