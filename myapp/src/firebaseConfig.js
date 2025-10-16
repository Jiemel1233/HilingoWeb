// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD_zHOkLUjRSy-DRKYbCGw4-pGk0B6S_og",
  authDomain: "hilingowebsite.firebaseapp.com",
  projectId: "hilingowebsite",
  storageBucket: "hilingowebsite.appspot.com",
  messagingSenderId: "513611418263",
  appId: "1:513611418263:web:c1d0f316ba092376f7b7d2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

export { db };
