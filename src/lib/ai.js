// Small AI helper. The key is stored in the browser only (Profile -> AI settings)
// and is never written to the repo. Any OpenAI-compatible API or Google Gemini works.

export function getKey(cfg) {
  return (cfg?.key || import.meta.env.VITE_AI_API_KEY || '').trim();
}

export function hasKey(cfg) {
  return getKey(cfg).length > 0;
}

export async function aiChat(cfg, { system, prompt, json = false, maxTokens = 900 }) {
  const key = getKey(cfg);
  if (!key) throw new Error('No AI key yet. Add it in Profile -> AI settings.');

  const provider = cfg?.provider || 'openai';

  if (provider === 'gemini') {
    const model = (cfg?.model || 'gemini-2.0-flash').trim();
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: system ? { parts: [{ text: system }] } : undefined,
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          maxOutputTokens: maxTokens,
          temperature: 0.4,
          ...(json ? { responseMimeType: 'application/json' } : {})
        }
      })
    });
    if (!res.ok) throw new Error(`AI request failed (${res.status})`);
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || '';
    if (!text) throw new Error('AI returned an empty answer');
    return text;
  }

  const base = (cfg?.baseUrl || 'https://api.openai.com/v1').replace(/\/+$/, '');
  const model = (cfg?.model || 'gpt-4o-mini').trim();
  const res = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      max_tokens: maxTokens,
      ...(json ? { response_format: { type: 'json_object' } } : {}),
      messages: [
        ...(system ? [{ role: 'system', content: system }] : []),
        { role: 'user', content: prompt }
      ]
    })
  });
  if (!res.ok) throw new Error(`AI request failed (${res.status})`);
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content || '';
  if (!text) throw new Error('AI returned an empty answer');
  return text;
}

export function parseJsonLoose(text) {
  try {
    return JSON.parse(text);
  } catch {
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(text.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}
