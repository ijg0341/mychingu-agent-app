import { Chat } from "@/components/chat";
import { getAgent } from "@/lib/agents";

export default function Home() {
  const agent = getAgent();

  return <Chat agent={agent} />;
}
