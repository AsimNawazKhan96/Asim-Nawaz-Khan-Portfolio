// Lists every placeholder still left in js/content.js.
// Run from the project folder:  node scripts/check-todos.js
const fs = require("fs");
const path = require("path");
const lines = fs.readFileSync(path.join(__dirname, "..", "js", "content.js"), "utf8").split("\n");
let n = 0;
lines.forEach((line, i) => {
  if (/["']TODO:/.test(line)) { n++; console.log(`line ${String(i + 1).padStart(3)}: ${line.trim()}`); }
});
console.log(n ? `\n${n} placeholder(s) left. Replace each with real details, or delete the item.` : "\nNo placeholders left. Now check the CV file and screenshots.");
