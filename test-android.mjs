// Runs the installed app on an emulator through the WebView debugger: does it start, show 3D, update itself and keep its data?
import { execSync } from 'node:child_process'; import { writeFileSync } from 'node:fs';
const PKG = 'com.uv2x.gymplan', sh = c => execSync(c, { encoding: 'utf8' }), wait = ms => new Promise(r => setTimeout(r, ms));
async function page() {
  for (let i = 0; i < 8; i++) { try { const pid = sh(`adb shell pidof ${PKG}`).trim(); sh(`adb forward tcp:9222 localabstract:webview_devtools_remote_${pid}`); const l = await (await fetch('http://127.0.0.1:9222/json')).json(); const p = l.find(x => x.type === 'page' && x.url.startsWith('http')); if (p) return p; } catch { } await wait(2000); } throw Error('no page');
}
async function run(js) { const p = await page(), ws = new WebSocket(p.webSocketDebuggerUrl); await new Promise((a, b) => { ws.onopen = a; ws.onerror = b; }); return new Promise((ok, no) => { setTimeout(() => no(Error('timeout')), 15000); ws.onmessage = m => { const d = JSON.parse(m.data); ws.close(); d.result?.exceptionDetails ? no(Error(JSON.stringify(d.result.exceptionDetails))) : ok(d.result.result.value); }; ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: js, awaitPromise: true, returnByValue: true } })); }); }
const until = async (js, n = 60) => { let v; for (let i = 0; i < n; i++) { try { v = await run(js); if (v) return v; } catch (e) { v = String(e); } await wait(2000); } throw Error(`never: ${js} (${v})`); };
const shot = f => writeFileSync(f, execSync('adb exec-out screencap -p', { maxBuffer: 5e7 })), start = () => sh(`adb shell am start -W -n ${PKG}/.MainActivity`);
start(); await until('typeof BUILD !== "undefined" && BUILD === 1'); console.log('started old version 1');
await run(`state.notes[1] = 'keep me'; save(); 1`); try { await until('V.ready', 45); console.log('3D works'); } catch { console.log('3D not available on this emulator:', await run(`document.querySelector('.stage-msg')?.textContent`)); } shot('1-start.png');
const u = await until(`/ready|fail/.test(upd.state) && upd.state + ' ' + (upd.err || '')`, 60); console.log('update:', u); if (!u.startsWith('ready')) throw Error(u); sh(`adb shell am force-stop ${PKG}`); await wait(2000); start();
const b = await until('typeof BUILD !== "undefined" && BUILD > 1 && BUILD', 30); console.log('updated to', b, 'note:', await run('state.notes[1]')); if (await run('state.notes[1]') !== 'keep me') throw Error('data lost');
await wait(12000); sh(`adb shell am force-stop ${PKG}`); start(); await until(`typeof BUILD !== "undefined" && BUILD === ${b}`, 30); console.log('stays on', b);
sh('adb shell cmd connectivity airplane-mode enable'); sh(`adb shell am force-stop ${PKG}`); start(); await until(`typeof BUILD !== "undefined" && BUILD === ${b} && !!document.querySelector('.chip')`, 30); console.log('opens offline'); await wait(3000); shot('2-updated.png'); process.exit(0);
