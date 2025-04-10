
import { Command } from '@/types/assistant';

class CommandHandler {
  private commands: Command[] = [];
  
  constructor() {
    this.initializeCommands();
  }
  
  private initializeCommands() {
    this.commands = [
      {
        name: 'greeting',
        description: 'Responds to greetings',
        keywords: ['hello', 'hi', 'hey', 'greetings'],
        execute: () => {
          const greetings = [
            'Hello! How can I assist you today?',
            'Hi there! What can I do for you?',
            'Hey! How can I help?'
          ];
          return greetings[Math.floor(Math.random() * greetings.length)];
        }
      },
      {
        name: 'time',
        description: 'Tells the current time',
        keywords: ['time', 'what time', 'clock'],
        execute: () => {
          const now = new Date();
          return `The current time is ${now.toLocaleTimeString()}.`;
        }
      },
      {
        name: 'date',
        description: 'Tells the current date',
        keywords: ['date', 'day', 'what day', 'today'],
        execute: () => {
          const now = new Date();
          return `Today is ${now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.`;
        }
      },
      {
        name: 'navigation',
        description: 'Opens websites',
        keywords: ['open', 'go to', 'navigate', 'visit'],
        execute: (params) => {
          if (!params) return "Please specify a website to navigate to.";
          
          const websites: Record<string, string> = {
            'google': 'https://www.google.com',
            'gmail': 'https://mail.google.com',
            'github': 'https://github.com',
            'facebook': 'https://www.facebook.com',
            'twitter': 'https://twitter.com',
            'x': 'https://twitter.com',
            'netflix': 'https://www.netflix.com',
            'amazon': 'https://www.amazon.com'
          };
          
          for (const [site, url] of Object.entries(websites)) {
            if (params.toLowerCase().includes(site)) {
              window.open(url, '_blank');
              return `Opening ${site} for you.`;
            }
          }
          
          return `I don't know how to navigate to ${params}.`;
        }
      },
      {
        name: 'identity',
        description: 'Explains who JARVIS is',
        keywords: ['who are you', 'what are you', 'your name', 'jarvis', 'about you'],
        execute: () => {
          return "I am JARVIS, a voice-activated assistant designed to help you with various tasks. I can tell you the time, date, open websites, and more. What can I help you with today?";
        }
      },
      {
        name: 'help',
        description: 'Provides help information',
        keywords: ['help', 'commands', 'what can you do', 'assist', 'features', 'capabilities'],
        execute: () => {
          return "I can help you with the following: 1) Tell you the time and date, 2) Navigate to websites like Google, Gmail, GitHub, etc., 3) Answer basic questions about myself. Try asking me something!";
        }
      },
      {
        name: 'thanks',
        description: 'Responds to thanks',
        keywords: ['thanks', 'thank you', 'appreciate'],
        execute: () => {
          const responses = [
            'You\'re welcome!',
            'Happy to help!',
            'Anytime!',
            'No problem at all.'
          ];
          return responses[Math.floor(Math.random() * responses.length)];
        }
      }
    ];
  }
  
  processCommand(text: string): string {
    const lowercaseText = text.toLowerCase();
    
    for (const command of this.commands) {
      for (const keyword of command.keywords) {
        if (lowercaseText.includes(keyword)) {
          const params = lowercaseText.replace(keyword, '').trim();
          return command.execute(params);
        }
      }
    }
    
    // If no command matches
    return "I'm sorry, I don't understand that command. Type 'help' for a list of things I can do.";
  }
  
  addCommand(command: Command) {
    this.commands.push(command);
  }
}

// Singleton pattern to ensure we have only one instance of the command handler
let commandHandlerInstance: CommandHandler | null = null;

export const getCommandHandler = (): CommandHandler => {
  if (!commandHandlerInstance) {
    commandHandlerInstance = new CommandHandler();
  }
  return commandHandlerInstance;
};
