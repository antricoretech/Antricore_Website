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

const removeConnectedWhiteCanvas = async (input) => {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const pixels = width * height;
  const exterior = new Uint8Array(pixels);
  const stack = new Int32Array(pixels);
  let stackSize = 0;

  const isCanvas = (pixel) => {
    const offset = pixel * 4;
    return Math.min(data[offset], data[offset + 1], data[offset + 2]) >= 220;
  };
  const enqueue = (pixel) => {
    if (pixel < 0 || pixel >= pixels || exterior[pixel] || !isCanvas(pixel)) return;
    exterior[pixel] = 1;
    stack[stackSize++] = pixel;
  };

  for (let x = 0; x < width; x += 1) {
    enqueue(x);
    enqueue((height - 1) * width + x);
  }
  for (let y = 0; y < height; y += 1) {
    enqueue(y * width);
    enqueue(y * width + width - 1);
  }

  while (stackSize > 0) {
    const pixel = stack[--stackSize];
    const x = pixel % width;
    const y = Math.floor(pixel / width);
    if (x > 0) enqueue(pixel - 1);
    if (x < width - 1) enqueue(pixel + 1);
    if (y > 0) enqueue(pixel - width);
    if (y < height - 1) enqueue(pixel + width);
  }

  for (let pixel = 0; pixel < pixels; pixel += 1) {
    if (exterior[pixel]) data[pixel * 4 + 3] = 0;
  }

  return sharp(data, { raw: info }).trim({ threshold: 6 });
};

const jobs = [
  {
    input: "legacy/assets/antricore-original-logo.png",
    output: "public/assets/antricore-logo.webp",
    transform: async () =>
      (await removeNearWhiteBackground("legacy/assets/antricore-original-logo.png")).resize(108, 108, {
        fit: "contain",
        withoutEnlargement: true,
      }),
    format: { quality: 88, alphaQuality: 90 },
  },
  {
    input: "legacy/assets/playndate-final-logo.jpg",
    output: "public/assets/playndate-logo.webp",
    transform: (image) =>
      image.resize(440, 440, {
        fit: "contain",
        background: "#ffffff",
        withoutEnlargement: true,
      }),
    format: { quality: 92 },
  },
  {
    input: "legacy/assets/quietchat-logo.png",
    output: "public/assets/quietchat-logo.webp",
    transform: (image) =>
      image
        .extract({
          left: 100,
          top: 200,
          width: 900,
          height: 650,
        })
        .flatten({ background: "#ffffff" })
        .resize(440, 440, {
          fit: "contain",
          background: "#ffffff",
          withoutEnlargement: true,
        }),
    format: { quality: 92 },
  },
  {
    input: "legacy/assets/md-brothers-logo.png",
    output: "public/assets/md-brothers-logo.webp",
    transform: (image) =>
      image.flatten({ background: "#ffffff" }).resize(720, 240, {
        fit: "contain",
        background: "#ffffff",
        withoutEnlargement: true,
      }),
    format: { quality: 92 },
  },
  {
    input: "legacy/assets/rasa-chef-vikas-logo.png",
    output: "public/assets/rasa-chef-vikas-logo.webp",
    transform: (image) =>
      image.flatten({ background: "#ffffff" }).resize(520, 520, {
        fit: "contain",
        background: "#ffffff",
        withoutEnlargement: true,
      }),
    format: { quality: 92 },
  },
];

for (const job of jobs) {
  await (await job.transform(sharp(job.input))).webp(job.format).toFile(job.output);
  console.log(`Optimized ${job.output}`);
}

await (await removeNearWhiteBackground("legacy/assets/antricore-original-logo.png"))
  .resize(64, 64, { fit: "contain", background: "#ffffff" })
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toFile("public/assets/antricore-favicon-64.png");

console.log("Optimized public/assets/antricore-favicon-64.png");
