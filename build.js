// Bundles the site into one HTML file for publishing: node build.js
const fs = require('fs');
const path = require('path');

const r = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
const html = r('index.html');
const fonts = html.match(/<link rel="preconnect"[\s\S]*?display=swap" rel="stylesheet">/)[0];
const body = html.match(/<body>([\s\S]*?)<script src=/)[1];
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => r(m[1]));

fs.writeFileSync(path.join(__dirname, 'bedtime-stories.html'), `<title>Bedtime Stories</title>
<meta name="claude:viewport-fit-sides" content="cover">
${fonts}
<style>
${r('styles.css')}</style>
${body}<script>
${scripts.join('\n')}</script>
`);
console.log('built bedtime-stories.html');
