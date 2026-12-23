// Configuration de l'application Web Firebase AmongUs-3Player.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDvfSnbSwnUQmLIOZvNrEePx0p6xo82zBs",
  authDomain: "amongus-3player.firebaseapp.com",
  projectId: "amongus-3player",
  storageBucket: "amongus-3player.firebasestorage.app",
  messagingSenderId: "149595162299",
  appId: "1:149595162299:web:d860603114406945070b9e",
  measurementId: "G-QGT0W80Z3M"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
