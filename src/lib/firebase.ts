// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  "projectId": "gym-genius-501ul",
  "appId": "1:744336620716:web:6c274a131b8ca71c1db309",
  "storageBucket": "gym-genius-501ul.firebasestorage.app",
  "apiKey": "AIzaSyBT4Eg6Y7-w5FsciseatRuM4MuYm51668Q",
  "authDomain": "gym-genius-501ul.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "744336620716"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();


export { app, auth, googleProvider };
