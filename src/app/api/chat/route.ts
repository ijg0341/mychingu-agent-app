import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";
import { getAgentServer } from "@/lib/agents";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();
  const agent = getAgentServer();

  const result = streamText({
    model: openai("gpt-4o-mini"),
    system: agent.systemPrompt,
    messages,
  });

  return result.toUIMessageStreamResponse();
}
