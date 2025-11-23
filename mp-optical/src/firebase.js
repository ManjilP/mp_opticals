// src/firebase.js

// Firebase core + services
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyC5N5MLCBSteYLC23IEKUEsE9QX5lpJaHs",
  authDomain: "mp-optical.firebaseapp.com",
  projectId: "mp-optical",
  storageBucket: "mp-optical.firebasestorage.app",
  messagingSenderId: "547680474852",
  appId: "1:547680474852:web:b2075fcf0b7fde5bdcbef1",
  measurementId: "G-GMJGEVXZT1",
};

// Initialize Firebase App FIRST
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Auth
export const auth = getAuth(app);

// Google login provider
const googleProvider = new GoogleAuthProvider();

// Google Sign-in function
export const signInWithGoogle = () => {
  return signInWithPopup(auth, googleProvider);
};

// Logout function
export const logout = () => {
  return signOut(auth);
};

/**
 * reCAPTCHA + Phone Authentication
 */

// Creates reCAPTCHA (only once)
export const getRecaptchaVerifier = () => {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(
      auth,
      "recaptcha-container",
      {
        size: "invisible",
      }
    );
  }
  return window.recaptchaVerifier;
};

// Send OTP SMS
export const sendPhoneCode = async (phoneNumber) => {
  const appVerifier = getRecaptchaVerifier();
  return signInWithPhoneNumber(auth, phoneNumber, appVerifier);
};
