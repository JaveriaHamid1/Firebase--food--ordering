// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCqfUdklzaRTqOiS8hIiTVm0KBcKTivanc",
  authDomain: "resturent-93ab4.firebaseapp.com",
  projectId: "resturent-93ab4",
  storageBucket: "resturent-93ab4.firebasestorage.app",
  messagingSenderId: "475837310653",
  appId: "1:475837310653:web:fcd32fa240e2adeae7b9d4",
  measurementId: "G-D9DYBFDSYH"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);