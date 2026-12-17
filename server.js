import express from 'express';import {DatabaseSync} from 'node:sqlite';import {scryptSync,randomBytes} from 'node:crypto';
import {ACCESSORIES,wornList} from './src/constants.js';
const TODO_PTS=2,TODO_MAX=10,BADGES=[100,500,1500,3000,5000,10000],PRICE=[100,150,120,300,250,200,450,180];
const DB_PATH=process.env.DB_PATH||'moodchi.db',PORT=Number(process.env.PORT)||3001;
const db=new DatabaseSync(DB_PATH);
db.exec(`create table if not exists users(id integer primary key,name text,email text unique,pass text,code text,token text,kind text,pet text,photo text,total int default 0,balance int default 0,streak int default 0,last text,quiz text,mood text,moodDate text,recover int,asked text,owned text default '',worn text default '');
create table if not exists todos(id integer primary key,uid int,text text,done text,paid int default 0);
create table if not exists friends(a int,b int,ok int default 0,unique(a,b));
create table if not exists log(uid int,d text,note text,pts int);
create table if not exists quiz_topics(id text primary key,t text,i text);
create table if not exists quiz_questions(id integer primary key,topic text,q text,o text,a int,e text);`);
const all=(s,...p)=>db.prepare(s).all(...p),one=(s,...p)=>db.prepare(s).get(...p),run=(s,...p)=>db.prepare(s).run(...p);
const hash=(p,s=randomBytes(8).toString('hex'))=>s+':'+scryptSync(p,s,32).toString('hex');
if(!all('pragma table_info(users)').some(c=>c.name==='photo'))db.exec('alter table users add column photo text');
const diff=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/864e5);
const state=(u,d)=>{if(u.recover!=null)return'mati';if(!u.last)return'sehat';const m=diff(d,u.last)-1;return m>=4?'mati':m>=2?'beku':m==1?'lemas':'sehat'};
const give=(id,n,d,note)=>{run('update users set total=total+?,balance=balance+? where id=?',n,n,id);run('insert into log values(?,?,?,?)',id,d,note,n)};
const DAY_MS=864e5,dayIndex=d=>Math.floor(Date.parse(d)/DAY_MS);
function mulberry32(seed){let v=seed+0x6D2B79F5;return()=>{v=Math.imul(v^v>>>15,v|1);v^=v+Math.imul(v^v>>>7,v|61);return((v^v>>>14)>>>0)/4294967296}}
function shuffle(items,rand){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function dailyQuiz(d){const topics=all('select * from quiz_topics order by rowid'),bank=all('select topic,q,o,a,e from quiz_questions order by id');if(!topics.length||!bank.length)throw'Bank quiz belum di-seed. Jalankan: npm run seed:quiz';const seed=dayIndex(d),rand=mulberry32(seed),topic=topics[((seed%topics.length)+topics.length)%topics.length];const pool=shuffle(bank.filter(q=>q.topic===topic.id).map(q=>({...q,o:JSON.parse(q.o)})),rand);const s=pool.slice(0,3).map(q=>{const options=shuffle(q.o.map((text,index)=>({text,index})),rand);return{q:q.q,o:options.map(x=>x.text),a:options.findIndex(x=>x.index===q.a),e:q.e}});return{t:topic.t,i:topic.i,s}}
function view(id,d){const u=one('select * from users where id=?',id),st=state(u,d),z=dailyQuiz(d);
 const friends=all('select u.*,f.ok,f.a from friends f join users u on u.id=case when f.a=? then f.b else f.a end where f.a=? or f.b=?',id,id,id).map(f=>({id:f.id,name:f.name,ok:f.ok,incoming:!f.ok&&f.a!==id,kind:f.kind,pet:f.pet,state:state(f,d),asked:!!f.asked}));
 const done=u.quiz===d;
 return{d,name:u.name,code:u.code,kind:u.kind,pet:u.pet,photo:u.photo||'',total:u.total,balance:u.balance,streak:st==='mati'&&u.recover==null?0:u.streak,state:st,recover:u.recover,done,mood:u.moodDate===d?u.mood:null,needMood:u.moodDate!==d,owned:u.owned.split(',').filter(Boolean),worn:u.worn,friends,badges:BADGES,prices:PRICE,
 todos:all('select * from todos where uid=? and (done is null or done=?)',id,d),paid:one('select count(*) n from todos where uid=? and done=? and paid=1',id,d).n,max:TODO_MAX,pts:TODO_PTS,
 quiz:{t:z.t,i:z.i,s:z.s.map(x=>done?x:{q:x.q,o:x.o})},log:all('select * from log where uid=? order by rowid desc limit 30',id)}}
const act={
 profile:(u,{name,photo})=>{name=(name||'').trim();if(!name)throw'Nama tidak boleh kosong';if(name.length>40)throw'Nama maksimal 40 karakter';if(photo&&(!/^data:image\/(png|jpeg|webp);base64,/.test(photo)||photo.length>1.6e6))throw'Foto tidak didukung';run('update users set name=?,photo=? where id=?',name,photo||null,u.id)},
 verify:(u,{password})=>{if(hash(password||'',u.pass.split(':')[0])!==u.pass)throw'Kata sandi salah'},
 mood:(u,{mood},d)=>run('update users set mood=?,moodDate=? where id=?',mood,d,u.id),
 pet:(u,{kind,pet},d)=>{if(!u.kind||state(u,d)==='mati')run('update users set kind=?,pet=?,streak=0,last=null,recover=null where id=?',kind,pet||'Mochi',u.id)},
 add:(u,{text})=>text?.trim()&&run('insert into todos(uid,text) values(?,?)',u.id,text.trim()),
 check:(u,{id},d)=>{const t=one('select * from todos where id=? and uid=?',id,u.id);if(!t)return;if(t.done)return run('update todos set done=null where id=?',id);run('update todos set done=? where id=?',d,id);
  if(!t.paid&&one('select count(*) n from todos where uid=? and done=? and paid=1',u.id,d).n<TODO_MAX){run('update todos set paid=1 where id=?',id);give(u.id,TODO_PTS,d,t.text)}},
 quiz:(u,_,d)=>{if(u.quiz===d)return;const st=state(u,d);let{streak,last,recover}=u;
  if(st==='mati'){recover=recover&&diff(d,last)===1?recover+1:1;streak=recover;last=d;if(recover>=3)recover=null}else if(st!=='beku'){streak++;last=d}
  run('update users set quiz=?,streak=?,last=?,recover=? where id=?',d,streak,last,recover,u.id);give(u.id,100,d,'Daily Quiz')},
 friend:(u,{q})=>{const f=one('select id from users where code=? or name=?',q?.toUpperCase(),q);if(!f||f.id===u.id)throw'Teman tidak ditemukan';if(!one('select 1 from friends where (a=? and b=?) or (a=? and b=?)',u.id,f.id,f.id,u.id))run('insert into friends(a,b) values(?,?)',u.id,f.id)},
 answer:(u,{id,yes})=>run(yes?'update friends set ok=1 where a=? and b=?':'delete from friends where a=? and b=?',id,u.id),
 ask:(u,_,d)=>run('update users set asked=? where id=?',d,u.id),
 revive:(u,{id},d)=>{const f=one('select * from users where id=?',id);if(!f||!one('select 1 from friends where ok=1 and ((a=? and b=?) or (a=? and b=?))',u.id,id,id,u.id)||state(f,d)!=='beku')return;
  run('update users set last=?,asked=null where id=?',new Date(Date.parse(d)-1728e5).toISOString().slice(0,10),id);give(u.id,50,d,'Bantu cairkan '+f.name)},
 buy:(u,{i})=>{i=Number(i);if(!Number.isInteger(i)||i<0||i>=PRICE.length||!ACCESSORIES[i])throw'Aksesori tidak ditemukan';const o=u.owned.split(',').filter(Boolean);if(!o.includes(''+i)){if(!(u.balance>=PRICE[i]))throw'Saldo poin belum cukup';o.push(''+i);run('update users set balance=balance-? where id=?',PRICE[i],u.id)}const slot=ACCESSORIES[i].slot,next=[...wornList(u.worn).filter(j=>ACCESSORIES[j].slot!==slot),i].sort((a,b)=>a-b);run('update users set owned=?,worn=? where id=?',o.join(),next.join(','),u.id)},
 unequip:(u,{i})=>{i=Number(i);if(!Number.isInteger(i)||i<0||i>=ACCESSORIES.length)throw'Aksesori tidak ditemukan';run('update users set worn=? where id=?',wornList(u.worn).filter(j=>j!==i).join(','),u.id)},
 state:()=>{}};
const app=express();app.use(express.json({limit:'2mb'}),express.static('dist'));
app.post('/api/:a',(req,res)=>{try{const{a}=req.params,b=req.body,d=/^\d{4}-\d\d-\d\d$/.test(b.d)?b.d:new Date().toISOString().slice(0,10);
 if(a==='register'){if(!b.name||!b.email||(b.password||'').length<8)throw'Lengkapi data, sandi minimal 8 karakter';if(one('select 1 from users where email=?',b.email))throw'Email sudah terdaftar';run('insert into users(name,email,pass,code) values(?,?,?,?)',b.name,b.email,hash(b.password),randomBytes(3).toString('hex').toUpperCase())}
 if(a==='register'||a==='login'){const u=one('select * from users where email=?',b.email||'');if(!u||hash(b.password||'',u.pass.split(':')[0])!==u.pass)throw'Email atau kata sandi salah';const token=randomBytes(24).toString('hex');run('update users set token=? where id=?',token,u.id);return res.json({token,user:view(u.id,d)})}
 const u=one('select * from users where token=?',req.headers.authorization||'');if(!u)return res.status(401).json({error:'Silakan masuk'});
 if(!Object.hasOwn(act,a))throw'Aksi tidak dikenal';act[a](u,b,d);res.json({user:view(u.id,d)})}catch(e){res.status(400).json({error:String(e)})}});
app.listen(PORT,()=>console.log('http://localhost:'+PORT));
