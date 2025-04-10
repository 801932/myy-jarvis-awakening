
import { EmailConfig } from '@/types/assistant';
import { toast } from 'sonner';

// These are placeholder values that need to be replaced with your actual Google API credentials
// To get these credentials:
// 1. Go to https://console.cloud.google.com/ and create a new project
// 2. Enable the Gmail API for your project
// 3. Create OAuth 2.0 credentials (Client ID and API Key)
// 4. Add the authorized JavaScript origins and redirect URIs for your app
const CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID'; 
const API_KEY = 'YOUR_GOOGLE_API_KEY';

// Discovery doc URL for Gmail API
const DISCOVERY_DOC = 'https://www.googleapis.com/discovery/v1/apis/gmail/v1/rest';
const SCOPES = 'https://www.googleapis.com/auth/gmail.send';

let tokenClient: google.accounts.oauth2.TokenClient;
let gapiInited = false;
let gisInited = false;

/**
 * Initialize the Gmail API client
 */
export const initializeGmail = async (): Promise<boolean> => {
  try {
    // Show notification to user
    toast.info("Connecting to Gmail API...");
    
    // Load the Google API client library
    await new Promise<void>((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://apis.google.com/js/api.js';
      script.onload = () => resolve();
      document.body.appendChild(script);
    });

    // Initialize GAPI client
    await new Promise<void>((resolve, reject) => {
      window.gapi.load('client', async () => {
        try {
          await window.gapi.client.init({
            apiKey: API_KEY,
            discoveryDocs: [DISCOVERY_DOC],
          });
          gapiInited = true;
          resolve();
        } catch (error) {
          reject(error);
        }
      });
    });

    // Load the Google Identity Services library
    await new Promise<void>((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.onload = () => resolve();
      document.body.appendChild(script);
    });

    // Initialize token client
    tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: CLIENT_ID,
      scope: SCOPES,
      callback: '', // Will be set during sendEmail
    });
    
    gisInited = true;
    toast.success("Gmail API connected successfully!");
    return true;
  } catch (error) {
    console.error('Error initializing Gmail:', error);
    toast.error("Failed to connect to Gmail API. Please check your credentials.");
    return false;
  }
};

/**
 * Check if Gmail API is initialized
 */
export const isGmailInitialized = (): boolean => {
  return gapiInited && gisInited;
};

/**
 * Send email using Gmail API
 */
export const sendEmail = async (config: EmailConfig): Promise<string> => {
  // First check if credentials are set
  if (CLIENT_ID === 'YOUR_GOOGLE_CLIENT_ID' || API_KEY === 'YOUR_GOOGLE_API_KEY') {
    toast.error("Please set your Google API credentials in gmailApi.ts");
    return "Email not sent. Please set your Google API credentials first.";
  }

  if (!isGmailInitialized()) {
    try {
      const initialized = await initializeGmail();
      if (!initialized) {
        return "Failed to initialize Gmail API. Please try again later.";
      }
    } catch (error) {
      console.error('Error initializing Gmail:', error);
      return "Failed to initialize Gmail API. Please try again later.";
    }
  }

  // Request access token
  return new Promise((resolve) => {
    tokenClient.callback = async (response) => {
      if (response.error) {
        toast.error(`Authentication error: ${response.error}`);
        resolve(`Error: ${response.error}`);
        return;
      }

      try {
        toast.loading(`Sending email to ${config.to}...`);
        
        // Create email content
        const email = createEmail(config);
        
        // Send the email
        const result = await window.gapi.client.gmail.users.messages.send({
          userId: 'me',
          resource: {
            raw: email
          }
        });

        if (result.status === 200) {
          toast.success(`Email sent to ${config.to}`);
          resolve(`Email to ${config.to} sent successfully.`);
        } else {
          toast.error(`Failed to send email. Status: ${result.status}`);
          resolve(`Failed to send email. Status: ${result.status}`);
        }
      } catch (error) {
        console.error('Error sending email:', error);
        toast.error("An error occurred while sending the email.");
        resolve("An error occurred while sending the email.");
      }
    };
    
    // Request access token
    if (window.gapi.client.getToken() === null) {
      tokenClient.requestAccessToken({ prompt: 'consent' });
    } else {
      tokenClient.requestAccessToken({ prompt: '' });
    }
  });
};

/**
 * Create email in base64 encoded format
 */
function createEmail(config: EmailConfig): string {
  const email = [
    `To: ${config.to}`,
    'Content-Type: text/plain; charset=utf-8',
    'MIME-Version: 1.0',
    `Subject: ${config.subject}`,
    '',
    config.body
  ].join('\r\n');

  // Base64 encode the email
  return btoa(unescape(encodeURIComponent(email)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}
