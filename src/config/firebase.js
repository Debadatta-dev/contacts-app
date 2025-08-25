// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCUcIeYScF_2SXVbAUuQGRRumZNaFtRXxg",
  authDomain: "vite-contact-a8782.firebaseapp.com",
  projectId: "vite-contact-a8782",
  storageBucket: "vite-contact-a8782.firebasestorage.app",
  messagingSenderId: "989748656135",
  appId: "1:989748656135:web:100da643ed05d3db1d12a2"
};

// Initialize Firebase
 export const app = initializeApp(firebaseConfig);
 export const db = getFirestore(app);
 export const auth = getAuth(app);