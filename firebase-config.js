import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCNMHa1SxIwwp-12MrvAa03vZcE0LEMcQ4",
  authDomain: "minecraft-182e5.firebaseapp.com",
  projectId: "minecraft-182e5",
  storageBucket: "minecraft-182e5.appspot.com",
  messagingSenderId: "892708982185",
  appId: "1:892708982185:web:8df29cced1d1472f0808b8",
  measurementId: "G-LVN2XYS2M5"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export { db, storage };