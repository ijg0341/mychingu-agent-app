"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { AgentConfig } from "@/lib/agents/types";
import { ChatHeader } from "./chat-header";
import { ChatMessages } from "./chat-messages";
import { ChatInput } from "./chat-input";
import { WelcomeScreen } from "./welcome-screen";

interface ChatProps {
  agent: AgentConfig;
}

export function Chat({ agent }: ChatProps) {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat();

  const isLoading = status === "streaming" || status === "submitted";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ parts: [{ type: "text", text: input }], role: "user" });
    setInput("");
  };

  const handleSelectQuestion = (question: string) => {
    sendMessage({ parts: [{ type: "text", text: question }], role: "user" });
  };

  return (
    <div className="flex h-dvh flex-col bg-[var(--bg-base)]">
      <ChatHeader agent={agent} />

      {messages.length === 0 ? (
        <WelcomeScreen agent={agent} onSelectQuestion={handleSelectQuestion} />
      ) : (
        <ChatMessages
          messages={messages}
          agent={agent}
          isLoading={isLoading}
        />
      )}

      <ChatInput
        input={input}
        onInputChange={setInput}
        onSubmit={handleSubmit}
        isLoading={isLoading}
        placeholder={agent.placeholderText}
      />
    </div>
  );
}
