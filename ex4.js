// ---------- Exercice 4 ----------
const person = {
  name: "Sara",

  // Fonction classique
  sayHello: function() {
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

person.sayHello();      // Bonjour Sara
person.sayHelloArrow(); // Erreur
