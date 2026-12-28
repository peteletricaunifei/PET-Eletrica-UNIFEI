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
