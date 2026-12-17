import assert from 'node:assert/strict';
import test from 'node:test';
import { ACCESSORY_NAMES, ACCESSORY_SLOTS, BADGE_NAMES, KINDS, MOODS, NAV_ITEMS, REMINDER_HOURS, SOS_CONTACTS, TIPS, wornList } from '../src/constants.js';
import { formatCountdown, msUntilNextMidnight } from '../src/lib/time.js';
import { initial, isValidEmail, n, today } from '../src/lib/utils.js';
import { QUIZ_BANK, QUIZ_TOPICS, dailyQuiz } from '../seed-quiz.js';

test('format angka memakai locale Indonesia', () => {
  assert.equal(n(0), '0');
  assert.equal(n(1234), '1.234');
  assert.equal(n(1000000), '1.000.000');
});

test('tanggal lokal memakai format en-CA', () => {
  assert.match(today(), /^\d{4}-\d{2}-\d{2}$/);
});

test('validasi email hanya butuh karakter @', () => {
  assert.equal(isValidEmail('moodchi@example.com'), true);
  assert.equal(isValidEmail('  a@b  '), true);
  assert.equal(isValidEmail('tanpa-at'), false);
  assert.equal(isValidEmail(''), false);
  assert.equal(isValidEmail(null), false);
});

test('inisial avatar aman untuk nama kosong', () => {
  assert.equal(initial('mika'), 'M');
  assert.equal(initial('  mochi '), 'M');
  assert.equal(initial(''), '?');
  assert.equal(initial(null), '?');
});

test('konstanta fitur lengkap dan konsisten', () => {
  assert.deepEqual(KINDS, ['kucing', 'anjing', 'hamster', 'gecko']);
  assert.equal(MOODS.length, 6);
  assert.equal(TIPS.length, MOODS.length);
  assert.deepEqual(NAV_ITEMS, ['Beranda', 'To-do', 'Quiz', 'Teman', 'Badge', 'Toko']);
  assert.equal(BADGE_NAMES.length, 6);
  assert.equal(ACCESSORY_NAMES.length, 8);
  assert.deepEqual(ACCESSORY_SLOTS, ['head', 'face', 'face', 'head', 'head', 'head', 'back', 'neck']);
  assert.deepEqual(wornList('3,2'), [2, 3]);
  assert.deepEqual(wornList('1,1,9'), [1]);
  assert.deepEqual(wornList(''), []);
  assert.deepEqual(REMINDER_HOURS, [8, 10, 12, 15, 20]);
  assert.ok(SOS_CONTACTS.every(contact => contact.length === 3));
});

test('countdown reset quiz menghitung sampai tengah malam', () => {
  assert.equal(msUntilNextMidnight(new Date(2026, 0, 1, 23, 59, 30)), 30000);
  assert.equal(formatCountdown(30000), '00:00:30');
  assert.equal(formatCountdown(3661000), '01:01:01');
  assert.equal(formatCountdown(0), '00:00:00');
});

test('bank quiz berisi lebih dari 100 soal yang valid', () => {
  assert.ok(QUIZ_BANK.length > 100);
  assert.equal(new Set(QUIZ_BANK.map(question => question.q)).size, QUIZ_BANK.length);
  assert.ok(QUIZ_BANK.every(question => question.topic && question.e && question.o.length === 3));
  assert.ok(QUIZ_BANK.every(question => Number.isInteger(question.a) && question.a >= 0 && question.a < question.o.length));
  assert.ok(QUIZ_BANK.every(question => new Set(question.o).size === 3));
  assert.ok(QUIZ_TOPICS.every(topic => QUIZ_BANK.filter(question => question.topic === topic.id).length >= 3));
});

test('quiz harian deterministik dan memilih tiga soal berbeda', () => {
  const first = dailyQuiz('2026-12-13');
  const same = dailyQuiz('2026-12-13');
  assert.deepEqual(first, same);
  assert.equal(first.s.length, 3);
  assert.equal(new Set(first.s.map(question => question.q)).size, 3);
  assert.ok(first.s.every(question => question.o.length === 3 && question.a >= 0 && question.a < 3));
  assert.notEqual(first.t, dailyQuiz('2026-12-14').t);
});
