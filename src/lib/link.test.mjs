import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linkValido } from './link.ts';

test('aceita endereço completo da internet', () => {
  assert.equal(linkValido('https://drive.google.com/drive/folders/abc'), true);
});

test('aceita arquivo guardado em public/materiais', () => {
  assert.equal(linkValido('/materiais/lista-1.pdf'), true);
});

test('recusa texto que não é endereço', () => {
  for (const valor of ['', 'lista-1.pdf', 'materiais/lista-1.pdf', '//outro-site.com/x', 'javascript:alert(1)']) {
    assert.equal(linkValido(valor), false, valor);
  }
});
