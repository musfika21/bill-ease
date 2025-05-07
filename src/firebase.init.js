import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAEqCE3FVQAZFUYUTb4SVj4BAV0rnurWx0",
  authDomain: "bill-ease-f68eb.firebaseapp.com",
  projectId: "bill-ease-f68eb",
  storageBucket: "bill-ease-f68eb.firebasestorage.app",
  messagingSenderId: "1074270698302",
  appId: "1:1074270698302:web:80af506911a24090724a6f"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);