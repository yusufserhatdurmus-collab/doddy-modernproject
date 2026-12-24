import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase bağlantı bilgileri .env dosyasından okunur.
// Gerekli değişkenler için .env.example dosyasına bakın.
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Firebase'i başlatıyoruz
const app = initializeApp(firebaseConfig);

// Auth (Giriş) ve Firestore (Veritabanı) özelliklerini dışa aktarıyoruz
export const auth = getAuth(app);
export const db = getFirestore(app);
