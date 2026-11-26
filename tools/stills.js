// Renders stills for review: every set (with props), and a model sheet of a cast in every expression.
// usage: node tools/stills.js outDir [bible.json]
const fs = require('fs'); const path = require('path');
global.window = {};
require('../lib/rig.js'); require('../lib/sets.js');
const R = window.Rig, S = window.Sets;
const out = process.argv[2] || 'stills'; fs.mkdirSync(out, { recursive: true });
const bible = process.argv[3] ? JSON.parse(fs.readFileSync(process.argv[3], 'utf8')) : null;
const fonts = fs.readFileSync(path.join(__dirname, '../lib/fonts.css'), 'utf8').replace(/url\((['"]?)\.\.\/assets/g, 'url($1' + path.resolve(__dirname, '../assets'));
const wrap = (w, h, body, vb) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb || `0 0 ${w} ${h}`}"><style>${fonts}</style>${body}</svg>`;
const person = (p, x, sc, st) => `<g transform="translate(${x} ${S.FLOOR}) scale(${sc || 0.52})">${R.draw(p, st || {})}</g>`;
const demo = [{ body: 'm', skin: 3, hair: 'short', hairColor: 'dark', top: 'button', topColor: '#1f2d4f', bottom: 'pants', bottomColor: '#3b3f4a', acc: 'apron', accColor: '#8a5a3c' },
  { body: 'f', skin: 1, hair: 'ponytail', hairColor: 'auburn', top: 'polo', topColor: '#d4a72c', bottom: 'jeans', bottomColor: '#3b5a99' }];
const sets = bible ? Object.entries(bible.sets).map(([k, v]) => [k, v.type, v.opts || {}]) :
  [['lockshop', 'lockshop', { sign: 'GREEN & SONS LOCKS' }], ['frontdoor', 'frontdoor', { number: '42' }], ['frontdoor_night', 'frontdoor', { number: '42', night: true }], ['street', 'street', { sign: 'GREEN & SONS LOCKS', accent: '#1f2d4f' }], ['living', 'living', {}], ['garage', 'garage', {}], ['studio', 'blank', {}]];
for (const [name, type, opts] of sets) {
  let body = S.SETS[type](opts);
  if (type === 'street') body += `<g transform="translate(860 1640)">${S.PROPS.van({ text: 'LOCKSMITH' })}</g>`;
  if (type === 'basement') body += `<g transform="translate(700 1440) scale(0.8)">${S.PROPS.vault({})}</g>`;
  if (type === 'garage') body += `<g transform="translate(250 1520)">${S.PROPS.safe({})}</g><g transform="translate(850 1200)">${S.PROPS.toolbox({})}</g>`;
  const cast = bible ? bible.characters.slice(0, 2).map((c) => c.params) : demo;
  body += person(cast[0], 360, 0.52, { expr: 'happy', pose: 'explain' }) + person(cast[1] || cast[0], 720, 0.52, { expr: 'thinking', pose: 'hips' });
  fs.writeFileSync(path.join(out, 'set_' + name + '.svg'), wrap(1080, 1920, body));
}
// props sheet
const props = Object.keys(S.PROPS); let pb = '<rect width="1600" height="1400" fill="#f4ead5"/>';
props.forEach((k, i) => { const x = 130 + (i % 8) * 190, y = 300 + Math.floor(i / 8) * 280; try { pb += `<g transform="translate(${x} ${y}) scale(0.38)">${S.PROPS[k]({})}</g>`; } catch (e) {} pb += `<text x="${x}" y="${y + 40}" text-anchor="middle" font-family="Oswald" font-size="22">${k}</text>`; });
fs.writeFileSync(path.join(out, 'props.svg'), wrap(1600, 1400, pb));
// model sheet: each character in every expression
if (bible) for (const c of bible.characters) {
  const ex = Object.keys(R.EXPR); let b = '<rect width="1800" height="1100" fill="#f4ead5"/>';
  b += `<text x="40" y="44" font-family="Archivo Black" font-size="34">${S.esc(c.name)}  ·  ${S.esc(c.description || '')}</text>`;
  ex.forEach((e, i) => { const x = 110 + (i % 7) * 250, y = 620 + Math.floor(i / 7) * 520; b += `<g transform="translate(${x} ${y}) scale(0.55)">${R.draw(c.params, { expr: e, pose: 'idle' })}</g><text x="${x}" y="${y + 40}" text-anchor="middle" font-family="Oswald" font-size="26">${e}</text>`; });
  fs.writeFileSync(path.join(out, 'model_' + c.id + '.svg'), wrap(1800, 1180, b));
}
console.log('stills written to ' + out);
