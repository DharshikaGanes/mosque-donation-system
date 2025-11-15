// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";    
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDEwpg2-T4csIUgG_9rd7mYUTS1KSKrg0g",
  authDomain: "mosque-donation-system-dd0b2.firebaseapp.com",
  projectId: "mosque-donation-system-dd0b2",
  storageBucket: "mosque-donation-system-dd0b2.firebasestorage.app",
  messagingSenderId: "971875740123",
  appId: "1:971875740123:web:9bbe638c812d61a537dffe"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);