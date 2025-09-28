// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

import { getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";

import { getDatabase, ref, push, child, get, onValue, update } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyB3fWneWzHCCxgwuMHe1lBU6mHcoaPj_gs",
  authDomain: "bonsrestaurant.firebaseapp.com",
  databaseURL: "https://bonsrestaurant-default-rtdb.firebaseio.com",
  projectId: "bonsrestaurant",
  storageBucket: "bonsrestaurant.firebasestorage.app",
  messagingSenderId: "938984121223",
  appId: "1:938984121223:web:b8ab5413235d1f5a55a922",
  measurementId: "G-79W3FFE886"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const database = getDatabase(app);

export { database, ref, push, child, get, auth, signInWithEmailAndPassword, signOut, onValue, update };



