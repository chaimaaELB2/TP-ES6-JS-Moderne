// ---------- Exercice 10 ----------
import fetch from "node-fetch"; // nécessaire pour Node.js < v18

async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log("Utilisateurs :", data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();
