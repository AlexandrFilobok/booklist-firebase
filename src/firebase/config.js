import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyB5pPF16pb5VIF4GYxGAh-3Cam3WCdP9Do",
  authDomain: "book-list-w-firebase.firebaseapp.com",
  projectId: "book-list-w-firebase",
  storageBucket: "book-list-w-firebase.firebasestorage.app",
  messagingSenderId: "415523672266",
  appId: "1:415523672266:web:68b60511ae798c2bfce433"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);