import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourceFile = join(projectRoot, "data", "links.json");
const publicDir = join(projectRoot, "public");
const targetFile = join(publicDir, "links.json");
const contents = readFileSync(sourceFile, "utf8");

JSON.parse(contents);
mkdirSync(publicDir, { recursive: true });
writeFileSync(targetFile, contents);
console.log("Synced data/links.json to public/links.json");
