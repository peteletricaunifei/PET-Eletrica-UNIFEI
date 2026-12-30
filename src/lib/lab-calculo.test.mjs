// Testa o motor de cálculo do Lab Virtual, que vive dentro de src/lab/lab-virtual.html.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../lab/lab-virtual.html', import.meta.url), 'utf8');
const Core = new Function(`${html.split('<script id="core">')[1].split('</script>')[0]}; return Core;`)();

function bancada({ fonte = 30, ligada = true, chaves = [], ...resto } = {}) {
  const sw = {};
  Core.ELEMS.forEach((e) => (sw[e.id] = chaves.includes(e.id)));
  return {
    mode: 'ac1', f: 60, src: { 1: { v: fonte, on: ligada }, 2: { v: 0, on: false } },
    breaker: false, sw, rv: {}, wires: [], volts: [], clamps: [], watts: [], ...resto,
  };
}

// fonte E1 -> R1 -> L1 -> fonte E1
const serie = [
  { id: 1, a: 'bus.A.1', b: 'res1.a' },
  { id: 2, a: 'res1.b', b: 'ind1.a' },
  { id: 3, a: 'ind1.b', b: 'bus.B.1' },
];
const medidor = (red, black, ohm = false) => [{ id: 1, red, black, ohm }];

test('com os estágios desligados, o voltímetro em R1 marca zero', () => {
  for (const fonte of [30, 100]) {
    const r = Core.solve(bancada({ fonte, wires: serie, volts: medidor('res1.a', 'res1.b') }));
    assert.ok(r.volts[1].abs < 0.005, `${fonte} V na fonte: leu ${r.volts[1].abs} V`);
  }
});

test('com os estágios ligados, o voltímetro lê a queda no resistor', () => {
  const r = Core.solve(bancada({ chaves: ['res1', 'ind1'], wires: serie, volts: medidor('res1.a', 'res1.b') }));
  const esperado = (30 * 150) / Math.hypot(150, 2 * Math.PI * 60);
  assert.ok(Math.abs(r.volts[1].abs - esperado) < 0.02, `leu ${r.volts[1].abs} V`);
});

test('o voltímetro na fonte lê a tensão ajustada', () => {
  const r = Core.solve(bancada({ volts: medidor('bus.A.1', 'bus.B.1') }));
  assert.ok(Math.abs(r.volts[1].abs - 30) < 0.02, `leu ${r.volts[1].abs} V`);
});

test('o ohmímetro lê 150 ohms no estágio ligado e OL no desligado', () => {
  const volts = medidor('res1.a', 'res1.b', true);
  const ligado = Core.solve(bancada({ ligada: false, chaves: ['res1'], volts }));
  assert.ok(Math.abs(ligado.volts[1].R - 150) < 0.1, `leu ${ligado.volts[1].R}`);
  const aberto = Core.solve(bancada({ ligada: false, volts }));
  assert.equal(aberto.volts[1].R, Infinity);
});

test('os terminais da ventilação aceitam cabo e o voltímetro lê a fonte neles', () => {
  const wires = [
    { id: 1, a: 'bus.A.1', b: 'vent.a' },
    { id: 2, a: 'vent.b', b: 'bus.B.1' },
  ];
  const r = Core.solve(bancada({ wires, volts: medidor('vent.a', 'vent.b') }));
  assert.ok(Math.abs(r.volts[1].abs - 30) < 0.02, `leu ${r.volts[1].abs} V`);
});

test('o osciloscópio mostra dois períodos quando não há fase pequena a medir', () => {
  for (const graus of [0, 0.01, 15, 21.7, 90, 180]) {
    const e = Core.escalaOsc(graus, 60);
    assert.equal(e.zoom, false, `${graus}°`);
    assert.equal(e.vao, 720);
    assert.equal(e.ganho, 1);
    assert.ok(Math.abs(e.msDiv - 200 / 60) < 1e-9);
  }
});

test('com fase pequena a base de tempo amplia em passos 1-2-5 e a defasagem ocupa de 1,6 a 4 divisões', () => {
  for (const f of [10, 60, 400, 1000]) {
    for (const graus of [0.05, 0.3, 1, -1, 4, 10, 14.9]) {
      const e = Core.escalaOsc(graus, f), dt = Math.abs(graus) / 360 * 1000 / f;
      assert.equal(e.zoom, true, `${graus}° a ${f} Hz`);
      const mantissa = e.msDiv / 10 ** Math.floor(Math.log10(e.msDiv) + 1e-9);
      assert.ok([1, 2, 5].some((m) => Math.abs(m - mantissa) < 1e-6), `${e.msDiv} ms/div`);
      assert.ok(dt / e.msDiv > 1.59 && dt / e.msDiv <= 4.001, `${dt / e.msDiv} divisões`);
      assert.ok(Math.abs(e.vao - 10 * e.msDiv * f / 1000 * 360) < 1e-9);
      /* ganho vertical: as ondas continuam chegando à borda da tela */
      assert.ok(Math.abs(e.ganho * Math.sin((e.vao / 2) * Math.PI / 180) - 1) < 1e-9);
    }
  }
});

/* toques nos bornes com o wattímetro, na ordem ±I, I, ±V, V */
function wattimetro() {
  const q = { ip: null, in: null, vp: null, vn: null };
  let tirado = null;
  return {
    q,
    toca(j) {
      const passo = ['ip', 'in', 'vp', 'vn'].find((t) => !q[t]) ?? 'ip';
      const r = Core.toqueWatt(q, j, passo, tirado);
      if (r.tira) { q[r.tira] = null; tirado = j; } else { q[r.poe] = j; tirado = null; }
    },
  };
}

test('wattímetro: tocar de novo no borne tira o terminal que está nele', () => {
  const w = wattimetro();
  w.toca('A'); w.toca('A');
  assert.equal(w.q.ip, null);
  w.toca('A'); w.toca('B'); w.toca('B');
  assert.deepEqual(w.q, { ip: 'A', in: null, vp: null, vn: null });
});

test('wattímetro: o ±V entra no mesmo borne do ±I, e os dois saem um a um', () => {
  const w = wattimetro();
  w.toca('A'); w.toca('B'); w.toca('A');
  assert.equal(w.q.vp, 'A');
  w.toca('A');
  assert.deepEqual(w.q, { ip: 'A', in: 'B', vp: null, vn: null });
  w.toca('A');
  assert.deepEqual(w.q, { ip: null, in: 'B', vp: null, vn: null });
  w.toca('A'); w.toca('A');
  assert.deepEqual(w.q, { ip: 'A', in: 'B', vp: 'A', vn: null });
});

test('wattímetro: removido um terminal, o próximo toque é dele; removidos dois, vale a ordem', () => {
  const w = wattimetro();
  w.toca('A'); w.toca('B'); w.toca('A'); w.toca('C');
  w.toca('B');
  w.toca('D');
  assert.equal(w.q.in, 'D');
  w.toca('C'); w.toca('D');
  w.toca('E'); w.toca('F');
  assert.deepEqual(w.q, { ip: 'A', in: 'E', vp: 'A', vn: 'F' });
});

test('a seta do alicate segue a direção do fio no ponto onde ele está, mesmo com o fio puxado', () => {
  const a = { x: 100, y: 100 }, b = { x: 500, y: 100 };
  for (const c of [{ x: 300, y: 180 }, { x: 300, y: -200 }, { x: 40, y: 420 }, { x: 700, y: 260 }]) {
    const em = (t) => ({ x: (1 - t) ** 2 * a.x + 2 * t * (1 - t) * c.x + t * t * b.x, y: (1 - t) ** 2 * a.y + 2 * t * (1 - t) * c.y + t * t * b.y });
    for (const t of [0.1, 0.25, 0.5, 0.8, 0.95]) {
      const p = em(t - 1e-4), q = em(t + 1e-4);
      const real = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
      const erro = ((Core.anguloCurva(a, c, b, t) - real + 540) % 360) - 180;
      assert.ok(Math.abs(erro) < 0.1, `controle ${c.x},${c.y} em t=${t}: erro de ${erro.toFixed(1)}°`);
    }
  }
  /* curva degenerada (sem direção no ponto): vale a reta entre os bornes */
  assert.equal(Core.anguloCurva(a, a, b, 0), 0);
});

test('o botão giratório anda a partir de onde está, sem saltar para o ponto tocado', () => {
  // tocar na lateral e não mover não muda nada
  assert.equal(Core.girar(0.3, 90, 90), 0.3);
  // um quarto de volta vale 90 dos 270 graus do curso
  assert.ok(Math.abs(Core.girar(0.3, 90, 117) - 0.4) < 1e-9);
  // passar pelo ponto de baixo (180 → -180) não dá um pulo
  assert.ok(Math.abs(Core.girar(0.5, 179, -179) - (0.5 + 2 / 270)) < 1e-9);
  // o curso tem fim nos dois lados
  assert.equal(Core.girar(0.99, 0, 90), 1);
  assert.equal(Core.girar(0.01, 0, -90), 0);
});

test('Remover num borne tira primeiro as pontas; sem pontas, o último cabo ligado nele', () => {
  const wires = [
    { id: 1, a: 'bus.A.1', b: 'res1.a' },
    { id: 2, a: 'res1.a', b: 'ind1.a' },
  ];
  const comPonta = { wires, volts: medidor('res1.a', null), watts: [] };
  assert.deepEqual(Core.noBorne(comPonta, 'res1.a'), { pontas: true });
  const semPonta = { wires, volts: medidor(null, null), watts: [] };
  assert.deepEqual(Core.noBorne(semPonta, 'res1.a'), { cabo: 2 });
  assert.equal(Core.noBorne(semPonta, 'res2.a'), null);
});

test('montagem salva no navegador: texto estragado é ignorado', () => {
  assert.equal(Core.lerSalvo(null), null);
  assert.equal(Core.lerSalvo('{{'), null);
  assert.equal(Core.lerSalvo('{"v":99}'), null);
  assert.equal(Core.lerSalvo(JSON.stringify({ v: 1, mode: 'xx', atual: {} })), null);
  const boa = { v: 1, mode: 'dc', atual: { wires: [], volts: [], clamps: [], watts: [], sw: {}, src: {} } };
  assert.equal(Core.lerSalvo(JSON.stringify(boa)).mode, 'dc');
});

test('itens feitos das práticas voltam iguais depois de salvos', () => {
  const ui = {
    sticky: { 'ac1:rc': new Set([0, 2, 5]) },
    mem: { 'ac1:rc': { s: new Set([60, 120]) } },
    done: new Set(['dc:ohm']),
  };
  const salvo = JSON.parse(JSON.stringify(Core.guardarFeitos(ui)));
  assert.deepEqual(Core.lerFeitos(salvo), ui);
});

test('itens feitos: registro antigo ou estragado vira progresso vazio', () => {
  const vazio = { sticky: {}, mem: {}, done: new Set() };
  assert.deepEqual(Core.lerFeitos(undefined), vazio);
  assert.deepEqual(Core.lerFeitos({ itens: 3, medidos: ['x'], prontas: 'y' }), vazio);
  assert.deepEqual(Core.lerFeitos({ itens: { a: null }, medidos: { b: null } }), { sticky: { a: new Set() }, mem: { b: {} }, done: new Set() });
});

test('montagem salva: saem cabos e pontas em bornes que não existem', () => {
  const o = {
    wires: [{ id: 1, a: 'bus.A.1', b: 'res1.a' }, { id: 2, a: 'sumiu.a', b: 'res1.b' }],
    volts: medidor('sumiu.a', 'res1.a'),
    clamps: [{ id: 1, wire: 2 }, { id: 2, wire: 1 }],
    watts: [{ id: 1, ip: 'sumiu.a', in: 'res1.a', vp: null, vn: null }],
  };
  Core.limparMontagem(o, { 'bus.A.1': 1, 'res1.a': 1, 'res1.b': 1 });
  assert.deepEqual(o.wires.map((w) => w.id), [1]);
  assert.equal(o.volts[0].red, null);
  assert.equal(o.volts[0].black, 'res1.a');
  assert.deepEqual(o.clamps.map((c) => c.wire), [null, 1]);
  assert.equal(o.watts[0].ip, null);
});

/* Cabeças das pontas de medição (o que se vê e se arrasta) */
const cruza = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
const semCobrir = (pos) => {
  const l = Object.values(pos);
  for (let i = 0; i < l.length; i++)
    for (let j = i + 1; j < l.length; j++)
      for (const a of l[i].caixas)
        for (const b of l[j].caixas) assert.ok(!cruza(a, b), `cabeça ${i} cobre a ${j}: ${a} e ${b}`);
};
const R1 = { x: 300, y: 150 };
const R2 = { x: 336, y: 150 }; // borne vizinho, como na carga resistiva
const ponta = (key, p, par, lado, k = 0) => ({ key, opcoes: Core.opcoesPonta(p, par, lado, k, 3) });

test('vermelha em R1 e preta em R2 abrem para fora, sem uma cobrir a outra', () => {
  const pos = Core.arrumarCabecas([ponta('r', R1, R2, 1), ponta('b', R2, R1, -1)], []);
  assert.ok(pos.r.x < R1.x && pos.b.x > R2.x, `vermelha em ${pos.r.x}, preta em ${pos.b.x}`);
  semCobrir(pos);
});

test('o nome da ponta não sai pelo alto da bancada', () => {
  const alto = { x: 300, y: 30 };
  for (const o of Core.opcoesPonta(alto, null, 1, 2, 3)) for (const c of o.caixas) assert.ok(c[1] >= 0, `caixa em y=${c[1]}`);
});

test('dois voltímetros nos mesmos bornes não cobrem um ao outro', () => {
  const pos = Core.arrumarCabecas(
    [ponta('r1', R1, R2, 1, 0), ponta('b1', R2, R1, -1, 0), ponta('r2', R1, R2, 1, 1), ponta('b2', R2, R1, -1, 1)],
    [],
  );
  semCobrir(pos);
});

test('dois cabos do wattímetro no mesmo borne ficam com cabeças separadas', () => {
  const corpo = { x: 300, y: 230 };
  const pos = Core.arrumarCabecas(
    ['ip', 'vp'].map((key) => ({ key, opcoes: Core.opcoesCabo(R1, corpo) })),
    [],
  );
  semCobrir(pos);
});

/* Corpo do wattímetro: não pode tampar os terminais já colocados */
const corpoEm = (c) => Core.caixa(c.x, c.y, 27, 17);
const tampa = (c, p) => cruza(corpoEm(c), Core.caixa(p.x, p.y, 22));

test('com o ±I em cima e o I embaixo do resistor, o corpo sai de cima do terminal', () => {
  const ip = { x: 300, y: 150 }, saida = { x: 300, y: 230 };
  const c = Core.lugarCorpo([ip, saida], { x: 300, y: 230 }, []);
  for (const p of [ip, saida]) assert.ok(!tampa(c, p), `corpo em ${c.x},${c.y} tampa ${p.x},${p.y}`);
});

test('o corpo também não tampa os outros bornes e chaves quando há lugar', () => {
  const terminais = [{ x: 300, y: 150 }, { x: 336, y: 150 }];
  const bornes = [];
  for (let x = 228; x <= 480; x += 36) bornes.push(Core.caixa(x, 150, 13), Core.caixa(x, 230, 13));
  const c = Core.lugarCorpo(terminais, { x: 318, y: 190 }, bornes);
  for (const b of bornes) assert.ok(!cruza(corpoEm(c), b), `corpo em ${c.x},${c.y} tampa ${b}`);
});

test('sem nada por perto, o corpo fica onde era', () => {
  const c = Core.lugarCorpo([{ x: 300, y: 150 }], { x: 356, y: 250 }, []);
  assert.deepEqual([c.x, c.y], [356, 250]);
});
