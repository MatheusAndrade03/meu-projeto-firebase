// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Configuração do Firebase obtida no Console
const firebaseConfig = {
  apiKey: "AIzaSyDE-I-X23k1p6y5G0spP47PY41csb0aqTc",
  authDomain: "projetologin-d5f9c.firebaseapp.com",
  projectId: "projetologin-d5f9c",
  storageBucket: "projetologin-d5f9c.firebasestorage.app",
  messagingSenderId: "821623624758",
  appId: "1:821623624758:web:0fc5029f40785472013497"
};


// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Inicializa e exporta os serviços que serão usados na aplicação
export const auth = getAuth(app);
export const db = getFirestore(app);