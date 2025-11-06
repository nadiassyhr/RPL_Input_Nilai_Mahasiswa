// js/firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCZ2ROMZ_UoNliLlQwHhCD6yQ4iUh9On0I",
  authDomain: "input-nilai-mahasiswa-a6e39.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-a6e39",
  storageBucket: "input-nilai-mahasiswa-a6e39.firebasestorage.app",
  messagingSenderId: "178399706597",
  appId: "1:178399706597:web:4de15182767e56753e030c",
  measurementId: "G-VDEHMQCB9N"
};

const app = initializeApp(firebaseConfig);
try { getAnalytics(app); } catch (e) { console.warn('Analytics init failed', e); }

const db = getFirestore(app);
export { db };
