import assert from 'node:assert/strict';
import { today } from '../src/lib/utils.js';
import { launchChrome } from './cdp.mjs';
import { sleep, startServer } from './server.mjs';

const password = 'password123';
const photoBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p9sAAAAASUVORK5CYII=';

let server;
let page;
let testDb;

try {
  server = await startServer();
  page = await launchChrome();
  testDb = server.db();
  const apiCall = async (token, action, body = {}) => {
    const response = await fetch(`${server.url}/api/${action}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: token || '' },
      body: JSON.stringify({ ...body, d: today() }),
    });
    const json = await response.json();
    if (!response.ok) throw new Error(`${action}: ${json.error}`);
    return json;
  };
  const getState = token => apiCall(token, 'state').then(json => json.user);
  const email1 = `e2e1-${Date.now()}@example.com`;

  await page.setViewport(1280, 900);
  await page.goto(server.url);
  await page.waitText('Rawat pet, rawat dirimu juga');
  console.log('✓ landing page');

  await page.clickText('Ayo mulai!');
  await page.waitText('Daftar akun');
  await page.fill('input[placeholder="Masukkan namamu"]', 'E2E Satu');
  await page.fill('input[placeholder="Masukkan email anda"]', 'bukan-email');
  await page.fill('input[placeholder="Minimal 8 karakter"]', password);
  await page.clickText('Buat akun');
  await page.waitText('Email harus mengandung @.');
  assert.equal(await page.evaluate("!!document.querySelector('[role=\"status\"]')"), false);
  assert.equal(await page.evaluate("document.querySelector('input[placeholder=\"Minimal 8 karakter\"]').type"), 'password');
  await page.click('button[aria-label="Lihat kata sandi"]');
  assert.equal(await page.evaluate("document.querySelector('input[placeholder=\"Minimal 8 karakter\"]').type"), 'text');
  await page.fill('input[placeholder="Masukkan email anda"]', email1);
  await page.clickText('Buat akun');
  await page.waitText('Pilih petmu!');
  console.log('✓ validasi email, inline error, dan eye icon');

  await page.clickText('hamster');
  await page.fill('input[placeholder="Mochi"]', 'MochiE2E');
  await page.clickText('Ini petku!');
  await page.waitText('Selamat datang!');
  await page.clickText('Tutup');
  await page.waitText('Gimana perasaanmu hari ini?');
  console.log('✓ setup pet dan modal intro');

  assert.equal(await page.evaluate("!!document.querySelector('button[title=\"Pilih mood dulu\"]:disabled')"), true);
  assert.equal(await page.evaluate("document.querySelector('main button.btn').disabled"), true);
  await page.clickText('Senang');
  assert.equal(await page.evaluate("document.querySelector('main button.btn').disabled"), false);
  await page.clickText('Simpan');
  await page.waitText('Hai, E2E Satu!');
  const user1Token = await page.evaluate('localStorage.token');
  assert.ok(user1Token);
  let user1 = await getState(user1Token);
  const user1Id = testDb.prepare('select id from users where email=?').get(email1).id;
  assert.equal(user1.mood, 'Senang');
  assert.equal(user1.kind, 'hamster');
  assert.equal(user1.pet, 'MochiE2E');
  assert.equal(await page.evaluate("!!document.querySelector('button[title=\"Pilih mood dulu\"]')"), false);
  await page.waitText('Reset quiz dalam');
  console.log('✓ mood gate, kunci navbar, simpan mood, dan countdown reset');

  await page.clickText('To-do');
  await page.waitText('To-do harian');
  await page.fill('input[aria-label="Tugas baru"]', 'Minum air');
  await page.clickText('Tambah');
  await page.waitText('Minum air');
  await page.click('input[type="checkbox"]');
  await page.waitText('1 / 1 tugas');
  await page.waitFor("!!document.querySelector('.todo-float')", 'float +poin', 2500);
  user1 = await getState(user1Token);
  assert.equal(user1.total, 2);
  assert.equal(user1.todos[0].done, today());
  console.log('✓ tambah dan selesaikan to-do, poin dan float');

  await page.clickText('Quiz');
  await page.waitText('Mulai quiz');
  const countdown = await page.evaluate("document.querySelector('[role=\"timer\"]').textContent");
  assert.match(countdown, /Reset quiz dalam\s+\d{2}:\d{2}:\d{2}/);
  const beforeTick = await page.evaluate("document.querySelector('[role=\"timer\"] b').textContent");
  await sleep(1200);
  const afterTick = await page.evaluate("document.querySelector('[role=\"timer\"] b').textContent");
  assert.notEqual(beforeTick, afterTick);
  await page.clickText('Mulai quiz');
  for (let step = 1; step <= 3; step++) {
    await page.waitText(`Soal ${step} dari 3`);
    const clicked = await page.evaluate(`(()=>{const b=[...document.querySelectorAll('.max-w-2xl button')].find(x=>x.className.includes('border-[3px]'));if(!b)return false;b.click();return true})()`);
    assert.equal(clicked, true);
    await page.waitFor("[...document.querySelectorAll('.max-w-2xl button')].some(b=>b.textContent.trim()==='Lanjut' && !b.disabled)", 'jawaban terpilih');
    await page.clickText('Lanjut');
  }
  await page.waitText('Quiz hari ini selesai!');
  assert.ok(await page.evaluate("!!document.querySelector('[role=\"timer\"]')"));
  await page.waitFor("!!document.querySelector('.quiz-celebrate')", 'animasi quiz', 2500);
  user1 = await getState(user1Token);
  assert.equal(user1.done, true);
  assert.equal(user1.total, 102);
  console.log('✓ quiz 3 soal, hadiah 100 poin, dan animasi');

  await page.clickText('Badge');
  await page.waitText('Total poin');
  await page.waitText('Wood');
  await page.waitFor("!!document.querySelector('.badge-glow')", 'badge glow', 2500);
  await page.clickText('Lihat riwayat poin');
  await page.waitText('Riwayat poin');
  assert.match(await page.bodyText(), /Daily Quiz/);
  await page.clickText('Tutup');
  await page.waitGone('.modal-card');
  console.log('✓ badge, sparkle, dan riwayat poin');

  await page.setConfirm(true);
  await page.clickText('Toko');
  await page.waitText('Saldo poin');
  assert.equal(await page.evaluate("document.querySelectorAll('img[src^=\"/acc\"]').length"), 8);
  await page.waitText('Topi kelinci');
  await page.waitText('Bunga matahari');
  await page.waitText('Sayap peri');
  await page.waitText('Syal pelangi');
  await page.clickText('100 poin');
  await page.waitText('Lepas');
  await page.waitFor("!!document.querySelector('img.acc-drop')", 'animasi aksesori', 2500);
  user1 = await getState(user1Token);
  assert.equal(user1.balance, 2);
  assert.deepEqual(user1.owned, ['0']);
  assert.equal(user1.worn, '0');
  console.log('✓ toko, beli, pakai, dan animasi aksesori');

  testDb.prepare("update users set owned='0,1,2,3,4,5,6,7', worn='2,3' where id=?").run(user1Id);
  await page.reload();
  await page.waitText('Hai, E2E Satu!');
  assert.equal(await page.evaluate("document.querySelectorAll('.pet img[src^=\"/acc\"]').length"), 2);
  console.log('✓ kombinasi mahkota dan topeng opera');

  await page.clickText('Toko');
  await page.waitText('Saldo poin');
  await page.evaluate(`(()=>{const card=[...document.querySelectorAll('.card')].find(c=>c.querySelector('h3')?.textContent==='Mahkota');const button=card?.querySelector('button');if(!button)return false;button.click();return true})()`);
  await page.waitFor(`(()=>{const card=[...document.querySelectorAll('.card')].find(c=>c.querySelector('h3')?.textContent==='Mahkota');return card?.querySelector('button')?.textContent.trim()==='Pakai'})()`, 'Mahkota lepas');
  user1 = await getState(user1Token);
  assert.equal(user1.worn, '2');

  await page.evaluate(`(()=>{const card=[...document.querySelectorAll('.card')].find(c=>c.querySelector('h3')?.textContent==='Topeng Opera');const button=card?.querySelector('button');if(!button)return false;button.click();return true})()`);
  await page.waitFor(`(()=>{const card=[...document.querySelectorAll('.card')].find(c=>c.querySelector('h3')?.textContent==='Topeng Opera');return card?.querySelector('button')?.textContent.trim()==='Pakai'})()`, 'Topeng Opera lepas');
  user1 = await getState(user1Token);
  assert.equal(user1.worn, '');
  console.log('✓ lepas aksesori');

  const stamp = Date.now();
  const user2 = await apiCall('', 'register', { name: 'E2E Dua', email: `e2e2-${stamp}@example.com`, password });
  const user2Id = testDb.prepare('select id from users where email=?').get(`e2e2-${stamp}@example.com`).id;
  await apiCall(user2.token, 'pet', { kind: 'anjing', pet: 'PetDua' });
  const user3 = await apiCall('', 'register', { name: 'E2E Tiga', email: `e2e3-${stamp}@example.com`, password });
  await apiCall(user3.token, 'pet', { kind: 'gecko', pet: 'PetTiga' });

  await page.clickText('Teman');
  await page.waitText('Kode undanganmu:');
  await page.fill('input[placeholder="Username atau kode undangan"]', user2.user.code);
  await page.clickText('Kirim');
  await page.waitText('Menunggu diterima');
  let user2State = await getState(user2.token);
  const request = user2State.friends.find(friend => friend.id === user1Id);
  assert.ok(request);
  assert.equal(request.incoming, true);
  await apiCall(user2.token, 'answer', { id: user1Id, yes: true });
  await apiCall(user3.token, 'friend', { q: user1.code });

  await page.reload();
  await page.setConfirm(true);
  await page.waitText('Hai, E2E Satu!');
  await page.clickText('Teman');
  await page.waitText('E2E Dua');
  await page.waitText('PetDua · Sehat');
  await page.waitText('Ingin berteman');
  await page.clickText('Terima');
  await page.waitText('PetTiga · Sehat');
  user1 = await getState(user1Token);
  assert.equal(user1.friends.length, 2);
  assert.ok(user1.friends.every(friend => friend.ok === 1));

  const threeDaysAgo = new Date();
  threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
  testDb.prepare('update users set last=? where id=?').run(threeDaysAgo.toLocaleDateString('en-CA'), user2Id);
  await page.reload();
  await page.setConfirm(true);
  await page.waitText('Hai, E2E Satu!');
  await page.clickText('Teman');
  await page.waitText('Bantu cairkan');
  await page.clickText('Bantu cairkan');
  await page.waitText('PetDua · Lemas');
  await page.waitNoText('Bantu cairkan');
  user1 = await getState(user1Token);
  assert.equal(user1.total, 152);
  console.log('✓ kirim/terima teman, notifikasi teman, dan revive pet beku');

  await page.click('button[aria-label="Akun dan profil"]');
  await page.waitText('Akun');
  assert.equal(await page.evaluate("document.querySelector('.modal-card').classList.contains('modal-wide')"), true);
  assert.equal(await page.evaluate("getComputedStyle(document.querySelector('.modal-card')).borderRadius"), '56px');
  assert.equal(await page.evaluate("getComputedStyle(document.querySelector('.modal-card [aria-label=\"Kembali\"]').parentElement).position"), 'sticky');
  assert.equal(await page.evaluate("[...document.querySelectorAll('.modal-card > button')].some(b=>b.textContent.trim()==='Tutup')"), false);
  await page.fill('.modal-card form input:not([type="file"])', 'E2E Satu Baru');
  await page.evaluate(`(async()=>{const bytes=Uint8Array.from(atob('${photoBase64}'),c=>c.charCodeAt(0));const file=new File([bytes],'avatar.png',{type:'image/png'});const dt=new DataTransfer();dt.items.add(file);const label=[...document.querySelectorAll('.modal-card label')].find(l=>l.textContent.includes('Seret & lepas foto'));label.dispatchEvent(new DragEvent('dragenter',{bubbles:true,dataTransfer:dt}));label.dispatchEvent(new DragEvent('dragover',{bubbles:true,dataTransfer:dt}));label.dispatchEvent(new DragEvent('drop',{bubbles:true,dataTransfer:dt}));return true})()`);
  await page.waitFor("document.querySelector('.modal-card img[alt=\"Foto profil\"]')?.src.startsWith('data:image/jpeg')", 'preview foto drag-drop', 5000);
  await page.clickText('Simpan profil');
  await page.waitText('Profil diperbarui.');
  await page.waitGone('.modal-card');
  assert.equal(await page.evaluate("!!document.querySelector('button[aria-label=\"Akun dan profil\"] img')"), true);
  user1 = await getState(user1Token);
  assert.equal(user1.name, 'E2E Satu Baru');
  assert.match(user1.photo, /^data:image\/jpeg;base64,/);
  console.log('✓ modal akun lebar, radius, back arrow, simpan nama, dan drag-drop foto');

  await page.click('button[aria-label="Akun dan profil"]');
  await page.waitText('Lihat kata sandi');
  await page.clickText('Lihat kata sandi');
  await page.waitText('Masukkan kata sandi saat ini');
  await page.fill('input[placeholder="Kata sandi saat ini"]', password);
  await page.clickText('Tampilkan');
  await page.waitFor("document.querySelector('input[aria-label=\"Kata sandi\"]')?.value==='password123'", 'verifikasi sandi');
  await page.clickText('Tutup');
  await page.waitGone('input[aria-label="Kata sandi"]');
  await page.click('button[aria-label="Kembali"]');
  await page.waitGone('.modal-card');
  await page.setReducedMotion(true);
  await page.click('button[aria-label="Akun dan profil"]');
  await page.waitText('Akun');
  await page.click('button[aria-label="Kembali"]');
  await page.waitGone('.modal-card', 1000);
  await page.setReducedMotion(false);
  console.log('✓ lihat sandi, back arrow, dan reduced motion');

  await page.click('button[aria-label="Notifikasi"]');
  await page.waitText('Pengingat lembut');
  await page.clickText('Tutup');
  await page.waitGone('.modal-card');
  await page.clickText('Darurat');
  await page.waitText('Bantuan darurat');
  assert.match(await page.bodyText(), /Healing119/);
  await page.clickText('Tutup');
  await page.waitGone('.modal-card');
  console.log('✓ modal notifikasi dan bantuan darurat');

  await page.setViewport(360, 640);
  await sleep(100);
  assert.equal(await page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1'), true);
  assert.equal(await page.evaluate("!!document.querySelector('nav')"), true);
  await page.setViewport(1280, 900);
  await sleep(100);
  console.log('✓ responsive 360px tanpa overflow');

  await page.click('button[aria-label="Akun dan profil"]');
  await page.clickText('Keluar dari akun');
  await page.waitText('Rawat pet, rawat dirimu juga');
  assert.equal(await page.evaluate('localStorage.getItem("token")'), null);
  await page.clickText('Masuk');
  await page.waitText('Masuk untuk melanjutkan');
  await page.fill('input[placeholder="Masukkan email anda"]', email1);
  await page.fill('input[placeholder="Masukkan kata sandi"]', 'salahbanget');
  await page.clickText('Masuk');
  await page.waitText('Email atau kata sandi salah');
  assert.equal(await page.evaluate("!!document.querySelector('[role=\"status\"]')"), false);
  await page.fill('input[placeholder="Masukkan kata sandi"]', password);
  await page.clickText('Masuk');
  await page.waitText('Hai, E2E Satu Baru!');
  console.log('✓ logout, error login inline, dan login ulang');

  assert.deepEqual(page.errors, []);
  console.log('\nSemua E2E test lulus.');
} finally {
  testDb?.close();
  if (page) await page.close();
  if (server) await server.stop();
}
