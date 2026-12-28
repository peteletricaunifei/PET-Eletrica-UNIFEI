import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capaDoVideo } from './video.ts';

const capa = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

test('acha a capa nos dois formatos de link de vídeo', () => {
  assert.equal(capaDoVideo('https://www.youtube.com/watch?v=cx7ePDbIURE'), capa('cx7ePDbIURE'));
  assert.equal(capaDoVideo('https://youtu.be/-M88ZIh_-AM?t=10'), capa('-M88ZIh_-AM'));
});

test('playlist usa o vídeo indicado como capa', () => {
  assert.equal(capaDoVideo('https://www.youtube.com/playlist?list=abc', 'Xe5Wx53Pq9I'), capa('Xe5Wx53Pq9I'));
});

test('sem vídeo no link, não há capa', () => {
  for (const url of [
    'https://www.youtube.com/playlist?list=abc',
    'https://www.youtube.com/channel/UC5Fy4NlGFrNFvTqVKUNhrag',
    'https://outro-site.com/watch?v=cx7ePDbIURE',
    '/materiais/lista.pdf',
  ]) {
    assert.equal(capaDoVideo(url), null, url);
  }
});
