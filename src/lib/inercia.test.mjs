import test from 'node:test';
import assert from 'node:assert/strict';
import { distancia, embalo, mola, passoDeRoda, resposta } from './inercia.ts';

const rolar = (cliques, intervalo) => {
  let f = 0;
  let total = 0;
  for (let i = 0; i < cliques; i++) {
    f = embalo(f, i ? intervalo : Infinity);
    total += distancia(100, f);
  }
  return { f, total };
};

test('devagar, cada clique da roda anda a distância normal', () => {
  assert.deepEqual(rolar(5, 200), { f: 0, total: 500 });
});

test('o último giro lento não zera o embalo', () => {
  const { f } = rolar(10, 30);
  const depois = embalo(f, 200);
  assert.ok(depois > f * 0.6 && depois < f);
  assert.ok(embalo(f, 16, false) < f && embalo(f, 16, false) > f * 0.9);
});

test('rápido, a página ganha embalo e anda mais, com limite', () => {
  const { f, total } = rolar(20, 30);
  assert.ok(f > 0.8 && f <= 1);
  assert.ok(total > 2800 && total <= 4000);
});

for (const [nome, forca, quadroMs] of [['clique isolado', 0, 16], ['embalo máximo', 1, 16], ['tela lenta', 1, 64]]) {
  test(`${nome}: chega ao alvo sem voltar nem passar do ponto`, () => {
    let p = 0;
    let v = 0;
    let t = 0;
    while (Math.abs(1000 - p) > 0.5) {
      const antes = p;
      ({ posicao: p, velocidade: v } = mola(p, v, 1000, resposta(forca), quadroMs / 1000));
      assert.ok(p >= antes && p <= 1000.001);
      t += quadroMs;
      assert.ok(t < 4000);
    }
  });
}

test('reconhece a roda do mouse com qualquer ampliação de tela', () => {
  for (const passo of [80, 100, 120, 125, 150, 66.67]) {
    for (const vezes of [1, 2, 3]) assert.ok(passoDeRoda(-passo * vezes, passo));
  }
  for (const delta of [67, 83, 91, 77, 60.5]) assert.ok(!passoDeRoda(delta, 50));
});

test('chegar rápido perto do alvo não passa do ponto', () => {
  let p = 990;
  let v = 4000;
  for (let i = 0; i < 60; i++) {
    ({ posicao: p, velocidade: v } = mola(p, v, 1000, resposta(1), 0.016));
    assert.ok(p <= 1000.001);
  }
});
