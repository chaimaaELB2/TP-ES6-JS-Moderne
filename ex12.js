// ---------- Exercice 12 ----------

// Spread avec les tableaux
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log("Tableau combiné :", arr2);

// Rest avec les fonctions
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}

console.log("Somme :", sum(1, 2, 3, 4));
