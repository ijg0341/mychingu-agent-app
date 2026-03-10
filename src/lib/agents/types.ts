export interface AgentConfig {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  avatar: string;
  theme: {
    primary: string;
    primaryLight: string;
  };
  systemPrompt: string;
  welcomeMessage: string;
  placeholderText: string;
  suggestedQuestions: string[];
}
