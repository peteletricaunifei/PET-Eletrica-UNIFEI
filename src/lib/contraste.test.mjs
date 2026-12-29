// Garante que o cinza dos textos pequenos tem contraste suficiente (WCAG 2.2 AA: 4,5:1).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../styles/global.css', import.meta.url), 'utf8');
const cor = (nome) => css.match(new RegExp(`--${nome}:\\s*(#[0-9a-fA-F]{6})`))[1];
const luz = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => {
  const [claro, escuro] = [luz(a), luz(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (escuro + 0.05);
};

test('o cinza de texto pequeno passa de 4,5:1 sobre os fundos claros', () => {
  const fundos = ['paper', 'paper-2', ...[...css.matchAll(/--([\w-]*yellow[\w-]*(?:soft|tint|pale)[\w-]*):\s*#/g)].map((m) => m[1])];
  for (const fundo of fundos) {
    const c = contraste(cor('ink-3'), cor(fundo));
    assert.ok(c >= 4.5, `--ink-3 sobre --${fundo}: ${c.toFixed(2)}:1`);
  }
});

test('o contorno do teclado aparece (3:1) sobre fundos claros, azul-marinho e amarelo', () => {
  for (const fundo of ['paper', 'paper-2', 'yellow-soft', 'navy', 'navy-deep', 'yellow']) {
    const c = contraste(cor('foco'), cor(fundo));
    assert.ok(c >= 3, `--foco sobre --${fundo}: ${c.toFixed(2)}:1`);
  }
});
