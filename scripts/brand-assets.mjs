import sharp from "sharp";

// pnpm brand:assets <full logo> <transparent avatar>
const [logo, avatar] = process.argv.slice(2);
if (!logo || !avatar) {
  throw new Error("Usage: pnpm brand:assets <logo.png> <avatar.png>");
}

for (const [source, size, filename] of [
  [logo, 320, "logo.png"],
  [avatar, 180, "yang-avatar.png"],
]) {
  await sharp(source)
    .resize(size, size, { fit: "contain", background: "transparent" })
    .png({ palette: true, effort: 9, compressionLevel: 9 })
    .toFile(`public/assets/${filename}`);
}
