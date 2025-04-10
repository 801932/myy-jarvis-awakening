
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
}
