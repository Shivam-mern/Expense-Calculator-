import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA9LHB_FX39agbU3eQvV83SzHbphEjFR1c",
  authDomain: "expense-calculator-e6266.firebaseapp.com",
  projectId: "expense-calculator-e6266",
  storageBucket: "expense-calculator-e6266.firebasestorage.app",
  messagingSenderId: "808948783405",
  appId: "1:808948783405:web:b36e1f4256aac366509ba4",
  measurementId: "G-DV12Q3V4NG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
getAnalytics(app);

export const db = getFirestore(app);