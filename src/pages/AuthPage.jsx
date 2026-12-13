import { useState } from 'react';
import { EyeIcon } from '../components/Icons';
import { Pet } from '../components/Pet';
import { isValidEmail } from '../lib/utils';

export function AuthPage({ mode, api, onNavigate, notify }) {
  const reg = mode === 'Daftar';
  const [form, setForm] = useState({});
  const [authErr, setAuthErr] = useState('');
  const [emailErr, setEmailErr] = useState('');
  const [showPass, setShowPass] = useState(false);
  const setField = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    if (authErr) setAuthErr('');
    if (key === 'email' && emailErr) setEmailErr('');
  };
  const input = (key, label, placeholder, type = 'text', err = '') => <label className="block text-sm">{label}<input className={`field mt-1 text-base ${err ? '!border-red-500' : ''}`} type={type} placeholder={placeholder} value={form[key] || ''} onChange={e => setField(key, e.target.value)} aria-invalid={!!err} aria-describedby={err ? key + '-error' : undefined} />{err && <p id={key + '-error'} role="alert" className="mt-1.5 text-sm text-red-600">{err}</p>}</label>;
  const passwordInput = () => {
    const bad = !!authErr && /(sandi|password)/i.test(authErr);
    return <label className="block text-sm">Kata sandi
      <span className="relative mt-1 block">
        <input className={`field text-base !pr-14 ${bad ? '!border-red-500' : ''}`} type={showPass ? 'text' : 'password'} placeholder={reg ? 'Minimal 8 karakter' : 'Masukkan kata sandi'} value={form.password || ''} onChange={e => setField('password', e.target.value)} aria-invalid={bad} aria-describedby={authErr ? 'auth-error' : undefined} />
        <button type="button" title={showPass ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'} aria-label={showPass ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'} aria-pressed={showPass} onClick={() => setShowPass(v => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full text-grape hover:bg-lilac focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-grape/30"><EyeIcon off={showPass} /></button>
      </span>
      {authErr && <p id="auth-error" role="alert" className="mt-1.5 text-sm text-red-600">{authErr}</p>}
    </label>;
  };
  const submit = e => {
    e.preventDefault();
    const email = (form.email || '').trim();
    notify('');
    setAuthErr('');
    setEmailErr('');
    if (!isValidEmail(email)) { setEmailErr('Email harus mengandung @.'); return; }
    api(reg ? 'register' : 'login', { ...form, email }, true, setAuthErr);
  };
  return <main className="max-w-6xl mx-auto p-5 md:py-20 grid md:grid-cols-2 gap-10">
    <div className="hidden md:block bg-grape text-white rounded-[2rem] p-10 text-center"><div className="rounded-full bg-pink aspect-square max-w-96 mx-auto grid place-items-center"><Pet size="w-2/3" /></div><h2 className="text-4xl mt-6">Selamat datang kembali!</h2><p className="text-lg">Mochi menunggumu. Yuk, lanjut rawat pet dan dirimu hari ini.</p></div>
    <form className="card md:p-10 flex flex-col justify-center gap-3" onSubmit={submit} noValidate>
      <h1 className="text-4xl">{reg ? 'Daftar akun' : 'Masuk'}</h1>
      <p>{reg ? 'Buat akun untuk memulai' : 'Masuk untuk melanjutkan'} perjalananmu bersama Moodchi.</p>
      {reg && input('name', 'Nama', 'Masukkan namamu')}
      {input('email', 'Email', 'Masukkan email anda', 'email', emailErr)}
      {passwordInput()}
      {!reg && <button type="button" className="self-end text-sm text-grape" onClick={() => { setAuthErr(''); notify('Reset sandi belum tersedia. Hubungi admin.'); }}>Lupa kata sandi?</button>}
      <button className="btn mt-3">{reg ? 'Buat akun' : 'Masuk'}</button>
      <p className="text-center">{reg ? 'Sudah' : 'Belum'} punya akun? <button type="button" className="text-grape" onClick={() => onNavigate(reg ? 'Masuk' : 'Daftar')}>{reg ? 'Masuk' : 'Daftar'}</button></p>
    </form>
  </main>;
}
