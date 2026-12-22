// Run with node tools/externalize_imgs.js after adding lessons.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '..');
const index = path.join(root, 'index.html');
const before = fs.readFileSync(index, 'utf8');
const pattern = /(\bsrc\s*=\s*)(\\?["'])data:image\/(webp|png|jpeg|gif);base64,([A-Za-z0-9+/=]{2000,})\2/gi;
let changed = 0, created = 0;
fs.mkdirSync(path.join(root, 'img/x'), {recursive:true});
const after = before.replace(pattern, (all, attr, quote, ext, data, offset) => {
  if (offset && !/\s|</.test(before[offset-1])) return all;
  const bytes = Buffer.from(data, 'base64');
  if (bytes.toString('base64').replace(/=+$/, '') !== data.replace(/=+$/, ''))
    throw new Error('Invalid base64 at ' + offset);
  const hash = createHash('sha1').update(bytes).digest('hex').slice(0,12);
  const src = 'img/x/' + hash + '.' + ext.toLowerCase();
  const file = path.join(root, src);
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, bytes, {flag:'wx'});
    created++;
  } else if (!fs.readFileSync(file).equals(bytes)) {
    throw new Error('Image content mismatch: ' + src);
  }
  changed++;
  return attr + quote + src + quote;
});
if (changed) fs.writeFileSync(index, after);
console.log('src 교체', changed, '새 파일', created, '감소 바이트', Buffer.byteLength(before)-Buffer.byteLength(after));
