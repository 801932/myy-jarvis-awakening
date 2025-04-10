
import { Command, Reminder } from '@/types/assistant';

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
          return "I am JARVIS, a voice-activated assistant designed to help you with various tasks. I can tell you the time, date, open websites, set reminders, and more. What can I help you with today?";
        }
      },
      {
        name: 'help',
        description: 'Provides help information',
        keywords: ['help', 'commands', 'what can you do', 'assist', 'features', 'capabilities'],
        execute: () => {
          return "I can help you with the following: 1) Tell you the time and date, 2) Navigate to websites like Google, Gmail, GitHub, etc., 3) Set reminders with 'remind me to...', 4) List your reminders with 'show my reminders', 5) Answer basic questions about myself. Try asking me something!";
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
      },
      {
        name: 'reminder',
        description: 'Sets a reminder',
        keywords: ['remind me', 'set a reminder', 'reminder'],
        execute: (params) => {
          if (!params) return "What would you like me to remind you about?";
          
          // Clean up the reminder text
          let reminderText = params;
          if (reminderText.toLowerCase().startsWith('to ')) {
            reminderText = reminderText.substring(3);
          }
          
          // Create and save reminder
          const reminder: Reminder = {
            id: Date.now().toString(),
            text: reminderText,
            timestamp: Date.now(),
            completed: false
          };
          
          // Get existing reminders
          const existingReminders = JSON.parse(localStorage.getItem('jarvis_reminders') || '[]');
          existingReminders.push(reminder);
          
          // Save updated list
          localStorage.setItem('jarvis_reminders', JSON.stringify(existingReminders));
          
          return `I've set a reminder for you to ${reminderText}.`;
        }
      },
      {
        name: 'show_reminders',
        description: 'Shows all reminders',
        keywords: ['show reminders', 'list reminders', 'my reminders', 'show my reminders'],
        execute: () => {
          const reminders = JSON.parse(localStorage.getItem('jarvis_reminders') || '[]') as Reminder[];
          
          if (reminders.length === 0) {
            return "You don't have any reminders set.";
          }
          
          const activeReminders = reminders.filter(r => !r.completed);
          
          if (activeReminders.length === 0) {
            return "You don't have any active reminders.";
          }
          
          const reminderTexts = activeReminders.map(r => r.text);
          return `Here are your reminders: ${reminderTexts.join(', ')}`;
        }
      },
      {
        name: 'clear_reminders',
        description: 'Clears all reminders',
        keywords: ['clear reminders', 'delete reminders', 'remove reminders'],
        execute: () => {
          localStorage.setItem('jarvis_reminders', JSON.stringify([]));
          return "I've cleared all your reminders.";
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
