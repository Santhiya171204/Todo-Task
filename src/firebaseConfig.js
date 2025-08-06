// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDRe0Md-g14u6pxSbR3pGkSv3qXG3ADYrc",
  authDomain: "todo-app-13696.firebaseapp.com",
  projectId: "todo-app-13696",
  storageBucket: "todo-app-13696.firebasestorage.app",
  messagingSenderId: "406239709624",
  appId: "1:406239709624:web:139513086216e2f07d674d",
  measurementId: "G-F6Y4N8RNG3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };
