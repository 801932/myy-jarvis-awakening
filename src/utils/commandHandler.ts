import { Command, Reminder, EmailConfig } from '@/types/assistant';
import { fetchWeather } from './weatherApi';
import { sendEmail, initializeGmail, isGmailInitialized } from './gmailApi';
import { toast } from 'sonner';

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
          return "I can help you with the following: 1) Tell you the time and date, 2) Navigate to websites like Google, Gmail, GitHub, etc., 3) Set reminders with 'remind me to...', 4) List your reminders with 'show my reminders', 5) Get weather information for a location with 'weather in [location]', 6) Send emails with 'email [recipient]: [message]', 7) Answer basic questions about myself. Try asking me something!";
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
      },
      {
        name: 'weather',
        description: 'Gets the weather for a location',
        keywords: ['weather', 'forecast', 'temperature', 'how hot', 'how cold', 'how warm'],
        execute: async (params) => {
          const location = params?.trim() || "New York";
          const loadingMessage = `Checking the weather in ${location}...`;
          
          try {
            const weather = await fetchWeather(location);
            
            if (!weather) {
              return `Sorry, I couldn't get the weather for ${location}.`;
            }
            
            return `The weather in ${weather.city}, ${weather.country} is ${weather.temperature}°C with ${weather.description}. 
            The humidity is ${weather.humidity}% and wind speed is ${weather.windSpeed} m/s.`;
          } catch (error) {
            console.error("Weather command error:", error);
            return `Sorry, I encountered an error checking the weather for ${location}.`;
          }
        }
      },
      {
        name: 'email',
        description: 'Send emails using Gmail',
        keywords: ['email', 'send email', 'send an email', 'mail', 'gmail'],
        execute: async (params) => {
          if (!params) return "Who would you like to email and what message should I send?";
          
          let to = '';
          let body = '';
          
          // Parse email command
          // Format: "email [recipient]: [message]"
          if (params.includes(':')) {
            const [recipient, ...messageParts] = params.split(':');
            to = recipient.trim();
            body = messageParts.join(':').trim();
          } else {
            return "Please specify the recipient and message in the format: 'email [recipient]: [message]'";
          }
          
          // Check for valid recipient and message
          if (!to) return "Please specify who you want to email.";
          if (!body) return "Please specify the message you want to send.";
          
          // Give user feedback
          toast.info(`Preparing to send email to ${to}...`);
          
          // Initialize Gmail API if not already initialized
          if (!isGmailInitialized()) {
            try {
              const initialized = await initializeGmail();
              if (!initialized) {
                toast.error("Failed to connect to Gmail");
                return "I couldn't connect to Gmail. Please try again later.";
              }
            } catch (error) {
              console.error('Error initializing Gmail:', error);
              toast.error("Gmail connection error");
              return "I encountered an error connecting to Gmail. Please try again later.";
            }
          }
          
          // Create email config
          const emailConfig: EmailConfig = {
            to,
            subject: "Message from JARVIS",
            body
          };
          
          try {
            // Send the email
            return await sendEmail(emailConfig);
          } catch (error) {
            console.error('Error sending email:', error);
            toast.error("Email sending failed");
            return "I encountered an error sending your email. Please try again later.";
          }
        }
      }
    ];
  }
  
  async processCommand(text: string): Promise<string> {
    const lowercaseText = text.toLowerCase();
    
    for (const command of this.commands) {
      for (const keyword of command.keywords) {
        if (lowercaseText.includes(keyword)) {
          const params = lowercaseText.replace(keyword, '').trim();
          try {
            const result = await command.execute(params);
            return result;
          } catch (error) {
            console.error(`Error executing command ${command.name}:`, error);
            return `I encountered an error processing your request. Please try again.`;
          }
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
