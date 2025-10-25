// ---------- Exercice 2 ----------
function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
  }
  console.log("a =", a); // accessible ici
  try {
    console.log("b =", b); // provoque une erreur
  } catch(e) {
    console.log("Erreur pour b :", e.message);
  }
}

testScope();
