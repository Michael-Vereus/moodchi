import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { sleep } from './server.mjs';

const CHROME_CANDIDATES = [
  process.env.CHROME_BIN,
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

class CDP {
  constructor(url) {
    this.socket = new WebSocket(url);
    this.seq = 0;
    this.pending = new Map();
    this.handlers = new Map();
    this.opened = new Promise((resolve, reject) => {
      this.socket.addEventListener('open', resolve, { once: true });
      this.socket.addEventListener('error', reject, { once: true });
    });
    this.socket.addEventListener('message', event => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id);
        message.error ? pending.reject(new Error(message.error.message)) : pending.resolve(message.result);
        return;
      }
      (this.handlers.get(message.method) || []).forEach(handler => handler(message.params));
    });
    this.socket.addEventListener('close', () => {
      for (const pending of this.pending.values()) pending.reject(new Error('CDP ditutup'));
      this.pending.clear();
    });
  }

  on(method, handler) {
    this.handlers.set(method, [...(this.handlers.get(method) || []), handler]);
  }

  async send(method, params = {}) {
    await this.opened;
    const id = ++this.seq;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }
}

export async function launchChrome() {
  const chrome = CHROME_CANDIDATES.find(existsSync) || process.env.CHROME_BIN || 'google-chrome';
  const profile = await mkdtemp(join(tmpdir(), 'moodchi-chrome-'));
  const child = spawn(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-networking',
    '--disable-component-update',
    '--disable-sync',
    '--metrics-recording-only',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    '--window-size=1280,900',
    'about:blank',
  ], { stdio: ['ignore', 'pipe', 'pipe'] });
  let output = '';
  const wsUrl = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`Chrome gagal start.\n${output}`)), 10000);
    const read = data => {
      output += data;
      const match = output.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) { clearTimeout(timer); resolve(match[1]); }
    };
    child.stderr.on('data', read);
    child.stdout.on('data', read);
    child.once('exit', code => { clearTimeout(timer); reject(new Error(`Chrome keluar (${code}).\n${output}`)); });
  });
  const port = new URL(wsUrl).port;
  const response = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' });
  const target = await response.json();
  const cdp = new CDP(target.webSocketDebuggerUrl);
  const errors = [];
  cdp.on('Runtime.exceptionThrown', params => errors.push(params.exceptionDetails.exception?.description || params.exceptionDetails.text));
  cdp.on('Log.entryAdded', params => {
    const text = params.entry.text, url = params.entry.url || '';
    if (params.entry.level === 'error' && !/favicon\.ico/.test(url) && !/status of (400|401)/.test(text) && !/ERR_ABORTED/.test(text)) errors.push(`${text}${url ? ` (${url})` : ''}`);
  });
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Log.enable');
  await cdp.send('Network.enable');
  const page = {
    cdp,
    errors,
    async evaluate(expression) {
      const result = await cdp.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
      return result.result.value;
    },
    async waitFor(expression, label = expression, timeout = 6000) {
      const deadline = Date.now() + timeout;
      let lastError;
      while (Date.now() < deadline) {
        try {
          const value = await this.evaluate(expression);
          if (value) return value;
        } catch (error) { lastError = error; }
        await sleep(50);
      }
      let body = '';
      try { body = (await this.evaluate('document.body.innerText')).slice(0, 1200); } catch {}
      throw new Error(`Timeout: ${label}${lastError ? `\n${lastError.message}` : ''}\nBody:\n${body}`);
    },
    waitText(text, timeout = 6000) {
      return this.waitFor(`document.body.innerText.includes(${JSON.stringify(text)})`, `teks ${text}`, timeout);
    },
    waitNoText(text, timeout = 6000) {
      return this.waitFor(`!document.body.innerText.includes(${JSON.stringify(text)})`, `teks ${text} hilang`, timeout);
    },
    waitGone(selector, timeout = 6000) {
      return this.waitFor(`!document.querySelector(${JSON.stringify(selector)})`, `${selector} hilang`, timeout);
    },
    async click(selector) {
      await this.waitFor(`!!document.querySelector(${JSON.stringify(selector)})`, selector);
      await this.evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
    },
    async clickText(text, tag = 'button') {
      const expression = `(()=>{const el=[...document.querySelectorAll(${JSON.stringify(tag)})].find(e=>e.textContent.trim()===${JSON.stringify(text)});if(!el)return false;el.click();return true})()`;
      await this.waitFor(expression, `klik ${text}`);
    },
    async fill(selector, value) {
      const expression = `(()=>{const el=document.querySelector(${JSON.stringify(selector)});if(!el)return false;const proto=el instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;const setter=Object.getOwnPropertyDescriptor(proto,'value').set;setter.call(el,${JSON.stringify(value)});el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));return true})()`;
      await this.waitFor(expression, `isi ${selector}`);
    },
    async reload() {
      await cdp.send('Page.reload', { ignoreCache: true });
      await this.waitFor("document.readyState==='complete'", 'reload selesai');
    },
    async goto(url) {
      await cdp.send('Page.navigate', { url });
      await this.waitFor("document.readyState==='complete'", 'navigasi selesai');
      await this.waitFor("!!document.querySelector('#root')", 'root siap');
    },
    async setViewport(width, height) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 768 });
    },
    async setReducedMotion(on) {
      await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: on ? 'reduce' : 'no-preference' }] });
    },
    async setConfirm(value = true) {
      await this.evaluate(`window.confirm=()=>${value}`);
    },
    bodyText() {
      return this.evaluate('document.body.innerText');
    },
    close: async () => {
      try { await cdp.send('Browser.close'); } catch {}
      await new Promise(resolve => {
        if (child.exitCode !== null) return resolve();
        const timer = setTimeout(resolve, 3000);
        child.once('exit', () => { clearTimeout(timer); resolve(); });
      });
      await rm(profile, { recursive: true, force: true });
    },
  };
  return page;
}
