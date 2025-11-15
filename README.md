# 🐘 The Mammoth's DevFest Scribe

Welcome to the workshop! This is the starter project for "The Mammoth's DevFest Scribe," a simple, multimodal AI web app that acts as an intelligent companion for DevFest attendees.

This project is intentionally **incomplete**. Your mission is to bring the ancient mammoth to life by wiring up the app to Google's Gemini model using the Firebase AI Logic SDK.

## The App Idea

The Scribe's job is to watch the DevFest event with you. You can take a screenshot of any slide from any speaker, upload it, and ask the app to explain it, summarize it, or even translate it, all through the lens of Ahlen's ancient mascot.

### How It Works

1.  **Capture:** An attendee sees a complex diagram on a slide and feels a bit lost.
2.  **Upload:** They take a screenshot (Image) and upload it to the app.
3.  **Prompt:** They add a text prompt, like:
    *   "Summarize this slide for a tweet."
    *   "Explain this slide to me... but make it sound like a wise, ancient mammoth from Ahlen."
4.  **Generate:** The app sends both the image and the text prompt to the Gemini model.
5.  **Response:** The app streams the AI's response in real-time, in the voice of the mammoth.

---

## Your Task: Complete the App

Follow these steps to complete and run the application.

### Step 1: Set Up a Firebase Project

1.  Go to the [Firebase console](https://console.firebase.google.com/).
2.  Click **"Create a new Firebase project"** and follow the on-screen instructions to create a new Firebase project.
3.  Once your project is created, navigate to the **AI Logic** page from the "AI" menu on the left.
4.  Click **"Get started"** and select the **Gemini Developer API** provider. This is recommended for first-time users and has a generous free tier.
5.  The console will enable the required APIs for you.

### Step 2: Connect Your Web App to Firebase

1.  In the Firebase console, go to your project's settings by clicking the gear icon next to "Project Overview."
2.  Under the "General" tab, scroll down to the "Your apps" section.
3.  Click the web app icon (`</>`) to register a new web app.
4.  Give your app a nickname (e.g., "DevFest Scribe") and click "Register app."
5.  You will be presented with your Firebase configuration. It will look something like this:

    ```javascript
    const firebaseConfig = {
      apiKey: "YOUR_API_KEY",
      authDomain: "YOUR_AUTH_DOMAIN",
      projectId: "YOUR_PROJECT_ID",
      storageBucket: "YOUR_STORAGE_BUCKET",
      messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
      appId: "YOUR_APP_ID"
    };
    ```

    **Copy this configuration object.** You will need it in the next step.

### Step 3: Complete the Code

Now it's time to bring the mammoth to life by adding the Firebase and AI Logic code to the `src/App.tsx` file.

#### 1. Create a Firebase Configuration File

First, let's create a new file to store your Firebase configuration securely.

Create a new file named `src/firebaseConfig.ts` and paste the following code into it, replacing the placeholder with your actual Firebase config object from the previous step.

```typescript
// src/firebaseConfig.ts

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";

// TODO: Add your Firebase project's configuration object
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize the Gemini Developer API backend service
const ai = getAI(app, { backend: new GoogleAIBackend() });

// Create a `GenerativeModel` instance with a model that supports your use case
// gemini-2.5-pro is a great choice for multimodal prompts
export const model = getGenerativeModel(ai, { model: "gemini-2.5-pro" });

```

**Important: Secure Your Credentials**

To prevent accidentally committing your secret API keys to a public repository, add your new configuration file to your `.gitignore` file. Open the `.gitignore` file in the root of your project and add the following line to the end:

```
# Firebase config
src/firebaseConfig.ts
```

#### 2. Update the Main App Component

Open `src/App.tsx`. We need to import the `model` we just configured and then replace the `handleSubmit` function with the real logic to call the Gemini API.

First, add the import statement at the top of the file:

```typescript
// src/App.tsx
import React, { useState } from 'react';
import './App.css';
import { model } from './firebaseConfig'; // <-- ADD THIS LINE
```

Next, find the `handleSubmit` function and **replace the entire function** with the following code. This new version will handle the image conversion and send the prompt to the Gemini model.

```typescript
// src/App.tsx

// Helper function to convert a File object to a GoogleGenerativeAI.Part object.
async function fileToGenerativePart(file: File) {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(file);
    });
    return {
        inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
}

const handleSubmit = async () => {
    if (!prompt && !image) {
        alert("Please enter a prompt or upload an image.");
        return;
    }

    setLoading(true);
    setResponse('');

    try {
        const personaPrompt = `You are a wise, ancient mammoth from Ahlen, Germany.
         You are attending DevFest Ahlen.
         A developer has shown you a slide from a presentation and asked you a question.
         Respond to them in your persona as a wise, slightly grumpy, but helpful mammoth.
         Keep your response concise and helpful. Here is their question:`;

        const fullPrompt = `${personaPrompt}\n\n${prompt}`;

        // Build the parts array as expected by the Web SDK: [text, imagePart?]
        const parts: any[] = [fullPrompt];

        if (image) {
            const imagePart = await fileToGenerativePart(image);
            parts.push(imagePart);
        }

        // Call generateContent with the parts array
        const result = await model.generateContent(parts);

        const response = result.response;
        const text = response.text();
        setResponse(text);

    } catch (error) {
        console.error("Error generating content:", error);
        alert("An error occurred while generating the response. Please check the console.");
    } finally {
        setLoading(false);
    }
};
```

### Step 4: Run the App

1.  Open your terminal in the project directory.
2.  If you haven't already, install the dependencies by running:
    ```bash
    npm install
    ```
3.  Start the local development server:
    ```bash
    npm run dev
    ```
4.  Open your browser and navigate to the local address shown in the terminal (usually `http://localhost:5173`).

You should now have a fully functional "Mammoth's DevFest Scribe"! Try uploading a slide and asking it a question.

---

## How the New Code Works

*   **`firebaseConfig.ts`**: This file separates your Firebase configuration from your main application logic, which is a good practice. It initializes the Firebase app and the AI Logic SDK, creating a `model` instance that is configured to use the `gemini-2.5-pro` model.
*   **`fileToGenerativePart`**: This is a crucial helper function. The Gemini API needs images to be sent as base64-encoded strings. This function takes the `File` object from the user's upload and converts it into the specific format that the `generateContent` function expects.
*   **`handleSubmit`**:
    *   It now constructs a `promptParts` array. The Gemini API is designed to handle complex, multi-part prompts (like text and images together).
    *   **Persona Prompting**: We add a system message at the beginning of the prompt to instruct the AI to act like a mammoth. This is a powerful technique to guide the model's tone and style.
    *   It calls `model.generateContent()`, sending the user's text and the converted image.
    *   It then processes the `response`, extracts the generated `text`, and updates the UI.
    *   Includes error handling to help debug any issues.

Congratulations on completing the Mammoth's DevFest Scribe! 🐘
