// ---------- Exercice 8 ----------
const user = { id: 1, name: "Ali", city: "Rabat" };

// Déstructuration
const { name, city } = user;
console.log(`${name} habite à ${city}`);

// Renommage et reste
const { name: fullName, ...rest } = user;
console.log("fullName :", fullName);
console.log("rest :", rest);
