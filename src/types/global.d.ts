
interface Window {
  gapi: {
    load: (api: string, callback: () => void) => void;
    client: {
      init: (config: any) => Promise<void>;
      getToken: () => any;
      gmail: {
        users: {
          messages: {
            send: (params: any) => Promise<any>;
          };
        };
      };
    };
  };
  google: {
    accounts: {
      oauth2: {
        initTokenClient: (params: any) => any;
      };
    };
  };
  SpeechRecognition: any;
  webkitSpeechRecognition: any;
}

// Add interface for Google namespace outside window
declare namespace google {
  namespace accounts {
    namespace oauth2 {
      interface TokenClient {
        callback: (response: any) => void;
        requestAccessToken: (options: { prompt: string }) => void;
      }
    }
  }
}
