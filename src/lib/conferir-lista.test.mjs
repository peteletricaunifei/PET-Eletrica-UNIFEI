import { test } from 'node:test';
import assert from 'node:assert/strict';
import { conferirLista } from './conferir-lista.ts';

const bloco = (id, nome) => `- id: ${id}\n  nome: ${nome}\n`;

test('lê uma lista correta', () => {
  assert.equal(conferirLista(bloco('a', 'Ana') + bloco('b', 'Beto'), 'x.yaml').length, 2);
});

test('espaço fora do lugar para a montagem e aponta a linha', () => {
  assert.throws(() => conferirLista(' ' + bloco('a', 'Ana') + bloco('b', 'Beto'), 'x.yaml'), /x\.yaml.*perto da linha \d+/);
  assert.throws(() => conferirLista('- id: a\n nome: Ana\n   curso: X\n', 'x.yaml'), /x\.yaml/);
});

test('id repetido é recusado', () => {
  assert.throws(() => conferirLista(bloco('a', 'Ana') + bloco('a', 'Beto'), 'x.yaml'), /"a" aparece em mais de um bloco/);
});

test('bloco sem id é recusado, dizendo qual é', () => {
  assert.throws(() => conferirLista(bloco('a', 'Ana') + '- nome: Beto\n', 'x.yaml'), /2º bloco \(Beto\)/);
});

test('lista vazia só é aceita quando não é obrigatória', () => {
  assert.deepEqual(conferirLista('# só comentários\n', 'x.yaml'), []);
  assert.throws(() => conferirLista('# só comentários\n', 'x.yaml', { obrigatoria: true }), /vazia/);
});
