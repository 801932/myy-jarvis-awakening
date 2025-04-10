
# Setting Up Gmail API for JARVIS

This guide will walk you through setting up the Google Cloud project and obtaining the credentials required to use the Gmail API with JARVIS.

## Step 1: Create a Google Cloud Project

1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Click on the project dropdown at the top of the page.
3. Click "New Project" and give it a name (e.g., "JARVIS Assistant").
4. Click "Create" to create the project.

## Step 2: Enable the Gmail API

1. Select your newly created project from the project dropdown.
2. Go to the "APIs & Services" > "Library" from the side menu.
3. Search for "Gmail API" and select it from the results.
4. Click "Enable" to enable the API for your project.

## Step 3: Configure the OAuth Consent Screen

1. Go to "APIs & Services" > "OAuth consent screen" from the side menu.
2. Select "External" as the user type (unless you have a Google Workspace organization).
3. Click "Create".
4. Fill out the required fields (App name, User support email, and Developer contact information).
5. Click "Save and Continue".
6. On the Scopes page, click "Add or Remove Scopes".
7. Add the scope: `https://www.googleapis.com/auth/gmail.send`.
8. Click "Save and Continue".
9. Add test users (including your own Google email) if you're still in testing.
10. Click "Save and Continue", then "Back to Dashboard".

## Step 4: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" > "Credentials" from the side menu.
2. Click "Create Credentials" at the top and select "OAuth client ID".
3. Select "Web application" as the application type.
4. Give your client a name (e.g., "JARVIS Web Client").
5. Add your app's URL to the "Authorized JavaScript origins" (e.g., `http://localhost:5173` for local development or your deployed URL).
6. Add your app's redirect URI to the "Authorized redirect URIs" (e.g., `http://localhost:5173/oauth2callback`).
7. Click "Create" to generate your credentials.
8. A popup will show your Client ID and Client Secret. Note down the Client ID.

## Step 5: Create API Key

1. Go to "APIs & Services" > "Credentials" from the side menu.
2. Click "Create Credentials" at the top and select "API Key".
3. Your new API key will be displayed. Note it down.
4. Click "Restrict Key" to restrict the API key usage.
5. Give the restriction a name (e.g., "JARVIS Gmail API").
6. Under "API restrictions", select "Restrict key" and choose "Gmail API" from the dropdown.
7. Click "Save".

## Step 6: Update Your Application

1. Open the file `src/utils/gmailApi.ts` in your application.
2. Replace the placeholder values with your actual credentials:

```javascript
const CLIENT_ID = 'YOUR_ACTUAL_CLIENT_ID'; 
const API_KEY = 'YOUR_ACTUAL_API_KEY';
```

## Step 7: Testing Email Functionality

1. Run your application.
2. Try sending an email using a voice command like:
   - "Email [recipient]: [message]"
   - For example: "Email john@example.com: Hello, this is a test email from JARVIS!"
3. The first time you use this feature, you'll be prompted to allow access to your Gmail account.
4. After granting permission, your email should be sent successfully.

## Troubleshooting

- If you get authentication errors, make sure your OAuth consent screen is properly configured and your app is either verified or you're using a test account.
- Check your browser console for any JavaScript errors related to the Gmail API.
- Ensure your API key and Client ID are correctly copied into the application.
- Verify that you've enabled the Gmail API for your project.
