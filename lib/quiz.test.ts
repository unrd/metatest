import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuizWhatsAppMessage,
  buildWhatsAppUrl,
  getConditionLabel,
  getJawLabel,
  recommendProtocol,
} from './quiz';

test('getJawLabel and getConditionLabel return clear Russian titles', () => {
  assert.equal(getJawLabel('upper'), 'Верхняя челюсть');
  assert.equal(getJawLabel('lower'), 'Нижняя челюсть');
  assert.equal(getJawLabel('both'), 'Обе челюсти');
  assert.equal(getConditionLabel('no-teeth'), 'Нет всех или почти всех зубов');
  assert.equal(
    getConditionLabel('loose-damaged'),
    'Зубы разрушены, шатаются или старые мосты'
  );
  assert.equal(getConditionLabel('removable-denture'), 'Ношу съёмный протез');
});

test('recommendProtocol maps lower edentulous jaw to All-on-4', () => {
  const rec = recommendProtocol('lower', 'no-teeth');
  assert.equal(rec.recommendedMethod, 'All-on-4');
  assert.match(rec.timeline, /2–3 дня/);
});

test('recommendProtocol maps both loose-damaged jaws to All-on-6', () => {
  const rec = recommendProtocol('both', 'loose-damaged');
  assert.equal(rec.recommendedMethod, 'All-on-6');
  assert.equal(rec.jawLabel, 'Обе челюсти');
});

test('recommendProtocol maps removable denture to All-on-4', () => {
  const rec = recommendProtocol('upper', 'removable-denture');
  assert.equal(rec.recommendedMethod, 'All-on-4');
  assert.match(rec.summary, /съёмный протез/i);
});

test('buildQuizWhatsAppMessage includes jaw, condition, and free chief consultation offer', () => {
  const msg = buildQuizWhatsAppMessage('both', 'removable-denture');
  assert.match(msg, /Обе челюсти/);
  assert.match(msg, /Ношу съёмный протез/);
  assert.match(msg, /бесплатную консультацию главного врача/i);
});

test('buildWhatsAppUrl strips formatting from digits and encodes Russian message', () => {
  const url = buildWhatsAppUrl('+7 (928) 045-10-94', 'Привет, МетаДент!');
  assert.equal(
    url,
    'https://wa.me/79280451094?text=%D0%9F%D1%80%D0%B8%D0%B2%D0%B5%D1%82%2C%20%D0%9C%D0%B5%D1%82%D0%B0%D0%94%D0%B5%D0%BD%D1%82!'
  );
});
