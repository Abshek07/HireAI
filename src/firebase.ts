import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDg0HaHWmjE0eoEy2LKsxyjGT5TYeh0qMw",
  authDomain: "hireai-f5de4.firebaseapp.com",
  projectId: "hireai-f5de4",
  storageBucket: "hireai-f5de4.firebasestorage.app",
  messagingSenderId: "913288492831",
  appId: "1:913288492831:web:8a035da8c3c38918dd222a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
