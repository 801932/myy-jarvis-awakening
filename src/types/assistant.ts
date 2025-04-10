
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export interface Command {
  name: string;
  description: string;
  keywords: string[];
  execute: (params?: string) => string | Promise<string>;
}

export interface Reminder {
  id: string;
  text: string;
  timestamp: number;
  completed: boolean;
}

export interface EmailConfig {
  to: string;
  subject: string;
  body: string;
}

