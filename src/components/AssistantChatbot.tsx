import { FormEvent, useEffect, useRef, useState } from 'react';
import { Loader2, MessageSquare, Send, X } from 'lucide-react';
import { PageRoute } from '../data/firmData';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'error';
  text: string;
}

interface AssistantChatbotProps {
  onNavigate: (route: PageRoute) => void;
}

const QUICK_PROMPTS = [
  { label: 'Book appointment', prompt: 'How do I book an appointment with a partner?' },
  { label: 'Practice areas', prompt: 'What are your core practice areas?' },
  { label: 'Hours & address', prompt: 'Where are your chambers located and what are your opening hours?' },
];

export function AssistantChatbot({ onNavigate }: AssistantChatbotProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  async function sendMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyForApi = messages
      .filter((m): m is ChatMessage & { role: 'user' | 'assistant' } => m.role !== 'error')
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyForApi,
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'error',
            text: data.error || 'Unable to reach the assistant right now. Please try again or visit our Consult page.',
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply as string,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'error',
          text: 'Network error while connecting to the assistant. Please check your connection and try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <section
          id="ka-chatbot-panel"
          aria-label="Chat Support"
          className="w-[calc(100vw-2rem)] max-w-sm sm:w-96 bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col shadow-lg animate-ka-enter"
        >
          <div className="bg-light-primary text-light-on-primary px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <MessageSquare className="w-5 h-5 shrink-0 text-brand-mint" strokeWidth={1.75} aria-hidden="true" />
              <div className="flex flex-col min-w-0">
                <span className="font-headline type-title-md leading-tight truncate">
                  Chat Support
                </span>
                <span className="type-label-sm text-light-on-primary/80">
                  Client Support Desk
                </span>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close chat support"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center w-8 h-8 rounded border border-white/20 text-light-on-primary hover:bg-light-primary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="p-4 bg-light-surface flex flex-col gap-3 max-h-80 min-h-[210px] overflow-y-auto"
          >
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3 flex flex-col gap-2.5">
              <p className="type-body-sm text-light-on-surface leading-relaxed">
                Hello. Ask about our practice areas, Ikeja and Abuja chambers hours, or booking a consultation with a partner.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((qp) => (
                  <button
                    key={qp.label}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(qp.prompt)}
                    className="px-2.5 py-1.5 rounded-sm bg-light-secondary-container text-light-on-secondary-container type-label-sm hover:bg-light-primary hover:text-light-on-primary transition-colors whitespace-nowrap disabled:opacity-50"
                  >
                    {qp.label}
                  </button>
                ))}
              </div>
            </div>

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.role === 'user'
                    ? 'self-end max-w-[85%] bg-light-primary text-light-on-primary rounded-md px-3 py-2 type-body-sm leading-relaxed'
                    : msg.role === 'error'
                      ? 'self-start max-w-[92%] bg-light-error-container border border-light-error/30 text-light-on-error-container rounded-md px-3 py-2 type-body-sm leading-relaxed'
                      : 'self-start max-w-[92%] bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface rounded-md px-3 py-2 type-body-sm leading-relaxed whitespace-pre-line'
                }
              >
                {msg.text}
                {msg.role === 'assistant' &&
                  (msg.text.toLowerCase().includes('book appointment') ||
                    msg.text.toLowerCase().includes('/book')) && (
                    <div className="mt-2 pt-2 border-t border-light-outline-variant/60 flex gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate('book');
                          setOpen(false);
                        }}
                        className="type-label-sm text-light-primary hover:underline whitespace-nowrap"
                      >
                        Open Book Appointments →
                      </button>
                    </div>
                  )}
                {msg.role === 'assistant' &&
                  (msg.text.toLowerCase().includes('consult page') ||
                    msg.text.toLowerCase().includes('/consult')) && (
                    <div className="mt-2 pt-2 border-t border-light-outline-variant/60 flex gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate('consult');
                          setOpen(false);
                        }}
                        className="type-label-sm text-light-primary hover:underline whitespace-nowrap"
                      >
                        Go to Consult →
                      </button>
                    </div>
                  )}
              </div>
            ))}

            {loading && (
              <div className="self-start inline-flex items-center gap-2 bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant rounded-md px-3 py-2 type-body-sm">
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                <span>Drafting reply…</span>
              </div>
            )}
          </div>

          <div className="px-4 py-2 bg-light-surface-container-low border-t border-light-outline-variant">
            <p className="type-label-sm text-light-on-surface-variant font-normal">
              General support only — not formal legal advice.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center gap-2"
          >
            <label htmlFor="ka-chat-input" className="sr-only">
              Ask a legal support question
            </label>
            <input
              ref={inputRef}
              id="ka-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder="Ask about services, hours, or booking..."
              className="flex-1 min-w-0 px-3 py-2 rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface type-body-sm placeholder:text-light-on-surface-variant/80 focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors disabled:opacity-50 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        aria-expanded={open}
        aria-controls="ka-chatbot-panel"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 px-4 py-2.5 sm:py-3 rounded-full bg-light-primary text-light-on-primary border border-light-primary-container type-label-sm sm:type-label-lg hover:bg-light-primary-container transition-colors shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap"
      >
        <MessageSquare className="w-4 h-4 shrink-0 text-brand-mint" strokeWidth={1.75} aria-hidden="true" />
        <span>Chat Support</span>
      </button>
    </div>
  );
}
