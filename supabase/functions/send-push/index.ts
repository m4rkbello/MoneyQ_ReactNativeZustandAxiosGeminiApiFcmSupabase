import { createClient } from 'npm:@supabase/supabase-js@2';

Deno.serve(async (req) => {
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  // server-to-server only
  if (req.headers.get('Authorization') !== `Bearer ${key}`) return new Response('Forbidden', { status: 403 });
  const { user_id, title, body } = await req.json();
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, key);
  const { data } = await sb.from('push_tokens').select('token').eq('user_id', user_id);
  if (data?.length) {
    await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data.map((d) => ({ to: d.token, title, body }))),
    });
  }
  return new Response('ok');
});
