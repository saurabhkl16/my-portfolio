import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = "public";

// chhote icons (screen par ~50px)
const icons = [
  "linked-in", "github", "instagram", "facebook", "whatsapp", "gmail",
  "html-5", "css", "java-script", "react", "angular", "java", "mysql",
  "springboot", "leet-code", "hackerrank", "kaggle",
];

const kb = async (file) => Math.round((await stat(file)).size / 1024) + " KB";

for (const file of await readdir(dir)) {
  const { name, ext } = path.parse(file);
  if (![".png", ".jpg", ".jpeg"].includes(ext.toLowerCase())) continue;

  const input = path.join(dir, file);
  const output = path.join(dir, `${name}.webp`);
  const width = icons.includes(name) ? 240 : 1000;

  await sharp(input)
    .rotate() // phone photo ulti na ho
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(output);

  console.log(`${file} (${await kb(input)}) -> ${name}.webp (${await kb(output)})`);
}
