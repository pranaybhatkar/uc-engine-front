import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const statsFile = join(projectRoot, "data", "stats.json");
const stats = JSON.parse(readFileSync(statsFile, "utf8"));
const largestCount = Math.max(...stats.stages.map((stage) => stage.count));

for (const stage of stats.stages) {
  stage.barPercent = Math.round((stage.count / largestCount) * 1000) / 10;
}

writeFileSync(statsFile, `${JSON.stringify(stats, null, 2)}\n`);
console.log(`Updated ${stats.stages.length} stage bars in data/stats.json.`);
