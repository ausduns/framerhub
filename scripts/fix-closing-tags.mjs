import fs from "fs";
import path from "path";

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (full.includes("node_modules") || full.includes("ditto-reference")) continue;
    if (e.isDirectory()) files.push(...walk(full));
    else if (e.name.endsWith(".tsx")) files.push(full);
  }
  return files;
}

const files = walk("src");
let count = 0;

for (const file of files) {
  let content = fs.readFileSync(file, "utf8");
  if (!content.includes("<Link ")) continue; // skip files without converted links

  // Use a simple stack to pair <Link>/<a> with </Link>/</a>
  let result = "";
  let i = 0;
  const openStack = []; // tracks: "link" or "a"

  while (i < content.length) {
    if (content.startsWith("<Link ", i)) {
      openStack.push("link");
      const end = content.indexOf(">", i);
      result += content.substring(i, end + 1);
      i = end + 1;
    } else if (content.startsWith("<a ", i) || content.startsWith("<a>", i)) {
      openStack.push("a");
      const end = content.indexOf(">", i);
      result += content.substring(i, end + 1);
      i = end + 1;
    } else if (content.startsWith("</Link>", i)) {
      openStack.pop(); // should be "link"
      result += "</Link>";
      i += 7;
    } else if (content.startsWith("</a>", i)) {
      const top = openStack[openStack.length - 1];
      if (top === "link") {
        openStack.pop();
        result += "</Link>";
      } else if (top === "a") {
        openStack.pop();
        result += "</a>";
      } else {
        // stack empty, fallback
        result += "</a>";
      }
      i += 4;
    } else {
      result += content[i];
      i++;
    }
  }

  if (result !== content) {
    // Add import Link if not present
    if (!result.includes("import Link from")) {
      const lines = result.split("\n");
      let lastImport = -1;
      for (let j = 0; j < lines.length; j++) {
        if (/^import\s/.test(lines[j])) lastImport = j;
      }
      if (lastImport >= 0) {
        lines.splice(lastImport + 1, 0, 'import Link from "next/link";');
        result = lines.join("\n");
      }
    }

    fs.writeFileSync(file, result);
    count++;
    console.log("Fixed:", file);
  }
}
console.log("\nTotal files fixed:", count);
