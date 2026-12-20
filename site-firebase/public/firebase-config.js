import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// Esta configuração é pública para aplicações Web. A proteção dos dados
// é feita pelas regras do Firestore e pelo Firebase Authentication.
const firebaseConfig = {
  apiKey: "AIzaSyAn1G1Gofy-vbRuOmMXjde03la9p4rm6bTI",
  authDomain: "code-base-websites.firebaseapp.com",
  projectId: "code-base-websites",
  storageBucket: "code-base-websites.firebasestorage.app",
  messagingSenderId: "896856195679",
  appId: "1:896856195679:web:0296b4ea5affc23cca11ea",
  measurementId: "G-Q2QM1G1K7C"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);