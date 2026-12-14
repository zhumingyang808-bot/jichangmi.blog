import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

fs.mkdirSync('public/images', { recursive: true });

// 1. apple-touch-icon.png (180x180)
const appleIconSvg = `
<svg width="180" height="180" viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="180" height="180" rx="38" fill="#063F30"/>
  <path d="M28 136L64 46L90 98L70 136H28Z" fill="#FF6500"/>
  <path d="M64 46L90 98L116 46L98 124L70 136L64 46Z" fill="#C94700"/>
  <path d="M116 46L152 136H110L90 98L116 46Z" fill="#FF8533"/>
</svg>`;
await sharp(Buffer.from(appleIconSvg)).png().toFile('public/apple-touch-icon.png');

// 2. og-home.png (1200x630)
const ogSvg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#FAF8F3"/>
  <path d="M0 440C220 390 360 470 580 410C800 350 960 240 1200 280V630H0V440Z" fill="#DCE6DE"/>
  <path d="M0 495C240 445 430 510 670 430C890 355 1030 310 1200 350V630H0V495Z" fill="#16805C" opacity="0.22"/>
  <path d="M0 545C310 495 520 540 790 470C980 420 1090 400 1200 430V630H0V545Z" fill="#063F30"/>
  <path d="M90 100L118 52L134 84L122 100H90Z" fill="#FF6500"/>
  <path d="M118 52L134 84L150 52L138 94L122 100L118 52Z" fill="#C94700"/>
  <path d="M150 52L178 100H146L134 84L150 52Z" fill="#FF8533"/>
  <text x="196" y="92" fill="#092C22" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="38" font-weight="800">机场迷 · jichangmi.blog</text>
  <text x="90" y="220" fill="#063F30" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="64" font-weight="900">机场推荐与梯子评测</text>
  <text x="90" y="295" fill="#34463D" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="30" font-weight="500">2026 年度指南 · 2027 选购前瞻 · 30 家机场真实套餐账本</text>
  <path d="M120 490C340 445 540 475 760 405C940 348 1060 320 1160 300" stroke="#FF6500" stroke-width="5" stroke-dasharray="14 10" fill="none"/>
</svg>`;
await sharp(Buffer.from(ogSvg)).png().toFile('public/images/og-home.png');

// 3. hero-terrain-desktop.webp (1600x900) - organic multi-layered paper-cut contour relief
const desktopTerrainSvg = `
<svg width="1600" height="900" viewBox="0 0 1600 900" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="paperShadow" x="-5%" y="-10%" width="110%" height="130%">
      <feDropShadow dx="0" dy="-6" stdDeviation="10" flood-color="#04241B" flood-opacity="0.14"/>
    </filter>
    <linearGradient id="bgPaper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAF8F3"/>
      <stop offset="100%" stop-color="#F1EFE6"/>
    </linearGradient>
    <linearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#1E9E76" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#16805C" stop-opacity="0.75"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#bgPaper)"/>
  <!-- Subtle topographic contour lines -->
  <g stroke="#DCE4DC" stroke-width="1.4" fill="none">
    <path d="M680 -20C760 110 620 220 790 310C960 400 1220 260 1620 340"/>
    <path d="M760 -20C840 90 710 190 860 270C1010 350 1260 220 1620 290"/>
    <path d="M850 -20C930 70 810 160 950 230C1090 300 1310 180 1620 240"/>
    <path d="M580 120C700 220 560 330 740 420C920 510 1200 380 1620 440"/>
  </g>
  <!-- Far ridge (warm sage paper) -->
  <path d="M0 640C210 615 380 570 590 520C780 475 940 365 1140 330C1320 298 1460 340 1600 280V900H0V640Z" fill="#DCE5DC" filter="url(#paperShadow)"/>
  <!-- Layer 2 -->
  <path d="M0 685C250 660 440 600 660 545C860 495 1010 425 1210 390C1380 360 1490 395 1600 345V900H0V685Z" fill="#BBD0C2" filter="url(#paperShadow)"/>
  <!-- Layer 3 -->
  <path d="M0 730C280 700 500 645 730 585C930 532 1080 475 1280 445C1430 422 1520 450 1600 410V900H0V730Z" fill="#82B099" filter="url(#paperShadow)"/>
  <!-- Layer 4 (Jade) -->
  <path d="M0 770C320 740 560 690 800 630C1010 578 1160 525 1350 505C1470 492 1540 515 1600 485V900H0V770Z" fill="#16805C" filter="url(#paperShadow)"/>
  <!-- Teal valley river -->
  <path d="M360 880C560 810 740 760 950 715C1140 675 1360 640 1600 605V645C1360 680 1150 715 960 755C750 800 580 845 410 900H360V880Z" fill="url(#riverGrad)"/>
  <!-- Layer 5 (Deep Forest) -->
  <path d="M0 815C360 785 620 740 870 695C1090 655 1250 610 1440 595C1520 588 1565 605 1600 585V900H0V815Z" fill="#063F30" filter="url(#paperShadow)"/>
  <!-- Layer 6 (Foreground Deep Ink) -->
  <path d="M0 860C420 835 720 805 990 770C1210 742 1410 715 1600 695V900H0V860Z" fill="#092C22" filter="url(#paperShadow)"/>
</svg>`;
await sharp(Buffer.from(desktopTerrainSvg)).webp({ quality: 88 }).toFile('public/images/hero-terrain-desktop.webp');

// 4. footer-terrain-dark.webp (1600x420)
const footerTerrainSvg = `
<svg width="1600" height="420" viewBox="0 0 1600 420" xmlns="http://www.w3.org/2000/svg">
  <rect width="1600" height="420" fill="#092C22"/>
  <g stroke="#144A3A" stroke-width="1.2" fill="none" opacity="0.6">
    <path d="M0 120C320 80 540 160 860 100C1180 40 1380 120 1600 80"/>
    <path d="M0 180C360 140 600 220 920 155C1240 90 1420 175 1600 135"/>
  </g>
  <path d="M0 280C310 235 580 295 890 245C1190 195 1410 250 1600 210V420H0V280Z" fill="#063F30"/>
  <path d="M0 340C380 305 680 355 1020 315C1290 282 1470 320 1600 295V420H0V340Z" fill="#042219"/>
</svg>`;
await sharp(Buffer.from(footerTerrainSvg)).webp({ quality: 86 }).toFile('public/images/footer-terrain-dark.webp');

console.log('Generated visual assets in public/ and public/images/');
