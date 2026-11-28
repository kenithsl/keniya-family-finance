
import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const loginBox = document.querySelector(".login");

function showLogin() {
  loginBox.innerHTML = `
    <h2>Family Finance Login</h2>

    <input id="email" type="email"
      placeholder="Email Address">

    <input id="password" type="password"
      placeholder="Password">

    <button id="loginBtn">Login</button>
    <button id="registerBtn">Create Account</button>

    <p id="message"></p>
  `;

  document.getElementById("registerBtn").onclick = async () => {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (error) {
      document.getElementById("message").textContent = error.message;
    }
  };

  document.getElementById("loginBtn").onclick = async () => {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      document.getElementById("message").textContent = error.message;
    }
  };
}

function showDashboard(user) {
  loginBox.innerHTML = `
    <h2>Keniya Family Finance Manager</h2>

    <h3>Welcome to Family Dashboard</h3>

    <p>Login: ${user.email || "Family Member"}</p>

    <hr>

    <h3>Our Accounts</h3>

    <p>Family Account</p>
    <p>My Personal Account</p>
    <p>Wife's Personal Account</p>

    <p>Income & Expenses</p>
    <p>Monthly Reports</p>

    <button id="logoutBtn">Logout</button>
  `;

  document.getElementById("logoutBtn").onclick = async () => {
    await signOut(auth);
  };
}

onAuthStateChanged(auth, (user) => {
  if (user) {
    showDashboard(user);
  } else {
    showLogin();
  }
});
