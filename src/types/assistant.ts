
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export interface Command {
  name: string;
  description: string;
  keywords: string[];
  execute: (params?: string) => string;
}
