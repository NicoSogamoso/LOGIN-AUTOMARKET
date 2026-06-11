import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBvaXFDHKMzAlNkEOEyyVxQDoa1b4tdfP4",
  authDomain: "login-automarket.firebaseapp.com",
  projectId: "login-automarket",
  storageBucket: "login-automarket.firebasestorage.app",
  messagingSenderId: "662484190527",
  appId: "1:662484190527:web:4bd4368da6c5d9f2d77f8a",
  measurementId: "G-PX9VPYWEZ9",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);