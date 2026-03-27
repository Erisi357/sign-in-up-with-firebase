import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// PASTE YOUR CONFIG HERE
const firebaseConfig = {
  apiKey: "AIzaSyBo4ahCB7MDwe5NkPaFnyOzz5TNkSL9zhY",
  authDomain: "sign-in-up-test-22b91.firebaseapp.com",
  projectId: "sign-in-up-test-22b91",
  storageBucket: "sign-in-up-test-22b91.firebasestorage.app",
  messagingSenderId: "163741698639",
  appId: "1:163741698639:web:0db6941cca60d526edf83a",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// State variable
let isSignUpMode = true;


// UI Elements
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const toggleMode = document.getElementById("toggleMode");
const toggleWrapper = document.getElementById("toggleWrapper");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const statusMsg = document.getElementById("statusMsg");
const authInputs = document.getElementById("authInputs");
const userInfo = document.getElementById("userInfo");
const userDisplay = document.getElementById("userDisplay");
const reqLength = document.getElementById('reqLength');
const reqUpper = document.getElementById('reqUpper');
const reqNumber = document.getElementById('reqNumber');

passwordInput.addEventListener('input', () => {
    const val = passwordInput.value;

    // 1. Check Length
    if (val.length >= 8) {
        reqLength.classList.add('valid');
    } else {
        reqLength.classList.remove('valid');
    }

    // 2. Check Uppercase
    if (/[A-Z]/.test(val)) {
        reqUpper.classList.add('valid');
    } else {
        reqUpper.classList.remove('valid');
    }

    // 3. Check Number
    if (/[0-9]/.test(val)) {
        reqNumber.classList.add('valid');
    } else {
        reqNumber.classList.remove('valid');
    }
});

// --- Updated Toggle Mode Logic ---
toggleMode.addEventListener("click", () => {
  isSignUpMode = !isSignUpMode;

  // Grab the elements we want to hide/show
  const requirements = document.querySelector(".requirements");
  const confirmField = document.getElementById("confirmPassword");
  const confirmLabel = document.querySelector('label[for="confirmPassword"]');

  if (isSignUpMode) {
    // --- SIGN UP MODE ---
    formTitle.innerText = "Create Account";
    submitBtn.innerText = "Sign Up";
    toggleWrapper.innerHTML = `Already have an account? <span id="toggleMode">Log In</span>`;

    // Show requirements and confirm field
    requirements.classList.remove("hidden");
    if (confirmField) confirmField.classList.remove("hidden");
    if (confirmLabel) confirmLabel.classList.remove("hidden");
  } else {
    // --- LOG IN MODE ---
    formTitle.innerText = "Welcome Back";
    submitBtn.innerText = "Log In";
    toggleWrapper.innerHTML = `Don't have an account? <span id="toggleMode">Sign Up</span>`;

    // Hide requirements and confirm field
    requirements.classList.add("hidden");
    if (confirmField) confirmField.classList.add("hidden");
    if (confirmLabel) confirmLabel.classList.add("hidden");
  }

  // Re-bind the click event to the new span
  document
    .getElementById("toggleMode")
    .addEventListener("click", () => toggleMode.click());
});

// --- 2. Submit Logic (Handles both Sign Up and Sign In) ---
submitBtn.addEventListener("click", () => {
  const email = emailInput.value;
  const password = passwordInput.value;

  // Clear styles and message
  statusMsg.innerText = "";
  statusMsg.className = "";

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9]).{8,}$/;

  if (!emailRegex.test(email)) {
    statusMsg.innerText = "Invalid email format.";
    statusMsg.classList.add("error");
    return;
  }

  if (!passwordRegex.test(password)) {
    statusMsg.innerText = "Password doesn't meet requirements.";
    statusMsg.classList.add("error");
    return;
  }

  statusMsg.innerText = "Connecting...";

  if (isSignUpMode) {
    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        statusMsg.innerText = "Account Created!";
        statusMsg.className = "success";
      })
      .catch((err) => {
        statusMsg.innerText = err.message;
        statusMsg.className = "error";
      });
  } else {
    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        statusMsg.innerText = "Welcome back!";
        statusMsg.className = "success";
      })
      .catch((err) => {
        statusMsg.innerText = "Login failed. Check your credentials.";
        statusMsg.className = "error";
      });
  }
});

// --- 3. Logout ---
document
  .getElementById("logoutBtn")
  .addEventListener("click", () => signOut(auth));

// --- Updated Auth Observer ---
onAuthStateChanged(auth, (user) => {
  if (user) {
    // If a user exists, immediately send them to the dashboard
    window.location.href = "dashboard.html";
  } else {
    // Stay on index.html and show the login form
    authInputs.classList.remove("hidden");
  }
});
