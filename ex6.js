// ---------- Exercice 6 ----------

// Tableau de nombres
const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
const double = nums.map(n => n * 2);
console.log("Double :", double); // [2, 4, 6, 8, 10]

// Garde seulement les nombres pairs
const pairs = nums.filter(n => n % 2 === 0);
console.log("Pairs :", pairs); // [2, 4]

// Calcule la somme totale
const somme = nums.reduce((total, n) => total + n, 0);
console.log("Somme totale :", somme); // 15

// Find, some, every
console.log("Premier >3 :", nums.find(n => n > 3)); // 4
console.log("Au moins <0 ?", nums.some(n => n < 0)); // false
console.log("Tous >0 ?", nums.every(n => n > 0)); // true
