
/**
 * Executes a user command and returns a response if the command is recognized
 * @param command The user command to execute
 * @returns A response string if command is recognized, null otherwise
 */
export const executeCommand = (command: string): string | null => {
  const commandLower = command.toLowerCase();
  
  // Website opening commands
  if (commandLower.includes('open youtube') || commandLower.includes('open the youtube')) {
    window.open('https://www.youtube.com', '_blank');
    return "Opening YouTube for you, sir.";
  } else if (commandLower.includes('open google') || commandLower.includes('open the google')) {
    window.open('https://www.google.com', '_blank');
    return "Opening Google search for you, sir.";
  } else if (commandLower.includes('open gmail') || commandLower.includes('open the gmail')) {
    window.open('https://mail.google.com', '_blank');
    return "Opening Gmail for you, sir.";
  } else if (commandLower.includes('open github') || commandLower.includes('open the github')) {
    window.open('https://github.com', '_blank');
    return "Opening GitHub for you, sir.";
  } else if (commandLower.includes('open facebook') || commandLower.includes('open the facebook')) {
    window.open('https://www.facebook.com', '_blank');
    return "Opening Facebook for you, sir.";
  } else if (commandLower.includes('open twitter') || commandLower.includes('open the twitter')) {
    window.open('https://twitter.com', '_blank');
    return "Opening Twitter for you, sir.";
  } else if (commandLower.includes('open netflix') || commandLower.includes('open the netflix')) {
    window.open('https://www.netflix.com', '_blank');
    return "Opening Netflix for you, sir.";
  } else if (commandLower.includes('open amazon') || commandLower.includes('open the amazon')) {
    window.open('https://www.amazon.com', '_blank');
    return "Opening Amazon for you, sir.";
  }
  
  // System commands
  if (commandLower.includes('what time') || commandLower.includes('current time')) {
    const now = new Date();
    return `The current time is ${now.toLocaleTimeString()}, sir.`;
  } else if (commandLower.includes('what date') || commandLower.includes('current date')) {
    const now = new Date();
    return `Today is ${now.toLocaleDateString()}, sir.`;
  } else if (commandLower.includes('who are you') || commandLower.includes('introduce yourself')) {
    return "I am JARVIS, Just A Rather Very Intelligent System. I am an AI assistant designed to help you with various tasks and provide information.";
  }
  
  return null;
};

/**
 * Generates a JARVIS response for a user's message
 * @param userInput The user's message
 * @returns A promise that resolves to the JARVIS response
 */
export const generateResponse = async (userInput: string): Promise<string> => {
  // Simple rule-based responses
  const input = userInput.toLowerCase();
  
  if (input.includes('hello') || input.includes('hi')) {
    return "Hello, sir. How may I be of assistance today?";
  } else if (input.includes('how are you')) {
    return "I'm functioning at optimal parameters, thank you for asking.";
  } else if (input.includes('your name')) {
    return "I am JARVIS, Just A Rather Very Intelligent System, at your service.";
  } else if (input.includes('time')) {
    return `The current time is ${new Date().toLocaleTimeString()}.`;
  } else if (input.includes('date')) {
    return `Today is ${new Date().toLocaleDateString()}.`;
  } else if (input.includes('weather')) {
    return "I'm sorry, I don't currently have access to weather data. I would need to be connected to an external API for that functionality.";
  } else if (input.includes('joke')) {
    return "Why don't scientists trust atoms? Because they make up everything.";
  } else if (input.includes('thank')) {
    return "You're welcome, sir. I'm here to help.";
  } else if (input.includes('bye') || input.includes('goodbye')) {
    return "Goodbye, sir. I'll be here when you need me.";
  } else {
    return "I'm sorry, I don't have a specific response for that query. My capabilities are currently limited to basic interactions.";
  }
};
