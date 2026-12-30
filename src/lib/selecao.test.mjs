import assert from 'node:assert/strict';
import { test } from 'node:test';
import { estadoSelecao, periodo } from './selecao.ts';

const ps = { aberto: true, inicio: '2026-08-03', fim: '2026-08-11' };
const em = (quando) => estadoSelecao(ps, Date.parse(quando));

test('a seleção muda de estado sozinha pelas datas', () => {
  assert.equal(em('2026-08-02T23:59:00-03:00'), 'breve');
  assert.equal(em('2026-08-03T00:00:00-03:00'), 'inscricoes');
  assert.equal(em('2026-08-11T23:59:00-03:00'), 'inscricoes');
  assert.equal(em('2026-08-12T00:00:00-03:00'), 'andamento');
});

test('sem edital no ar, nada aparece, mesmo dentro do prazo', () => {
  assert.equal(estadoSelecao({ ...ps, aberto: false }, Date.parse('2026-08-05T12:00:00-03:00')), 'fechado');
});

test('data mal escrita para a publicação com uma mensagem clara', () => {
  assert.throws(() => estadoSelecao({ ...ps, fim: '11/08/2026' }), /formato 2027-08-03/);
  assert.throws(() => estadoSelecao({ ...ps, fim: '2026-08-01' }), /fim depois do início/);
});

test('o período de inscrição sai curto quando é o mesmo mês', () => {
  assert.equal(periodo('2026-08-03', '2026-08-11'), '03 a 11/08/2026');
  assert.equal(periodo('2027-07-28', '2027-08-05'), '28/07/2027 a 05/08/2027');
});
