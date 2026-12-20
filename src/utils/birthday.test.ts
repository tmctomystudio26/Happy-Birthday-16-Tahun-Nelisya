import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateElapsedTime,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateQuizScore,
  isBalloonGameWon,
  resolveCatchEvent,
  buildMemoryDeck,
} from './birthday';

test('calculateElapsedTime counts real-time days accurately since 20 Desember 2010', () => {
  const start = '2010-12-20T00:00:00Z';
  const now = new Date('2026-12-20T03:04:05Z');
  const result = calculateElapsedTime(start, now);
  // 2010 to 2026 is 16 years with 4 leap years (2012, 2016, 2020, 2024): 16 * 365 + 4 = 5844 days
  assert.deepEqual(result, {
    days: '5844',
    hours: '03',
    mins: '04',
    secs: '05',
  });
});

test('calculateElapsedTime clamps negative duration to zero', () => {
  assert.deepEqual(calculateElapsedTime('2030-01-01T00:00:00Z', new Date('2026-01-01T00:00:00Z')), {
    days: '0000',
    hours: '00',
    mins: '00',
    secs: '00',
  });
});

test('buildWhatsAppUrl includes 16th birthday, Cimahi-Cilacap timeline, and self-hope sliders', () => {
  const answers = {
    ranges: { yakin: 90, semangat: 80, berani: 70, kuat: 100, konsisten: 80, siap16: 100 },
    wishShort: 'Juara kelas SMA',
    wishLong: 'Istiqomah di pesantren',
    cakeSummary: 'Matcha + Krim Putih (Sweet 16)',
  };
  const url = buildWhatsAppUrl(answers);
  assert.ok(url.startsWith('https://api.whatsapp.com/send?text='));
  const decoded = decodeURIComponent(buildWhatsAppMessage(answers));
  assert.match(decoded, /ke-16/);
  assert.match(decoded, /Cimahi, 20 Desember 2010 - Cilacap, 20 Desember 2026/);
  assert.match(decoded, /Keyakinan meraih cita-cita: 90%/);
  assert.match(decoded, /Semangat di pesantren & SMA: 80%/);
  assert.match(decoded, /Target utama usia 16: Juara kelas SMA/);
  assert.match(decoded, /Doa & harapan untuk diri sendiri: Istiqomah di pesantren/);
  assert.match(decoded, /Kue Impian ke-16: Matcha \+ Krim Putih \(Sweet 16\)/);
});

test('calculateQuizScore counts matching answers accurately', () => {
  assert.equal(calculateQuizScore([1, 0, 1, 1, 1], [1, 0, 1, 1, 1]), 5);
  assert.equal(calculateQuizScore([0, 0, 2, 1, 3], [1, 0, 1, 1, 1]), 2);
});

test('isBalloonGameWon triggers at target pops', () => {
  assert.equal(isBalloonGameWon(9, 10), false);
  assert.equal(isBalloonGameWon(10, 10), true);
});

test('resolveCatchEvent increments on treats and floors at zero on bad item', () => {
  assert.deepEqual(resolveCatchEvent(0, true, 8), { score: 0, won: false });
  assert.deepEqual(resolveCatchEvent(7, false, 8), { score: 8, won: true });
});

test('buildMemoryDeck duplicates each birthday pair and preserves unique ids', () => {
  const pairs = [
    { key: 'kue', emoji: '🎂', label: 'Kue' },
    { key: 'balon', emoji: '🎈', label: 'Balon' },
    { key: 'kado', emoji: '🎁', label: 'Kado' },
  ];
  const deck = buildMemoryDeck(pairs, () => 0.3);
  assert.equal(deck.length, 6);
  assert.equal(new Set(deck.map((c) => c.id)).size, 6);
  assert.equal(deck.filter((c) => c.pairKey === 'kue').length, 2);
  assert.equal(deck.filter((c) => c.pairKey === 'balon').length, 2);
  assert.equal(deck.filter((c) => c.pairKey === 'kado').length, 2);
});
