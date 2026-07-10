// Import the functions you need from the SDKs you need
import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDD1vda1NR53bBzt3mW6DMgxyms6ooDmq8",
  authDomain: "email-password-auth-f0692.firebaseapp.com",
  projectId: "email-password-auth-f0692",
  storageBucket: "email-password-auth-f0692.firebasestorage.app",
  messagingSenderId: "935206240333",
  appId: "1:935206240333:web:89944298e4794bb46bdc04"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);