import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAx-fACd815-TGekoeItYus7CH3DK6Ah5Q",
  authDomain: "jybli-d8124.firebaseapp.com",
  projectId: "jybli-d8124",
  storageBucket: "jybli-d8124.firebasestorage.app",
  messagingSenderId: "735943066563",
  appId: "1:735943066563:web:6cd85e25f2ccc55b8bf376"
};

// Initialize Firebase only if it hasn't been initialized already (important for Next.js)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const db = getFirestore(app);
export const storage = getStorage(app);
