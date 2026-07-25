import sharp from "sharp";

const background = Buffer.from(`
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="violet" cx="0" cy="0" r="1" gradientTransform="translate(1040 40) rotate(135) scale(520)">
        <stop stop-color="#825cff" stop-opacity=".42"/>
        <stop offset="1" stop-color="#825cff" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="cyan" cx="0" cy="0" r="1" gradientTransform="translate(80 600) rotate(-35) scale(500)">
        <stop stop-color="#68ebf5" stop-opacity=".22"/>
        <stop offset="1" stop-color="#68ebf5" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="line" x1="120" y1="0" x2="1080" y2="0">
        <stop stop-color="#68ebf5"/>
        <stop offset=".5" stop-color="#825cff"/>
        <stop offset="1" stop-color="#bd4dff"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="#07080d"/>
    <rect width="1200" height="630" fill="url(#violet)"/>
    <rect width="1200" height="630" fill="url(#cyan)"/>
    <rect x="64" y="64" width="1072" height="502" rx="40" fill="#0d1018" fill-opacity=".82" stroke="#ffffff" stroke-opacity=".12"/>
    <rect x="128" y="180" width="944" height="5" rx="2.5" fill="url(#line)"/>
    <text x="128" y="270" fill="#f5f7fb" font-family="Arial, Helvetica, sans-serif" font-size="66" font-weight="700">
      From business requirements
    </text>
    <text x="128" y="348" fill="#f5f7fb" font-family="Arial, Helvetica, sans-serif" font-size="66" font-weight="700">
      to reliable digital solutions.
    </text>
    <text x="128" y="430" fill="#b0b7c5" font-family="Arial, Helvetica, sans-serif" font-size="28">
      Websites · Web applications · Custom software · Mobile · AI automation
    </text>
    <text x="218" y="130" fill="#f5f7fb" font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="700" letter-spacing="2">
      ANTRICORE TECH VENTURES
    </text>
    <text x="128" y="510" fill="#68ebf5" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700">
      antricore.in
    </text>
  </svg>
`);

const logo = await sharp("public/assets/antricore-logo.webp")
  .resize(68, 68, { fit: "contain" })
  .png()
  .toBuffer();

await sharp(background)
  .composite([{ input: logo, left: 128, top: 82 }])
  .jpeg({ quality: 88, chromaSubsampling: "4:4:4", mozjpeg: true })
  .toFile("public/assets/antricore-social-card.jpg");

const metadata = await sharp("public/assets/antricore-social-card.jpg").metadata();
console.log(
  `Generated public/assets/antricore-social-card.jpg (${metadata.width}×${metadata.height})`,
);
