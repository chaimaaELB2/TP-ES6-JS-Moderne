// ---------- run-all.js ----------

import { exec } from "node:child_process";

const files = [
  "index.js",
  "ex1.js",
  "ex2.js",
  "ex3.js",
  "ex4.js",
  "ex6.js",
  "ex7.js",
  "ex8.js",
  "ex9.js",
  "ex10.js",
  "ex11.js",
  "ex12.js",
  "ex13.js",
  "produits.js"
];

function runFile(file) {
  return new Promise((resolve) => {
    console.log(`\n=== Exécution de ${file} ===`);
    const process = exec(`node ${file}`, (error, stdout, stderr) => {
      if (stdout) console.log(stdout);
      if (stderr) console.error(stderr);
      if (error) console.error(error.message);
      resolve();
    });
  });
}

async function runAll() {
  for (const file of files) {
    await runFile(file);
  }
  console.log("\n✅ Tous les fichiers ont été exécutés !");
}

runAll();

