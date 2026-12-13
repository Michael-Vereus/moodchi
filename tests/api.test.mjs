import assert from 'node:assert/strict';
import test from 'node:test';
import { today } from '../src/lib/utils.js';
import { startServer } from './server.mjs';

test('API moodchi', async t => {
  const server = await startServer();
  const db = server.db();
  const call = async (token, action, body = {}) => {
    const response = await fetch(`${server.url}/api/${action}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: token || '' },
      body: JSON.stringify({ ...body, d: today() }),
    });
    return { status: response.status, ...(await response.json()) };
  };
  try {
    let aToken;
    let aUser;
    let aId;
    let bToken;
    let bUser;
    let bId;

    await t.test('registrasi, login, dan validasi sesi', async () => {
      let out = await call('', 'register', { name: 'Api Satu', email: 'api1@example.com', password: 'short' });
      assert.equal(out.status, 400);
      assert.match(out.error, /sandi minimal 8/i);

      out = await call('', 'register', { name: 'Api Satu', email: 'api1@example.com', password: 'password123' });
      assert.equal(out.status, 200);
      assert.ok(out.token);
      assert.equal(out.user.name, 'Api Satu');
      assert.equal(out.user.kind, null);
      aUser = out.user;
      aId = db.prepare('select id from users where email=?').get('api1@example.com').id;

      out = await call('', 'register', { name: 'Api Satu', email: 'api1@example.com', password: 'password123' });
      assert.equal(out.status, 400);
      assert.match(out.error, /sudah terdaftar/i);

      out = await call('', 'login', { email: 'api1@example.com', password: 'salahbanget' });
      assert.equal(out.status, 400);
      assert.match(out.error, /email atau kata sandi salah/i);

      out = await call('', 'login', { email: 'api1@example.com', password: 'password123' });
      assert.equal(out.status, 200);
      aToken = out.token;

      out = await call('', 'state');
      assert.equal(out.status, 401);
      assert.match(out.error, /silakan masuk/i);

      out = await call(aToken, 'aksi-aneh');
      assert.equal(out.status, 400);
      assert.match(out.error, /tidak dikenal/i);
    });

    await t.test('pet, mood, ask, dan to-do', async () => {
      let out = await call(aToken, 'pet', { kind: 'hamster', pet: 'ApiPet' });
      assert.equal(out.status, 200);
      assert.equal(out.user.kind, 'hamster');
      assert.equal(out.user.pet, 'ApiPet');

      out = await call(aToken, 'mood', { mood: 'Senang' });
      assert.equal(out.status, 200);
      assert.equal(out.user.mood, 'Senang');
      assert.equal(out.user.needMood, false);

      out = await call(aToken, 'add', { text: '   ' });
      assert.equal(out.status, 200);
      assert.equal(out.user.todos.length, 0);

      out = await call(aToken, 'add', { text: ' Minum air ' });
      assert.equal(out.status, 200);
      assert.equal(out.user.todos.length, 1);
      assert.equal(out.user.todos[0].text, 'Minum air');

      const todoId = out.user.todos[0].id;
      out = await call(aToken, 'check', { id: todoId });
      assert.equal(out.status, 200);
      assert.equal(out.user.total, 2);
      assert.equal(out.user.todos[0].done, today());
      assert.equal(out.user.todos[0].paid, 1);

      out = await call(aToken, 'check', { id: todoId });
      assert.equal(out.status, 200);
      assert.equal(out.user.todos[0].done, null);

      out = await call(aToken, 'check', { id: todoId });
      assert.equal(out.status, 200);
      assert.equal(out.user.total, 2);
      assert.equal(out.user.todos[0].paid, 1);

      out = await call(aToken, 'check', { id: 999999 });
      assert.equal(out.status, 200);
      assert.equal(out.user.total, 2);

      out = await call(aToken, 'ask');
      assert.equal(out.status, 200);
    });

    await t.test('quiz harian dan riwayat poin', async () => {
      let out = await call(aToken, 'quiz');
      assert.equal(out.status, 200);
      assert.equal(out.user.done, true);
      assert.equal(out.user.total, 102);
      assert.equal(out.user.streak, 1);
      assert.equal(out.user.quiz.s.length, 3);
      assert.ok(out.user.quiz.t);

      out = await call(aToken, 'quiz');
      assert.equal(out.status, 200);
      assert.equal(out.user.total, 102);

      out = await call(aToken, 'state');
      assert.equal(out.user.log.length, 2);
      assert.equal(out.user.log[0].note, 'Daily Quiz');
      assert.equal(out.user.log[0].pts, 100);
    });

    await t.test('profil, foto, dan verifikasi sandi', async () => {
      let out = await call(aToken, 'profile', { name: '   ' });
      assert.equal(out.status, 400);
      assert.match(out.error, /nama tidak boleh kosong/i);

      out = await call(aToken, 'profile', { name: 'x'.repeat(41) });
      assert.equal(out.status, 400);
      assert.match(out.error, /maksimal 40/i);

      out = await call(aToken, 'profile', { name: 'Api Satu', photo: 'bukan-foto' });
      assert.equal(out.status, 400);
      assert.match(out.error, /foto tidak didukung/i);

      out = await call(aToken, 'profile', { name: 'Api Satu Baru', photo: 'data:image/png;base64,AAAA' });
      assert.equal(out.status, 200);
      assert.equal(out.user.name, 'Api Satu Baru');
      assert.match(out.user.photo, /^data:image\/png;base64,/);

      out = await call(aToken, 'verify', { password: 'salah' });
      assert.equal(out.status, 400);
      assert.match(out.error, /kata sandi salah/i);

      out = await call(aToken, 'verify', { password: 'password123' });
      assert.equal(out.status, 200);
    });

    await t.test('pertemanan, terima, dan revive', async () => {
      let out = await call('', 'register', { name: 'Api Dua', email: 'api2@example.com', password: 'password123' });
      assert.equal(out.status, 200);
      bToken = out.token;
      bUser = out.user;
      bId = db.prepare('select id from users where email=?').get('api2@example.com').id;

      out = await call(bToken, 'pet', { kind: 'anjing', pet: 'PetDua' });
      assert.equal(out.status, 200);

      out = await call(aToken, 'friend', { q: bUser.code });
      assert.equal(out.status, 200);
      assert.equal(out.user.friends.length, 1);
      assert.equal(out.user.friends[0].ok, 0);
      assert.equal(out.user.friends[0].incoming, false);

      out = await call(aToken, 'friend', { q: aUser.code });
      assert.equal(out.status, 400);
      assert.match(out.error, /teman tidak ditemukan/i);

      out = await call(aToken, 'friend', { q: 'TIDAKADA' });
      assert.equal(out.status, 400);

      out = await call(bToken, 'state');
      const incoming = out.user.friends.find(friend => friend.id === aId);
      assert.ok(incoming);
      assert.equal(incoming.incoming, true);

      out = await call(bToken, 'answer', { id: aId, yes: true });
      assert.equal(out.status, 200);

      out = await call(aToken, 'state');
      assert.equal(out.user.friends[0].ok, 1);

      out = await call(aToken, 'friend', { q: bUser.code });
      assert.equal(out.status, 200);
      assert.equal(out.user.friends.length, 1);

      const threeDaysAgo = new Date();
      threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
      db.prepare('update users set last=? where id=?').run(threeDaysAgo.toLocaleDateString('en-CA'), bId);

      out = await call(bToken, 'state');
      assert.equal(out.user.state, 'beku');

      out = await call(aToken, 'revive', { id: bId });
      assert.equal(out.status, 200);
      assert.equal(out.user.total, 152);
      assert.equal(out.user.friends[0].state, 'lemas');

      out = await call(aToken, 'revive', { id: bId });
      assert.equal(out.status, 200);
      assert.equal(out.user.total, 152);
    });

    await t.test('toko, saldo, dan pemakaian aksesori', async () => {
      let out = await call(aToken, 'buy', { i: 1 });
      assert.equal(out.status, 200);
      assert.equal(out.user.balance, 2);
      assert.deepEqual(out.user.owned, ['1']);
      assert.equal(out.user.worn, '1');

      out = await call(aToken, 'buy', { i: 0 });
      assert.equal(out.status, 400);
      assert.match(out.error, /saldo poin belum cukup/i);

      out = await call(aToken, 'buy', { i: 1 });
      assert.equal(out.status, 200);
      assert.equal(out.user.balance, 2);
      assert.deepEqual(out.user.owned, ['1']);
      assert.equal(out.user.worn, '1');

      db.prepare('update users set balance=10000 where id=?').run(aId);

      out = await call(aToken, 'buy', { i: 3 });
      assert.equal(out.user.worn, '1,3');

      out = await call(aToken, 'buy', { i: 2 });
      assert.equal(out.user.worn, '2,3');

      out = await call(aToken, 'buy', { i: 0 });
      assert.equal(out.user.worn, '0,2');

      out = await call(aToken, 'buy', { i: 1 });
      assert.equal(out.user.worn, '0,1');
      assert.deepEqual([...out.user.owned].sort(), ['0', '1', '2', '3']);

      out = await call(aToken, 'unequip', { i: 1 });
      assert.equal(out.user.worn, '0');

      out = await call(aToken, 'unequip', { i: 0 });
      assert.equal(out.user.worn, '');
    });
  } finally {
    db.close();
    await server.stop();
  }
});
