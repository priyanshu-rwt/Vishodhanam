const fs = require('fs');

const content = fs.readFileSync('serinic/index-2.html', 'utf8');
const lines = content.split('\n');
console.log('--- SECTIONS IN INDEX-2.HTML ---');
lines.forEach((line, idx) => {
  if (line.includes('<!-- Start') || line.includes('<!-- start') || line.includes('<section') || (line.includes('<div class="') && (line.includes('-section') || line.includes('-area')))) {
    console.log(`${idx + 1}: ${line.trim()}`);
  }
});
