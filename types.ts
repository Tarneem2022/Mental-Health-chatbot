
export enum RiskLevel {
  LOW = 'LOW',
  MODERATE = 'MODERATE',
  HIGH = 'HIGH'
}

export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: number;
}

export interface ChatSession {
  sessionId: string;
  nickname: string;
  messages: Message[];
  riskLevel: RiskLevel;
  isEscalated: boolean;
}

export interface Hotline {
  name: string;
  number: string;
  description: string;
  region: string;
}

export interface GeminiBotResponse {
  content: string;
  riskLevel: RiskLevel;
  suggestedResources?: string[];
}
