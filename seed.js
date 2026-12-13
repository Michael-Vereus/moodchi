import { randomBytes, scryptSync } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { ACCESSORIES } from './src/constants.js';

const DB_PATH = process.env.DB_PATH || 'moodchi.db';
const DEMO = {
  name: process.env.DEMO_NAME || 'Demo Moodchi',
  email: process.env.DEMO_EMAIL || '',
  password: process.env.DEMO_PASSWORD || '',
  code: process.env.DEMO_CODE || 'DEMO01',
  kind: 'kucing',
  pet: 'Mochi',
  total: 15000,
  balance: 999999,
  streak: 30,
  worn: '3',
};
if (!DEMO.email || !DEMO.password) {
  console.error('Set DEMO_EMAIL dan DEMO_PASSWORD di .env (lihat .env.example).');
  process.exit(1);
}
const hash = (password, salt = randomBytes(8).toString('hex')) => `${salt}:${scryptSync(password, salt, 32).toString('hex')}`;

const db = new DatabaseSync(DB_PATH);
db.exec(`create table if not exists users(id integer primary key,name text,email text unique,pass text,code text,token text,kind text,pet text,photo text,total int default 0,balance int default 0,streak int default 0,last text,quiz text,mood text,moodDate text,recover int,asked text,owned text default '',worn text default '');
create table if not exists todos(id integer primary key,uid int,text text,done text,paid int default 0);
create table if not exists friends(a int,b int,ok int default 0,unique(a,b));
create table if not exists log(uid int,d text,note text,pts int);`);
if (!db.prepare('pragma table_info(users)').all().some(column => column.name === 'photo')) db.exec('alter table users add column photo text');

const today = new Date().toLocaleDateString('en-CA');
const owned = ACCESSORIES.map((_, index) => index).join(',');
const existing = db.prepare('select id from users where email=?').get(DEMO.email);
const password = hash(DEMO.password);

if (existing) {
  db.prepare(`update users set name=?,pass=?,code=?,token=null,kind=?,pet=?,photo=null,total=?,balance=?,streak=?,last=?,quiz=null,mood=?,moodDate=?,recover=null,asked=null,owned=?,worn=? where id=?`).run(
    DEMO.name, password, DEMO.code, DEMO.kind, DEMO.pet, DEMO.total, DEMO.balance, DEMO.streak, today, 'Senang', today, owned, DEMO.worn, existing.id,
  );
} else {
  db.prepare(`insert into users(name,email,pass,code,kind,pet,total,balance,streak,last,quiz,mood,moodDate,recover,asked,owned,worn) values(?,?,?,?,?,?,?,?,?,?,null,?,?,null,null,?,?)`).run(
    DEMO.name, DEMO.email, password, DEMO.code, DEMO.kind, DEMO.pet, DEMO.total, DEMO.balance, DEMO.streak, today, 'Senang', today, owned, DEMO.worn,
  );
}

db.close();
console.log('Akun demo siap dipakai:');
console.log(`Email    : ${DEMO.email}`);
console.log('Password : sesuai DEMO_PASSWORD di .env');
console.log(`Poin     : ${DEMO.balance.toLocaleString('id-ID')} saldo / ${DEMO.total.toLocaleString('id-ID')} total`);
console.log(`Item     : ${ACCESSORIES.length}/${ACCESSORIES.length} dimiliki (memakai ${ACCESSORIES[+DEMO.worn].name})`);
