// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA6u4Ba4mNxhvcJzL0KPbfa2jPUaD0l1kQ",
  authDomain: "fir-fighter-12b3a.firebaseapp.com",
  projectId: "fir-fighter-12b3a",
  storageBucket: "fir-fighter-12b3a.firebasestorage.app",
  messagingSenderId: "603113109541",
  appId: "1:603113109541:web:e4e6ec51ba4a4e204fe7cc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);