
export type MessageType = 'user' | 'jarvis';

export interface Message {
  type: MessageType;
  content: string;
  timestamp: Date;
}
