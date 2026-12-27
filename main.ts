import { readdirSync, readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDirectory)[0];
const text = readFileSync(inputDirectory + "/" + name, "utf8");
const result = text.replace(/[a-zA-Z]/g, (letter) =>
  String.fromCharCode(letter.charCodeAt(0) ^ 32)
);

mkdirSync(outputDirectory, { recursive: true });
const path = outputDirectory + "/" + name.slice(0, -3) + ".out";
writeFileSync(path, result);
chmodSync(path, 0o644);
