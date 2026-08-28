export interface ChatbotMessageRequest {
  text: string;
  role: string | null;
  language: string;
  history?: string[];
}

export interface ChatbotReply {
  message: string;
  requiresExpert: boolean;
}


export interface Conversation {
  id: string;
  name: string;
  messages: ChatBubble[];
  createdAt: number;
  lastUpdated: number;
}

export interface ChatBubble {
  sender: 'user' | 'bot';
  text: string;
  requiresExpert?: boolean;
  lang?: 'fr' | 'en' | 'ar'; // nouvelle ligne : mémorise la langue de CE message précis
}
