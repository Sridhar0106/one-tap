import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyARg8oDtc6mw8c2WtoS-gTDVE_unZbp7Pc",
    authDomain: "gen-lang-client-0345026594.firebaseapp.com",
    projectId: "gen-lang-client-0345026594",
    storageBucket: "gen-lang-client-0345026594.firebasestorage.app",
    messagingSenderId: "316385603864",
    appId: "1:316385603864:web:b2e8cc7bfd6de953ae2e6d",
    measurementId: "G-HQSLP3D0XK",
    // Constructing likely databaseURL based on Project ID. 
    // If this fails, the user might need to check the specific URL in Firebase Console > Realtime Database
    databaseURL: "https://gen-lang-client-0345026594-default-rtdb.firebaseio.com"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export const analytics = getAnalytics(app);
