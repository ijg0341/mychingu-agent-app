"use client";

import { useRef, useEffect } from "react";
import { ArrowUp } from "lucide-react";

interface ChatInputProps {
  input: string;
  onInputChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  placeholder: string;
}

export function ChatInput({
  input,
  onInputChange,
  onSubmit,
  isLoading,
  placeholder,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 200) + "px";
    }
  }, [input]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isLoading) {
        onSubmit(e as unknown as React.FormEvent);
      }
    }
  };

  return (
    <div className="border-t border-white/[0.06] bg-[var(--bg-surface)]/60 backdrop-blur-xl">
      <form
        onSubmit={onSubmit}
        className="mx-auto flex max-w-3xl items-end gap-2 px-4 py-4"
      >
        <div className="relative flex flex-1 items-end rounded-2xl bg-white/[0.05] ring-1 ring-white/[0.08] transition-all duration-200 focus-within:bg-white/[0.07] focus-within:ring-emerald-500/20">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            rows={1}
            className="max-h-[200px] min-h-[48px] flex-1 resize-none bg-transparent px-4 py-3 text-[15px] text-white/90 placeholder:text-white/25 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="m-1.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white transition-all duration-200 hover:bg-emerald-500 disabled:opacity-20 disabled:hover:bg-emerald-600"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </form>
      <p className="pb-3 text-center text-[11px] text-white/20">
        AI가 생성한 답변은 참고용이며, 정확한 법률 자문은 전문가와 상담하세요
      </p>
    </div>
  );
}
