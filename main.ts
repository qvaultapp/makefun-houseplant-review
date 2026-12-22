// Houseplant performance review: one line, nothing else.
const fs = require('fs');
const path = require('path');
const sentence = "Performance review: you water me like a rumour, rotate me never, then tell guests I'm 'thriving' — I'm not thriving, I'm hostage with leaves.";
function writeSentence(text) {
  if (!text || text !== text.trim()) throw new Error('sentence must be non-empty with no stray padding');
  if (text.length > 160) throw new Error('sentence over 160 characters');
  if (text.includes('\n') || text.includes('\r')) throw new Error('sentence must be one line');
  if (!text.endsWith('.')) throw new Error('sentence must end with a full stop');
  const dir = process.env.OUTPUT_DIR || '/output';
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'entry.txt'), text, 'utf8');
    fs.writeFileSync(path.join(dir, 'output.txt'), text, 'utf8');
    return dir;
  } catch (err) {
    const fallback = path.join(process.cwd(), 'output');
    fs.mkdirSync(fallback, { recursive: true });
    fs.writeFileSync(path.join(fallback, 'entry.txt'), text, 'utf8');
    fs.writeFileSync(path.join(fallback, 'output.txt'), text, 'utf8');
    return fallback;
  }
}
const dir = writeSentence(sentence);
console.log(`entry written to ${dir} (${sentence.length} characters)`);
