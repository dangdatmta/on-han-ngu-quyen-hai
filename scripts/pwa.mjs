import { readFile, writeFile } from 'node:fs/promises';

const path = 'dist/index.html';
const html = await readFile(path, 'utf8');
if (!html.includes('</head>')) throw new Error('Expo export is missing the HTML head');
await writeFile(path, html
  .replace('<html lang="en">', '<html lang="vi">')
  .replace(/<title>.*?<\/title>/, '<title>Ôn Hán ngữ</title>')
  .replace('</head>', `
    <link rel="manifest" href="/manifest.json">
    <link rel="apple-touch-icon" href="/icon-192.png">
    <link rel="icon" type="image/png" href="/icon-192.png">
    <meta name="theme-color" content="#153e33">
    <meta name="apple-mobile-web-app-capable" content="yes">
  </head>`));
