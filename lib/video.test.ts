import test from 'node:test';
import assert from 'node:assert/strict';
import {formatRussianAge, resolveVideoSource} from './video';

test('resolveVideoSource supports mp4, webm, mov and query strings', () => {
  assert.deepEqual(resolveVideoSource('https://cdn.example.com/reviews/patimat.mp4?v=2#t=1'), {
    url: 'https://cdn.example.com/reviews/patimat.mp4?v=2#t=1',
    mimeType: 'video/mp4',
    extension: 'mp4',
  });

  assert.deepEqual(resolveVideoSource('/assets/videos/shamil.WEBM'), {
    url: '/assets/videos/shamil.WEBM',
    mimeType: 'video/webm',
    extension: 'webm',
  });

  assert.deepEqual(resolveVideoSource('https://cdn.example.com/clip.mov'), {
    url: 'https://cdn.example.com/clip.mov',
    mimeType: 'video/quicktime',
    extension: 'mov',
  });
});

test('resolveVideoSource allows extensionless streaming endpoints and rejects unsafe/non-video URLs', () => {
  assert.deepEqual(resolveVideoSource('https://storage.example.com/stream/abc123'), {
    url: 'https://storage.example.com/stream/abc123',
    mimeType: undefined,
    extension: null,
  });

  assert.equal(resolveVideoSource(''), null);
  assert.equal(resolveVideoSource(undefined), null);
  assert.equal(resolveVideoSource('javascript:alert(1)'), null);
  assert.equal(resolveVideoSource('//evil.example.com/video.mp4'), null);
  assert.equal(resolveVideoSource('https://cdn.example.com/photo.jpg'), null);
});

test('formatRussianAge formats Russian declensions properly', () => {
  assert.equal(formatRussianAge(48), '48 лет');
  assert.equal(formatRussianAge(51), '51 год');
  assert.equal(formatRussianAge(52), '52 года');
  assert.equal(formatRussianAge(14), '14 лет');
  assert.equal(formatRussianAge(63), '63 года');
});
