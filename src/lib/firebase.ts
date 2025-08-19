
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
// To prevent re-initialization during hot-reloads in development
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();


export { app, auth, googleProvider };
