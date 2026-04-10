const fs = require("fs");
const path = require("path");

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith(".css")) {
      results.push(file);
    }
  });
  return results;
}

const files = walk("./components").concat(walk("./app"));

files.forEach(file => {
  let content = fs.readFileSync(file, "utf8");
  content = content.replace(/'Fira Code'/g, "var(--font-fira-code)");
  content = content.replace(/'Inter'/g, "var(--font-inter)");
  fs.writeFileSync(file, content);
  console.log("Updated", file);
});
