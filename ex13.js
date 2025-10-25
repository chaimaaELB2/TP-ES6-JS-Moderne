// ---------- Exercice 13 ----------

// Nullish coalescing (??)
const settings = { theme: null };
console.log("Thème :", settings.theme ?? "light"); // light

// Optional chaining (?.)
const user2 = { profile: { email: "x@y.com" } };
console.log("Email :", user2.profile?.email); // x@y.com
console.log("Ville :", user2.address?.city);  // undefined
