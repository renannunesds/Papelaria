// firebase.js

const firebaseConfig = {
  apiKey: "AIzaSyCpnjKiaFX4MjrMV1aVQjbQb44-tPtJjbc",
  authDomain: "papelaria-crud.firebaseapp.com",
  projectId: "papelaria-crud",
  storageBucket: "papelaria-crud.appspot.com",
  messagingSenderId: "681899460298",
  appId: "1:681899460298:web:fb7dbc1dd13fa9ddc9d633"
};

// Inicializa o Firebase
firebase.initializeApp(firebaseConfig);

// Inicializa o Firestore
const db = firebase.firestore();

// Referências das coleções do banco de dados no firestore
const produtosRef = db.collection("produtos");
const vendasRef   = db.collection("vendas");

window.produtosRef = produtosRef;
window.vendasRef   = vendasRef;

console.log("Firebase conectado com sucesso");
