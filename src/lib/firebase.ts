import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDjmRCiOZGZaYDChQTX3C9CGiTf2IV_txU",
  authDomain: "artverse-2f4d5.firebaseapp.com",
  projectId: "artverse-2f4d5",
  storageBucket: "artverse-2f4d5.firebasestorage.app",
  messagingSenderId: "577330580307",
  appId: "1:577330580307:web:da7d5955f4c011e0a02fa6",
  measurementId: "G-HFH19RT5GW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
