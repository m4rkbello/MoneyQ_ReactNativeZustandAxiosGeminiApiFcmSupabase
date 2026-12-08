import { supabase } from "@/lib/supabase";

export async function createSessionFromUrl(url: string) {
  const fragment = url.split("#")[1];
  if (!fragment) return;

  const params = new URLSearchParams(fragment);
  const access_token = params.get("access_token");
  const refresh_token = params.get("refresh_token");
  if (!access_token || !refresh_token) return;

  const { error } = await supabase.auth.setSession({
    access_token,
    refresh_token,
  });
  if (error) console.error(error.message);
}
