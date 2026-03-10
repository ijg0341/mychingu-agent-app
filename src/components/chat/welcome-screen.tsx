"use client";

import { AgentConfig } from "@/lib/agents/types";

interface WelcomeScreenProps {
  agent: AgentConfig;
  onSelectQuestion: (question: string) => void;
}

export function WelcomeScreen({ agent, onSelectQuestion }: WelcomeScreenProps) {
  return (
    <div className="flex flex-1 items-center justify-center px-4">
      <div className="animate-in fade-in slide-in-from-bottom-4 w-full max-w-lg space-y-8 text-center duration-500">
        {/* Agent avatar */}
        <div className="flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500/20 via-emerald-600/10 to-transparent text-4xl ring-1 ring-white/[0.08] shadow-[0_0_60px_rgba(52,211,153,0.08)]">
            {agent.avatar}
          </div>
        </div>

        {/* Welcome text */}
        <div className="space-y-3">
          <h2 className="text-2xl font-bold tracking-tight text-white/90">
            {agent.name}
          </h2>
          <p className="text-[15px] leading-relaxed text-white/40">
            {agent.welcomeMessage}
          </p>
        </div>

        {/* Suggested questions */}
        <div className="grid gap-2">
          {agent.suggestedQuestions.map((question, i) => (
            <button
              key={i}
              onClick={() => onSelectQuestion(question)}
              className="animate-in fade-in slide-in-from-bottom-2 group rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-left text-[14px] text-white/50 transition-all duration-200 hover:border-emerald-500/20 hover:bg-emerald-500/[0.04] hover:text-white/70"
              style={{ animationDelay: `${300 + i * 80}ms` }}
            >
              <span className="mr-2 text-emerald-500/40 transition-colors group-hover:text-emerald-400/60">
                →
              </span>
              {question}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
