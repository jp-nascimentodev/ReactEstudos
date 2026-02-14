// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBmFMpv3nrHa9IpdxdFRo4_WN5tfdO69ek",
  authDomain: "miniblog-227ba.firebaseapp.com",
  projectId: "miniblog-227ba",
  storageBucket: "miniblog-227ba.firebasestorage.app",
  messagingSenderId: "953601868109",
  appId: "1:953601868109:web:393c6b927267d9e81ff704"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app)

export{db}