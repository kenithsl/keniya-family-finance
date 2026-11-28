
import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const loginBox = document.querySelector(".login");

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

const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");

document.getElementById("registerBtn").onclick = async () => {
  try {
    await createUserWithEmailAndPassword(
      auth, email.value.trim(), password.value
    );
    message.textContent = "Account created successfully!";
  } catch (error) {
    message.textContent = error.message;
  }
};

document.getElementById("loginBtn").onclick = async () => {
  try {
    await signInWithEmailAndPassword(
      auth, email.value.trim(), password.value
    );
    message.textContent = "Login successful!";
  } catch (error) {
    message.textContent = error.message;
  }
};
