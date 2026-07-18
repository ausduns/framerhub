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

function convertLinks(content, filePath) {
  let changed = false;

  // Find all <a ...>...</a> pairs with internal href
  // Strategy: find closing </a> tags, then look backward for matching <a

  // Replace internal <a opening tags to <Link (but keep external ones)
  const result = content.replace(/<a(\s[^>]*?href="\/(?!\/)[^"]*"[^>]*?)>/g, (match) => {
    // Only replace internal links (not external URLs)
    changed = true;
    return match.replace(/^<a/, "<Link");
  });

  if (!changed) return content;

  // Now replace </a> with </Link> — simple replacement works since we
  // know all remaining <a> are external links
  // But we need to be careful: count opening <Link>s and match closing </a>s

  // Simpler approach: replace ALL </a> since any <a> we didn't convert was external
  // and we're only operating on files where we DID convert something
  // Actually this is wrong — there could be external <a>s mixed in

  // Better: do a stack-based matching
  const parts = result.split(/(<\/?[aL][^>]*>)/g);
  const stack = [];
  const tagStack = [];
  let output = parts.join("");
  // Too complex — let's try regex-based approach for matching pairs

  // Actually, for simplicity: just replace </a> that appears after a <Link opening
  // We'll handle this by scanning forward for Link openings and replacing </a>

  // Clean approach:
  // 1. Replace <a ... href="/..." ... > with <Link ... href="/..." ... >
  // 2. Replace the corresponding </a> with </Link>
  // To find pairs, use a simple nesting counter

  let final = "";
  let i = 0;
  let linkDepth = 0;
  let aDepth = 0;

  while (i < result.length) {
    // Check for opening tags
    if (result.startsWith("<Link ", i)) {
      linkDepth++;
      const end = result.indexOf(">", i);
      final += result.substring(i, end + 1);
      i = end + 1;
    } else if (result.startsWith("<a ", i)) {
      aDepth++;
      const end = result.indexOf(">", i);
      final += result.substring(i, end + 1);
      i = end + 1;
    } else if (result.startsWith("</Link>", i)) {
      linkDepth--;
      final += "</Link>";
      i += 7;
    } else if (result.startsWith("</a>", i)) {
      if (linkDepth > aDepth) {
        final += "</Link>";
        linkDepth--;
      } else {
        final += "</a>";
        aDepth--;
      }
      i += 4;
    } else {
      final += result[i];
      i++;
    }
  }

  return final;
}

const files = walk("src");
let count = 0;

for (const file of files) {
  let content = fs.readFileSync(file, "utf8");
  const original = content;

  content = convertLinks(content, file);

  if (content !== original) {
    // Add import Link if not present
    if (!content.includes("import Link from")) {
      if (content.includes('"use client";\n')) {
        content = content.replace('"use client";\n', '"use client";\nimport Link from "next/link";\n');
      } else if (content.includes("'use client';\n")) {
        content = content.replace("'use client';\n", "'use client';\nimport Link from \"next/link\";\n");
      } else {
        const lines = content.split("\n");
        let lastImport = -1;
        for (let j = 0; j < lines.length; j++) {
          if (/^import\s/.test(lines[j])) lastImport = j;
        }
        if (lastImport >= 0) {
          lines.splice(lastImport + 1, 0, 'import Link from "next/link";');
          content = lines.join("\n");
        }
      }
    }

    fs.writeFileSync(file, content);
    count++;
    console.log("Fixed:", file);
  }
}
console.log("\nTotal files fixed:", count);
