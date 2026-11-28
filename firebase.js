
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAKECzfsrjPkYRj0OxV5_ey-CrDdkIO_yI",
    authDomain: "keniya-family-finance.firebaseapp.com",
    projectId: "keniya-family-finance",
    storageBucket: "keniya-family-finance.firebasestorage.app",
    messagingSenderId: "53446991762",
    appId: "1:53446991762:web:adfb5104d219c4dc8dab4b"
  };

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
