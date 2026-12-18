import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const bundles = fs
  .readdirSync(root)
  .filter((f) => /^bundle-.*\.json$/.test(f))
  .sort();

if (bundles.length === 0) {
  console.log("Tidak ada file bundle-*.json ditemukan.");
  process.exit(0);
}

let total = 0;
for (const bundle of bundles) {
  const data = JSON.parse(fs.readFileSync(path.join(root, bundle), "utf8"));
  for (const [filePath, content] of Object.entries(data.files)) {
    const target = path.resolve(root, filePath);
    if (!target.startsWith(root + path.sep)) {
      throw new Error("Path tidak aman: " + filePath);
    }
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
    total++;
  }
  fs.unlinkSync(path.join(root, bundle));
  console.log("Selesai: " + bundle);
}
console.log("Total file ditulis: " + total);
