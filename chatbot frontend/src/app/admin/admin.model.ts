export interface ChatbotStats {
  totalMessages: number;
  handledCount: number;
  unhandledCount: number;
  redirectionRate: number;
  messagesByRole: Record<string, number>;
  messagesByLanguage: Record<string, number>;
}

export interface ChatbotLogEntry {
  id: number;
  userMessage: string;
  botResponse: string | null;
  roleUsed: string;
  languageUsed: string;
  createdAt: string;
}

export interface NewResponsePayload {
  logId: number;
  category: string;
  keywords: string[];
  responseFr: string;
  responseEn: string;
  responseAr: string;
  roleSpecific: string;
  requiresExpert: boolean;
}