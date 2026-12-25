// Ship one portable HTML file. No network, bundler or external assets required.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name => fs.readFileSync(path.join(__dirname,'src',name),'utf8');
const sections = [
  'elements','audio','tallies','hud','round','secrets','jail','controls','puzzles',
  'hints','actions','travel','simulation','art','interiors','winter','sleigh','scenes','ending',
  'markers','gift','credits','overture','intro','loop'
];
const body = sections.map(name => '// ' + name + '\n' + read(name+'.js')).join('\n');
const script = '(() => {\n"use strict";\n' + body + '\n})();';
new vm.Script(script);
const art = fs.readFileSync(path.join(__dirname,'src','cover.webp'));
if(art.toString('ascii',8,12)!=='WEBP')throw Error('Missing WebP cover');
const opening = fs.readFileSync(path.join(__dirname,'src','opening.mp3'));
if(opening.toString('ascii',0,3)!=='ID3') throw Error('Missing opening soundtrack');
const html = read('shell.html')
  .replace('OPENING_MP3', () => opening.toString('base64'))
  .replace('COVER_WEBP', () => art.toString('base64'))
  .replace('/* STYLES */', () => ['game','layout','jail','sleigh','intro','credits'].map(n=>read(n+'.css')).join('\n'))
  .replace('/* GAME */', () => script);
const dir = path.join(__dirname,'public');
fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(path.join(dir,'index.html'),html);
