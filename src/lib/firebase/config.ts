import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyA85G1vuBcwyym6mh1KhHda6NUQihKkkXU",
  authDomain: "shayriscribe-629cd.firebaseapp.com",
  projectId: "shayriscribe-629cd",
  storageBucket: "shayriscribe-629cd.appspot.com",
  messagingSenderId: "568253536866",
  appId: "1:568253536866:web:61c5a13f9c7f4b65ac4f3b",
  measurementId: "G-9WV659K7B2"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);


export { app, auth, db, storage };
