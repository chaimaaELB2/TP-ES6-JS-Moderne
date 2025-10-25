// ---------- Exercice 1 ----------
var x = 5;
let y = 10;
const z = 15;

console.log("Avant réassignation :");
console.log("x =", x);
console.log("y =", y);
console.log("z =", z);

x = 50;
y = 100;
try {
  z = 20; // provoque une erreur
} catch (e) {
  console.log("Erreur lors de la réassignation de z :", e.message);
}

console.log("Après réassignation :");
console.log("x =", x);
console.log("y =", y);
console.log("z =", z);
