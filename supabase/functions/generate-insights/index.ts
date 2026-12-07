import { createClient } from 'npm:@supabase/supabase-js@2';

Deno.serve(async (req) => {
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

  // user comes from the verified token, never from the request body
  const token = req.headers.get('Authorization')?.replace('Bearer ', '');
  const { data: { user } } = await sb.auth.getUser(token ?? '');
  if (!user) return new Response('Unauthorized', { status: 401 });
  const user_id = user.id;

  const results = await Promise.all([
    sb.from('v_monthly_summary').select('*').eq('user_id', user_id).order('month', { ascending: false }).limit(3),
    sb.from('v_category_spend').select('*').eq('user_id', user_id).order('month', { ascending: false }).limit(30),
    sb.from('v_budget_status').select('*').eq('user_id', user_id),
  ]);
  if (results.some((r) => r.error)) return new Response('Database error', { status: 500 });
  const [monthly, cats, budgets] = results.map((r) => r.data);

  const prompt = `You are a personal finance coach. Using this JSON, return JSON:
{"title": string, "summary": string, "tips": string[], "warnings": string[]}
Be specific, short, and use numbers. Currency is PHP.
DATA: ${JSON.stringify({ monthly, cats, budgets })}`;

  const model = Deno.env.get('GEMINI_MODEL') ?? 'gemini-3.5-flash-lite';
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': Deno.env.get('GEMINI_API_KEY')! },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' } }),
  });
  if (!r.ok) { console.error(await r.text()); return new Response('Gemini error', { status: 502 }); }

  let out;
  try { out = JSON.parse((await r.json()).candidates[0].content.parts[0].text); }
  catch { return new Response('Bad Gemini response', { status: 502 }); }

  const { error } = await sb.from('ai_insights').insert({ user_id, kind: 'monthly_summary',
    title: out.title, summary: out.summary, data: out, model });
  if (error) return new Response('Save failed', { status: 500 });

  await sb.functions.invoke('send-push', { body: { user_id, title: out.title, body: out.summary.slice(0, 120) } });
  return new Response('ok');
});
