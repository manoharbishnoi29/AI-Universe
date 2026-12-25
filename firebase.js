
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD9v8Cn3wpohBp7BMRfAV8LSz4Y_0Xt-pE",
  authDomain: "ai-universe-be43d.firebaseapp.com",
  projectId: "ai-universe-be43d",
  storageBucket: "ai-universe-be43d.firebasestorage.app",
  messagingSenderId: "254519529721",
  appId: "1:254519529721:web:11be1c79f1a539deb0d228"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
