#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const css = fs.readFileSync(path.join(root, 'src', 'aypause.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'src', 'aypause.js'), 'utf8');

const banner = `/*! AyPause v${pkg.version} | MIT License | https://github.com/aydevix/aypause */\n`;
const safeCss = css.replace(/<\/script/gi, '<\\/script');
const inject =
  '(function(){var s=document.createElement("style");' +
  `s.textContent=${JSON.stringify(safeCss)};` +
  'document.head.appendChild(s);})();\n';

fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'aypause.js'), banner + inject + js);
console.log(`built dist/aypause.js (v${pkg.version})`);
