export interface User {
  id: string;
  name: string;
  language: string;
  phone: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: string;
}

export interface FinancialGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  icon: string;
  deadline?: string;
}

export interface GovernmentScheme {
  id: string;
  title: string;
  description: string;
  eligibility: string[];
  benefits: string[];
  link: string;
}

export interface ScamAnalysis {
  id: string;
  query: string;
  isScam: boolean;
  confidence: number;
  reason: string;
  safetyTips: string[];
}
