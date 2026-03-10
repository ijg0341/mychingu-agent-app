"use client";

import { useEffect, useRef } from "react";
import type { UIMessage } from "ai";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { AgentConfig } from "@/lib/agents/types";

interface ChatMessagesProps {
  messages: UIMessage[];
  agent: AgentConfig;
  isLoading: boolean;
}

function AgentAvatar({ agent }: { agent: AgentConfig }) {
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 text-sm ring-1 ring-white/[0.06]">
      {agent.avatar}
    </div>
  );
}

function MessageBubble({
  message,
  agent,
  index,
}: {
  message: UIMessage;
  agent: AgentConfig;
  index: number;
}) {
  const isUser = message.role === "user";

  return (
    <div
      className="animate-in fade-in slide-in-from-bottom-2 duration-300"
      style={{ animationDelay: `${Math.min(index * 50, 200)}ms` }}
    >
      <div
        className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
      >
        {!isUser && <AgentAvatar agent={agent} />}

        <div
          className={`max-w-[85%] sm:max-w-[75%] ${
            isUser
              ? "rounded-2xl rounded-br-md bg-emerald-600/20 px-4 py-3 ring-1 ring-emerald-500/10"
              : "space-y-2 pt-0.5"
          }`}
        >
          {(() => {
            const text = message.parts
              .filter((p): p is Extract<typeof p, { type: "text" }> => p.type === "text")
              .map((p) => p.text)
              .join("");
            return isUser ? (
              <p className="text-[15px] leading-relaxed text-white/90">
                {text}
              </p>
            ) : (
              <div className="prose-chat text-[15px] leading-[1.7] text-white/80">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {text}
                </ReactMarkdown>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}

function TypingIndicator({ agent }: { agent: AgentConfig }) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 flex gap-3 duration-200">
      <AgentAvatar agent={agent} />
      <div className="flex items-center gap-1.5 pt-2">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400/60" style={{ animationDelay: "0ms" }} />
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400/60" style={{ animationDelay: "150ms" }} />
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400/60" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  );
}

export function ChatMessages({ messages, agent, isLoading }: ChatMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto">
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
        {messages.map((message, index) => (
          <MessageBubble
            key={message.id}
            message={message}
            agent={agent}
            index={index}
          />
        ))}
        {isLoading && messages[messages.length - 1]?.role === "user" && (
          <TypingIndicator agent={agent} />
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
