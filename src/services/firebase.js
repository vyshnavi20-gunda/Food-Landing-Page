import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDkVDW82_4WCVFJGW7cFfaJkC6Ngs0lMl0",
    authDomain: "foodlandingpage-5575d.firebaseapp.com",
    projectId: "foodlandingpage-5575d",
    storageBucket: "foodlandingpage-5575d.firebasestorage.app",
    messagingSenderId: "385283747872",
    appId: "1:385283747872:web:08fc484d0ba5374cb50c45"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

























