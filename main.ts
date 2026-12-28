import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
const text = readFileSync(input + "/" + name, "utf8");
const lines = text.split("\n").map((line) => line.replace(/([\s\S])([\s\S])/gu, "$2$1"));
writeFileSync(output + "/" + name.replace(/\.in$/, ".out"), lines.join("\n"));
