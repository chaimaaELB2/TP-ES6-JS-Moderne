// ---------- Exercice 7 ----------
const nums = [1, 2, 3, 4, 5];

console.log("Premier nombre >3 :", nums.find(n => n > 3)); // 4
console.log("Au moins un <0 ?", nums.some(n => n < 0));     // false
console.log("Tous >0 ?", nums.every(n => n > 0));           // true
