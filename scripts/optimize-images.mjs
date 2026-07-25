import sharp from "sharp";

const removeNearWhiteBackground = async (input, extract) => {
  let image = sharp(input);
  if (extract) image = image.extract(extract);
  const { data, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true });

  for (let index = 0; index < data.length; index += 4) {
    const whiteness = Math.min(data[index], data[index + 1], data[index + 2]);
    if (whiteness >= 235) {
      const opacity = Math.max(0, (255 - whiteness) / 20);
      data[index + 3] = Math.round(data[index + 3] * opacity);
    }
  }

  return sharp(data, { raw: info }).trim({ threshold: 6 });
};

const jobs = [
  {
    input: "legacy/assets/antricore-original-logo.png",
    output: "public/assets/antricore-logo.webp",
    transform: (image) =>
      image.trim({ threshold: 8 }).resize(108, 108, {
        fit: "contain",
        withoutEnlargement: true,
      }),
    format: { quality: 88, alphaQuality: 90 },
  },
  {
    input: "legacy/assets/playndate-logo.png",
    output: "public/assets/playndate-logo.webp",
    transform: async () =>
      (
        await removeNearWhiteBackground("legacy/assets/playndate-logo.png", {
          left: 0,
          top: 190,
          width: 520,
          height: 500,
        })
      ).resize(440, 200, { fit: "inside", withoutEnlargement: true }),
    format: { quality: 86 },
  },
  {
    input: "legacy/assets/quietchat-logo.png",
    output: "public/assets/quietchat-logo.webp",
    transform: async () =>
      (
        await removeNearWhiteBackground("legacy/assets/quietchat-logo.png", {
          left: 100,
          top: 200,
          width: 900,
          height: 650,
        })
      ).resize(440, 200, { fit: "inside", withoutEnlargement: true }),
    format: { quality: 86 },
  },
];

for (const job of jobs) {
  await (await job.transform(sharp(job.input))).webp(job.format).toFile(job.output);
  console.log(`Optimized ${job.output}`);
}

await sharp("legacy/assets/antricore-original-favicon.png")
  .resize(64, 64, { fit: "cover" })
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toFile("public/assets/antricore-favicon-64.png");

console.log("Optimized public/assets/antricore-favicon-64.png");
