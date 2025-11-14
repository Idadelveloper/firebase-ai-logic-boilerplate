# Incomplete Multimodal AI Web App with Firebase AI Logic

This is a starter project for a simple multimodal AI web app that utilizes Firebase AI Logic to access the Gemini API directly from the app without the need for an external server. This project is intentionally incomplete and is designed to be a hands-on learning experience for a technical workshop.

## Prerequisites

Before you begin, make sure you have the following:

*   A Google account
*   Node.js and npm installed on your machine

## Getting Started

Follow these steps to complete and run the application:

### Step 1: Set Up a Firebase Project

1.  Go to the [Firebase console](https://console.firebase.google.com/).
2.  Click on "Add project" and follow the on-screen instructions to create a new Firebase project.
3.  Once your project is created, click on the "Build" dropdown in the left-hand menu and select "Hosting".
4.  Click "Get started" and follow the instructions to set up Firebase Hosting. You will be asked to install the Firebase CLI and initialize your project.

### Step 2: Enable Firebase AI Logic

1.  In the Firebase console, click on the "Build" dropdown in the left-hand menu and select "AI Logic".
2.  Click "Get started" and enable the AI Logic feature.

### Step 3: Get Your Firebase Configuration

1.  In the Firebase console, go to your project's settings by clicking on the gear icon next to "Project Overview".
2.  Under the "General" tab, scroll down to the "Your apps" section.
3.  Click on the web app icon (`</>`) to create a new web app.
4.  Give your app a nickname and click "Register app".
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

**Copy this configuration object. You will need it in the next step.**

### Step 4: Complete the Code

Now it's time to add the Firebase and AI Logic code to the `public/script.js` file.

1.  **Initialize Firebase:**

    Open the `public/script.js` file and add the following code at the top of the file, replacing the placeholder with your Firebase configuration object from the previous step:

    ```javascript
    // The code in this file is incomplete.
    // You will need to add the Firebase and AI Logic code to make it functional.
    // See the README.md file for instructions.

    import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
    import { getVertexAI, getGenerativeModel } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-vertexai-next.js";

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
    ```

2.  **Add the AI Logic Code:**

    Now, add the following code to the `submitButton`'s event listener to call the Gemini API using Firebase AI Logic:

    ```javascript
    submitButton.addEventListener('click', async () => {
        const text = textInput.value;
        const image = imageInput.files[0];

        if (!text && !image) {
            alert('Please enter text or select an image.');
            return;
        }

        const vertexAI = getVertexAI(app);
        const model = getGenerativeModel(vertexAI, { model: "gemini-pro-vision" });

        const generativePart = [];
        if (image) {
            const imageBase64 = await toBase64(image);
            generativePart.push({
                inlineData: {
                    data: imageBase64,
                    mimeType: image.type
                }
            });
        }
        if (text) {
            generativePart.push({
                text: text
            });
        }

        const result = await model.generateContent({
            contents: [{ role: "user", parts: generativePart }],
        });

        const response = result.response;
        const responseText = response.candidates[0].content.parts[0].text;
        document.getElementById('response-text').innerText = responseText;
    });

    function toBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result.split(',')[1]);
            reader.onerror = error => reject(error);
        });
    }
    ```

### Step 5: Run the App

1.  If you haven't already, initialize Firebase in your project directory by running `firebase init`.
2.  Start a local development server by running `firebase serve`.
3.  Open your browser and navigate to `http://localhost:5000`.

You should now have a fully functional multimodal AI web app!

## How the Code Works

### `script.js`

*   **Firebase Initialization:** The first part of the script initializes the Firebase app with your project's configuration. This allows your app to connect to your Firebase project.
*   **AI Logic:** The `getVertexAI` and `getGenerativeModel` functions are part of the Firebase AI Logic SDK. They allow you to access the Gemini API directly from your front-end code.
*   **`generateContent`:** This is the main function that sends the request to the Gemini API. It takes an array of "parts" which can be either text or image data.
*   **`toBase64`:** This is a helper function that converts the image file to a base64-encoded string, which is the format required by the Gemini API.

Now, let's explore this app's capabilities!
