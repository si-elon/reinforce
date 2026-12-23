import { mkdir, readFile, writeFile } from "node:fs/promises";
import { build } from "esbuild";

const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
if (!pkg.version) throw new Error("package.json has no version field.");

await mkdir(new URL("../public/assets/", import.meta.url), { recursive: true });
const result = await build({
  entryPoints: [new URL("../src/entry.ts", import.meta.url).pathname],
  bundle: true,
  minify: true,
  platform: "browser",
  target: "es2022",
  outfile: new URL("../public/assets/app.js", import.meta.url).pathname,
  define: { __RF_APP_VERSION__: JSON.stringify(pkg.version) },
});

const styles = await Promise.all(
  ["tokens.css", "base.css", "components.css"].map((file) =>
    readFile(new URL(`../src/design/${file}`, import.meta.url), "utf8"),
  ),
);
await writeFile(new URL("../public/assets/styles.css", import.meta.url), `${styles.join("\n")}\n`);
console.log(`Built app.js and styles.css for Rainforce ${pkg.version}.`);
