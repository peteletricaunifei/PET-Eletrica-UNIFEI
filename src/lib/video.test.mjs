import { test } from 'node:test';
import assert from 'node:assert/strict';
import { codigoDoVideo } from './video.ts';


test('acha o código nos dois formatos de link de vídeo', () => {
  assert.equal(codigoDoVideo('https://www.youtube.com/watch?v=cx7ePDbIURE'), 'cx7ePDbIURE');
  assert.equal(codigoDoVideo('https://youtu.be/-M88ZIh_-AM?t=10'), '-M88ZIh_-AM');
});

test('playlist usa o vídeo indicado como capa', () => {
  assert.equal(codigoDoVideo('https://www.youtube.com/playlist?list=abc', 'Xe5Wx53Pq9I'), 'Xe5Wx53Pq9I');
});

test('sem vídeo no link, não há código', () => {
  for (const url of [
    'https://www.youtube.com/playlist?list=abc',
    'https://www.youtube.com/channel/UC5Fy4NlGFrNFvTqVKUNhrag',
    'https://outro-site.com/watch?v=cx7ePDbIURE',
    '/materiais/lista.pdf',
  ]) {
    assert.equal(codigoDoVideo(url), null, url);
  }
});
