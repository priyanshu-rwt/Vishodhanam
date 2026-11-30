const fs = require('fs');

const html = fs.readFileSync('serinic/index-2.html', 'utf8');

// Let's print out lines around each section
const sections = [
  { name: 'HEADER', start: 41, end: 112 },
  { name: 'HERO', start: 175, end: 236 },
  { name: 'BRAND', start: 240, end: 352 },
  { name: 'ABOUT', start: 357, end: 435 },
  { name: 'PROJECT', start: 440, end: 507 },
  { name: 'SERVICE', start: 512, end: 602 },
  { name: 'AWARDS', start: 607, end: 657 },
  { name: 'PROCESS', start: 662, end: 721 },
  { name: 'WORK_HISTORY', start: 727, end: 835 },
  { name: 'FAQ_MAP', start: 841, end: 904 },
  { name: 'BLOG', start: 909, end: 996 },
  { name: 'FOOTER', start: 1000, end: 1096 }
];

const lines = html.split('\n');

sections.forEach(s => {
  console.log(`\n=================== ${s.name} (Lines ${s.start}-${s.end}) ===================`);
  console.log(lines.slice(s.start - 1, s.end).join('\n'));
});
