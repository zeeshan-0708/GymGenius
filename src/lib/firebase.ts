
// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "gym-genius-501ul.firebaseapp.com",
  projectId: "gym-genius-501ul",
  storageBucket: "gym-genius-501ul.firebasestorage.app",
  messagingSenderId: "744336620716",
  appId: "1:744336620716:web:6c274a131b8ca71c1db309",
  measurementId: ""
};

// Initialize Firebase
let app;
// Check if Firebase has already been initialized
if (!getApps().length) {
    if (firebaseConfig.apiKey) {
        app = initializeApp(firebaseConfig);
    } else {
        console.error("Firebase API Key is missing. Make sure NEXT_PUBLIC_FIREBASE_API_KEY is set in your .env file and next.config.ts");
    }
} else {
    app = getApp();
}

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();


export { app, auth, googleProvider };

