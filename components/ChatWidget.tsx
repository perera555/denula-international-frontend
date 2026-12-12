"use client";

import { useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

// Floating chat with the backend's AI assistant (POST /api/chat, streamed text reply)
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! I'm Denula's assistant. Ask me about imports, gems, construction, real estate, tours or transport." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function send(event: React.FormEvent) {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const history: Message[] = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    const update = (content: string) =>
      setMessages((current) => [...current.slice(0, -1), { role: "assistant", content }]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // the greeting is ours, not the visitor's - the backend expects the first turn to be the user's
        body: JSON.stringify({ messages: history.slice(1) }),
      });
      if (!response.ok || !response.body) {
        const body = await response.json().catch(() => null);
        update(body?.message ?? "Sorry, the assistant is unavailable right now. Please use the Contact page.");
        return;
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        update(reply);
      }
    } catch {
      update("Sorry, I couldn't connect. Please try again or use the Contact page.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="glass mb-3 flex h-[28rem] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
            <p className="font-display font-semibold">Denula Assistant</p>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded p-1 hover:bg-slate-100">
              ✕
            </button>
          </div>
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 ${
                  message.role == "user" ? "ml-auto bg-blue text-white" : "bg-slate-100"
                }`}
              >
                {message.content || <span className="animate-pulse">…</span>}
              </div>
            ))}
          </div>
          <form onSubmit={send} className="flex gap-2 border-t border-slate-200 p-3">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type your question…"
              maxLength={1500}
              className="field !py-2 text-sm"
            />
            <button disabled={busy} className="btn-3d !px-3 !py-2 text-sm disabled:opacity-50">
              Send
            </button>
          </form>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Chat with us"
        className="btn-3d btn-gold ml-auto !rounded-full !p-4"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
        </svg>
      </button>
    </div>
  );
}
