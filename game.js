import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const form = document.querySelector("#entry-form");
const nicknameInput = document.querySelector("#nickname");
const joinToggle = document.querySelector("#join-toggle");
const joinRow = document.querySelector("#join-row");
const roomCodeInput = document.querySelector("#room-code");
const joinButton = document.querySelector("#join-button");
const statusText = document.querySelector("#status");

const authForm = document.querySelector("#auth-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const loginButton = document.querySelector("#login-button");
const signupButton = document.querySelector("#signup-button");
const logoutButton = document.querySelector("#logout-button");
const authStatus = document.querySelector("#auth-status");

function showAuthError(error) {
  const messages = {
    "auth/email-already-in-use": "Cette adresse e-mail possède déjà un compte. Essaie de te connecter.",
    "auth/invalid-email": "Cette adresse e-mail n'est pas valide.",
    "auth/weak-password": "Choisis un mot de passe d'au moins 6 caractères.",
    "auth/invalid-credential": "Adresse e-mail ou mot de passe incorrect.",
    "auth/network-request-failed": "Connexion réseau impossible. Vérifie Internet et réessaie."
  };
  authStatus.textContent = messages[error.code] || `Erreur Firebase : ${error.message}`;
}

async function createAccount() {
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  if (!email || password.length < 6) {
    authStatus.textContent = "Entre une adresse e-mail valide et un mot de passe d'au moins 6 caractères.";
    return;
  }
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    authStatus.textContent = "Compte créé et connexion réussie !";
  } catch (error) {
    showAuthError(error);
  }
}

async function login() {
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  if (!email || !password) {
    authStatus.textContent = "Entre ton adresse e-mail et ton mot de passe.";
    return;
  }
  try {
    await signInWithEmailAndPassword(auth, email, password);
    authStatus.textContent = "Connexion réussie !";
  } catch (error) {
    showAuthError(error);
  }
}

authForm.addEventListener("submit", event => {
  event.preventDefault();
  login();
});
signupButton.addEventListener("click", createAccount);
logoutButton.addEventListener("click", async () => {
  try {
    await signOut(auth);
    authStatus.textContent = "Tu es déconnecté.";
  } catch (error) {
    showAuthError(error);
  }
});

onAuthStateChanged(auth, user => {
  const connected = Boolean(user);
  loginButton.hidden = connected;
  signupButton.hidden = connected;
  logoutButton.hidden = !connected;
  authStatus.textContent = connected
    ? `Connecté : ${user.email}`
    : "Connecte-toi ou crée un compte pour commencer.";
});

function showSetupMessage() {
  statusText.textContent = "La connexion de compte est prête. La création et la participation aux salles seront activées après la configuration sécurisée des règles Firestore.";
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!nicknameInput.value.trim()) {
    statusText.textContent = "Entre un pseudo pour continuer.";
    nicknameInput.focus();
    return;
  }
  if (!auth.currentUser) {
    statusText.textContent = "Connecte-toi ou crée un compte avant de créer une salle.";
    return;
  }
  showSetupMessage();
});

joinToggle.addEventListener("click", () => {
  joinRow.hidden = !joinRow.hidden;
  if (!joinRow.hidden) roomCodeInput.focus();
});

joinButton.addEventListener("click", () => {
  if (!auth.currentUser) {
    statusText.textContent = "Connecte-toi ou crée un compte avant de rejoindre une salle.";
    return;
  }
  const code = roomCodeInput.value.trim().toUpperCase();
  if (code.length < 4) {
    statusText.textContent = "Entre un code de salle valide.";
    roomCodeInput.focus();
    return;
  }
  showSetupMessage();
});

roomCodeInput.addEventListener("input", () => {
  roomCodeInput.value = roomCodeInput.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
});
