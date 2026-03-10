"use client";

import { AgentConfig } from "@/lib/agents/types";

interface ChatHeaderProps {
  agent: AgentConfig;
}

export function ChatHeader({ agent }: ChatHeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-white/[0.06] bg-[var(--bg-surface)]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-3xl items-center gap-3 px-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 text-xl ring-1 ring-white/[0.08]">
          {agent.avatar}
        </div>
        <div className="flex flex-col">
          <h1 className="text-[15px] font-semibold tracking-tight text-white/90">
            {agent.name}
          </h1>
          <p className="text-xs text-white/40">{agent.description}</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.4)]" />
          <span className="text-xs text-white/30">온라인</span>
        </div>
      </div>
    </header>
  );
}
