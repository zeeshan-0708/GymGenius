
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
if (!getApps().length) {
    if (!firebaseConfig.apiKey) {
        throw new Error("Missing Firebase API Key. Please set NEXT_PUBLIC_FIREBASE_API_KEY in your .env file");
    }
    app = initializeApp(firebaseConfig);
} else {
    app = getApp();
}

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();


export { app, auth, googleProvider };
