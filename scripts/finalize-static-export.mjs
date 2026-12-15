import { copyFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outputDirectory = join(process.cwd(), "out");
let copiedPayloads = 0;

async function copyRoutePayloads(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }

    const childDirectory = join(directory, entry.name);
    await copyRoutePayloads(childDirectory);

    if (!entry.name.startsWith("__next.")) {
      continue;
    }

    const payloads = await readdir(childDirectory, { withFileTypes: true });

    for (const payload of payloads) {
      if (!payload.isFile()) {
        continue;
      }

      await copyFile(
        join(childDirectory, payload.name),
        join(directory, `${entry.name}.${payload.name}`),
      );
      copiedPayloads += 1;
    }
  }
}

await copyRoutePayloads(outputDirectory);
await writeFile(join(outputDirectory, ".nojekyll"), "");
console.info(`Prepared ${copiedPayloads} static route payloads for Pages.`);
