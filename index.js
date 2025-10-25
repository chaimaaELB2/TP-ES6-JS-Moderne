console.log('TP JS Moderne - d�marrage'); 
var x = 5;
let y = 10;
const z = 15;

console.log("Avant réassignation :");
console.log("x =", x);
console.log("y =", y);
console.log("z =", z);

// Tentative de réassignation
x = 50;
y = 100;
try {
  z = 200; // Cela va provoquer une erreur
} catch(e) {
  console.log("Erreur lors de la réassignation de z :", e.message);
}

console.log("Après réassignation :");
console.log("x =", x);
console.log("y =", y);
console.log("z =", z);
// ---------- Exercice 2 ----------
function testScope() { 
  if (true) { 
    var a = "var visible partout"; 
    let b = "let visible ici seulement"; 
  } 
  console.log("a =", a); // fonctionne, var a une portée fonction
  try {
    console.log("b =", b); // erreur, let b a une portée bloc
  } catch(e) {
    console.log("Erreur pour b :", e.message);
  }
}

testScope();
// ---------- Exercice 3 ----------

// Fonction classique
function sayHello(name) {
  return `Bonjour ${name}`;
}

// Fonction fléchée
const sayHelloArrow = (name) => `Bonjour ${name}`;

// Test
console.log(sayHello("Ali"));       // Bonjour Ali
console.log(sayHelloArrow("Sara")); // Bonjour Sara
// ---------- Exercice 4 ----------
const person = {
  name: "Sara",
  
  // Fonction classique
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },

  // Fonction fléchée
  sayHelloArrow: () => {
    try {
      console.log("Bonjour " + this.name);
    } catch(e) {
      console.log("Erreur dans sayHelloArrow :", e.message);
    }
  }
};

// Appel des fonctions
person.sayHello();       // Bonjour Sara
person.sayHelloArrow();  // Erreur dans sayHelloArrow : Cannot read properties of undefined (reading 'name')
// ---------- Exercice 5 ----------
import message, { PI, carre } from "./mathUtils.js";

message();                 // Module mathUtils chargé !
console.log("PI =", PI);    
console.log("Carré de 5 =", carre(5));
// ---------- Exercice 7 ----------
const nums2 = [1, 2, 3, 4, 5];

// find : trouve le premier élément > 3
const premierGrandQue3 = nums2.find(n => n > 3);
console.log("Premier nombre > 3 :", premierGrandQue3);

// some : vérifie s'il existe un élément < 0
const negatifExiste = nums2.some(n => n < 0);
console.log("Existe un nombre négatif ?", negatifExiste);

// every : vérifie si tous les éléments sont > 0
const tousPositifs = nums2.every(n => n > 0);
console.log("Tous les nombres sont positifs ?", tousPositifs);
// ---------- Exercice 8 ----------
const user = { id: 1, name: "Ali", city: "Rabat" };

// Déstructuration simple
const { name, city } = user;
console.log(`${name} habite à ${city}`);

// Renommage et opérateur rest
const { name: fullName, ...rest } = user;
console.log("Nom complet :", fullName);
console.log("Autres propriétés :", rest);
// ---------- Exercice 9 ----------
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});

p.then(result => console.log(result));
// ---------- Exercice 10 ----------
async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log("Liste des utilisateurs :", data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();
// ---------- Exercice 11 ----------
const name = "Nadia";
const hour = new Date().getHours();

console.log(`Bonjour ${name}, il est ${hour}h`);

