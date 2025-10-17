// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCq3GYL_6gSdfHVCXhduupEDqJ1RVxUjNc",
  authDomain: "fir-fighter-64ecf.firebaseapp.com",
  projectId: "fir-fighter-64ecf",
  storageBucket: "fir-fighter-64ecf.firebasestorage.app",
  messagingSenderId: "843814552505",
  appId: "1:843814552505:web:88bd86a8346f1b8c802c68"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
 export  const auth = getAuth(app);