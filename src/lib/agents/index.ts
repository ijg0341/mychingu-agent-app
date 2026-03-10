import { AgentConfig } from "./types";
import { tenantAgent } from "./tenant/config";

const agents: Record<string, AgentConfig> = {
  tenant: tenantAgent,
};

export function getAgent(): AgentConfig {
  const agentId = process.env.NEXT_PUBLIC_AGENT_ID || "tenant";
  return agents[agentId] || tenantAgent;
}

export function getAgentServer(): AgentConfig {
  const agentId = process.env.AGENT_ID || process.env.NEXT_PUBLIC_AGENT_ID || "tenant";
  return agents[agentId] || tenantAgent;
}
