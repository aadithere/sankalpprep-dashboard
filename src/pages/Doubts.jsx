import { useEffect, useMemo, useRef, useState } from 'react';
import { Headphones, Info, Send, Sparkles } from 'lucide-react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import { useData } from '../dataContext';
import { usePrefs } from '../prefs';
import { aiChat, hasKey } from '../lib/ai';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Badge, Card, PageHeader } from '../components/ui';

const subjectTone = { Mathematics: 'primary', Science: 'tertiary', 'Social Science': 'success', English: 'secondary' };
const suggestions = ['Explain with a diagram', 'Give a similar question', 'Share module notes'];

const AI_COACH = { name: 'Sankalp AI', role: 'AI Doubt Coach · Replies in seconds', initials: 'AI' };

export default function Doubts() {
  const { data } = useData();
  const { prefs } = usePrefs();
  const { doubts } = data;
  const [threads, setThreads] = useState(doubts.threads);
  const [activeId, setActiveId] = useState(doubts.threads[0].id);
  const [text, setText] = useState('');
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  const active = useMemo(() => threads.find(t => t.id === activeId) || threads[0], [threads, activeId]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [active.messages.length, activeId]);

  const send = async e => {
    e?.preventDefault();
    const value = text.trim();
    if (!value) return;
    let createdAt = new Date().toISOString();

    if (isSupabaseConfigured && supabase) {
      const { data: row, error } = await supabase
        .from('doubt_messages')
        .insert({ doubt_id: active.id, sender: 'student', body: value })
        .select()
        .single();
      if (!error && row) createdAt = row.created_at;
    }

    const time = new Date(createdAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    setThreads(prev =>
      prev.map(t =>
        t.id === active.id
          ? {
              ...t,
              time: 'Just now',
              messages: [...t.messages, { from: 'student', text: value, time }]
            }
          : t
      )
    );
    setText('');
    inputRef.current?.focus();

    if (!hasKey(prefs.ai)) return;

    // Live AI reply from Sankalp AI.
    setThinking(true);
    try {
      const history = [...active.messages, { from: 'student', text: value }]
        .slice(-6)
        .map(m => `${m.from === 'student' ? 'Student' : 'Sankalp AI'}: ${m.text}`)
        .join('\n');
      const reply = await aiChat(prefs.ai, {
        system:
          'You are Sankalp AI, a patient tutor for Indian CBSE students. Answer in simple English. Keep it short: 2 to 5 sentences. If useful, give one example.',
        maxTokens: 300,
        prompt: `Subject: ${active.subject}\nTopic: ${active.title}\n\nConversation:\n${history}\n\nAnswer the student.`
      });
      const replyText = reply.trim();
      let replyAt = new Date().toISOString();
      if (isSupabaseConfigured && supabase) {
        const { data: row, error } = await supabase
          .from('doubt_messages')
          .insert({ doubt_id: active.id, sender: 'teacher', body: replyText })
          .select()
          .single();
        if (!error && row) replyAt = row.created_at;
      }
      const replyTime = new Date(replyAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
      setThreads(prev =>
        prev.map(t =>
          t.id === active.id
            ? { ...t, time: 'Just now', messages: [...t.messages, { from: 'teacher', text: replyText, time: replyTime }] }
            : t
        )
      );
    } catch (err) {
      setThreads(prev =>
        prev.map(t =>
          t.id === active.id
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  {
                    from: 'teacher',
                    text: `Sankalp AI could not reply: ${err?.message || 'AI request failed'}. Check the key in Profile → AI settings.`,
                    time: time
                  }
                ]
              }
            : t
        )
      );
    } finally {
      setThinking(false);
    }
  };

  const onKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div>
      <AnimatedContent trigger="mount" distance={16} duration={0.55}>
        <PageHeader
          eyebrow="Ask & learn"
          title="Doubts"
          desc="Ask any doubt. Sankalp AI replies in seconds — 24×7, no staff, no waiting."
        />
      </AnimatedContent>

      <div className="grid items-stretch gap-5 lg:grid-cols-12">
        <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.06} className="lg:col-span-4 lg:h-[660px]">
          <Card className="flex h-full min-h-0 flex-col overflow-hidden">
            <div className="border-b border-line px-5 py-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[16px] font-bold text-ink">Your doubts</h2>
                <Badge tone="neutral">
                  {threads.length} {threads.length === 1 ? 'thread' : 'threads'}
                </Badge>
              </div>
              <p className="mt-0.5 text-[12px] text-ink-3">Pick a doubt to open the chat.</p>
            </div>
            <div className="pp-scroll space-y-1 overflow-y-auto p-3 lg:min-h-0 lg:flex-1">
              {threads.map(t => {
                const last = t.messages[t.messages.length - 1];
                const isActive = t.id === active.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveId(t.id)}
                    aria-pressed={isActive}
                    className={`pp-focus relative block w-full rounded-xl px-4 py-3.5 text-left transition-colors ${
                      isActive ? 'bg-primary-soft' : 'hover:bg-surface-2'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute bottom-3 left-0 top-3 w-1 rounded-full bg-primary" aria-hidden="true" />
                    )}
                    <div className="flex items-center gap-2">
                      <Badge tone={subjectTone[t.subject] || 'primary'}>{t.subject}</Badge>
                      <span className="ml-auto text-[11.5px] font-medium text-ink-3">{t.time}</span>
                    </div>
                    <p
                      className={`mt-2 line-clamp-2 text-[14px] font-semibold leading-snug ${
                        isActive ? 'text-on-primary-soft' : 'text-ink'
                      }`}
                    >
                      {t.title}
                    </p>
                    <p className="mt-1 line-clamp-2 min-h-[41px] text-[12.5px] leading-relaxed text-ink-2">
                      {last?.text}
                    </p>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2.5 border-t border-line-2 bg-surface-2 px-5 py-3.5 text-[12.5px] text-ink-2">
              <Headphones size={15} className="shrink-0 text-primary" />
              Doubts are answered by Sankalp AI, 24×7.
            </div>
          </Card>
        </AnimatedContent>

        <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.12} className="lg:col-span-8 lg:h-[660px]">
          <Card className="flex h-full min-h-0 flex-col overflow-hidden">
            <div className="flex flex-wrap items-center gap-3 border-b border-line px-6 py-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-primary font-display text-[14px] font-bold text-on-primary">
                {AI_COACH.initials}
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-ink">{AI_COACH.name}</p>
                <p className="text-[12px] text-ink-3">{AI_COACH.role}</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <Badge tone="success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" /> Online
                </Badge>
                <Badge tone={subjectTone[active.subject] || 'neutral'}>{active.subject}</Badge>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="pp-scroll flex h-[430px] min-h-0 flex-1 flex-col gap-5 overflow-y-auto bg-surface-2/40 px-5 py-6 lg:h-auto lg:px-6"
            >
              <div className="mx-auto flex max-w-full items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-[12px] font-semibold text-ink-2">
                <Sparkles size={12} className="shrink-0 text-primary" />
                <span className="truncate">{active.title}</span>
              </div>
              {active.messages.map((m, i) =>
                m.from === 'teacher' ? (
                  <div key={i} className="flex max-w-[88%] items-start gap-3 sm:max-w-[82%]">
                    <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-tertiary-soft text-[11px] font-bold text-on-tertiary-soft">
                      {AI_COACH.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="rounded-2xl rounded-tl-md border border-line bg-surface px-4 py-3 text-[14px] leading-relaxed text-ink shadow-sm">
                        {m.text}
                      </div>
                      <p className="mt-1.5 pl-1 text-[11px] text-ink-3">{AI_COACH.name} · {m.time}</p>
                    </div>
                  </div>
                ) : (
                  <div key={i} className="ml-auto flex max-w-[88%] flex-col items-end sm:max-w-[82%]">
                    <div className="rounded-2xl rounded-tr-md bg-primary px-4 py-3 text-[14px] leading-relaxed text-on-primary">
                      {m.text}
                    </div>
                    <p className="mt-1.5 pr-1 text-[11px] text-ink-3">You · {m.time}</p>
                  </div>
                )
              )}
              {thinking && (
                <div className="flex max-w-[82%] items-start gap-3">
                  <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-tertiary-soft text-[11px] font-bold text-on-tertiary-soft">
                    {AI_COACH.initials}
                  </span>
                  <div className="rounded-2xl rounded-tl-md border border-line bg-surface px-4 py-3 text-[13px] font-medium text-ink-3 shadow-sm">
                    Sankalp AI is typing…
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={send} className="border-t border-line px-5 py-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[12px] font-medium text-ink-3">Quick prompts</span>
                {suggestions.map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setText(s + ' ');
                      inputRef.current?.focus();
                    }}
                    className="pp-focus inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[12px] font-medium text-ink-2 transition-colors hover:border-primary hover:text-primary"
                  >
                    <Sparkles size={12} /> {s}
                  </button>
                ))}
              </div>
              {!hasKey(prefs.ai) && (
                <p className="mt-3 flex items-start gap-2 rounded-xl border border-line bg-surface-2 px-3 py-2.5 text-[12px] leading-relaxed text-ink-2">
                  <Info size={14} className="mt-0.5 shrink-0 text-primary" />
                  Add your AI key in Profile → AI settings to get live AI replies.
                </p>
              )}
              <div className="mt-3 flex items-end gap-3">
                <textarea
                  ref={inputRef}
                  value={text}
                  onChange={e => setText(e.target.value)}
                  onKeyDown={onKeyDown}
                  rows={1}
                  placeholder={`Type your ${active.subject.toLowerCase()} doubt…`}
                  aria-label="Type your doubt"
                  className="pp-focus min-h-[52px] flex-1 resize-none rounded-2xl border border-line bg-surface-2 px-4 py-3.5 text-[14px] text-ink placeholder:text-ink-3"
                />
                <button
                  type="submit"
                  disabled={!text.trim()}
                  aria-label="Send doubt"
                  className="pp-focus grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-primary text-on-primary transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </Card>
        </AnimatedContent>
      </div>
    </div>
  );
}
