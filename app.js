'use strict';
// ───────── Text ─────────
const T = {
  app: ['My Gym Plan', 'جدولي الرياضي'], workout: ['Workout', 'التمرين'], library: ['Exercises', 'التمارين'], handstand: ['Handstand', 'هاندستاند'], progress: ['Progress', 'التقدم'],
  today: ['Today', 'اليوم'], tomorrow: ['Tomorrow', 'بكرة'], late: ['Missed', 'فاتك'], rest: ['Rest', 'راحة'], sets: ['sets', 'جولات'], set: ['Set', 'جولة'], kg: ['kg', 'كجم'], lb: ['lb', 'باوند'], reps: ['reps', 'تكرار'], sec: ['sec', 'ثانية'],
  weight: ['Weight', 'الوزن'], last: ['Last time', 'آخر مرة'], lightTag: ['light', 'خفيف'],
  restDay: ['Rest day', 'يوم راحة'], restText: ['Sleep well, eat enough protein, and take an easy walk if you feel like it.', 'نم زين، كل بروتين كافي، وامشِ مشي خفيف إذا حبيت.'], goNext: ['Go to the next workout', 'انتقل للتمرين القادم'],
  lightNote: ['Light weeks until {d}: 2 light sets of every exercise. Stop with about 3 reps left.', 'أسابيع خفيفة حتى {d}: جولتان خفيفتان لكل تمرين، وتوقف وباقي لك حوالي 3 تكرارات.'],
  fullNote: ['Full sets, with 1-2 reps left. When you hit the top reps on every set, add a little weight next time.', 'الجولات الكاملة وباقي لك 1-2 تكرار. إذا وصلت أعلى التكرارات في كل الجولات، زد الوزن قليلاً المرة القادمة.'],
  lateNote: ['You missed this one on {d}. Finish it now and it moves to {n}.', 'فاتك هذا التمرين يوم {d}. خلّصه الآن وينتقل إلى {n}.'], earlyNote: ['This workout is planned for {d}. You can also do it today.', 'هذا التمرين موعده {d}. تقدر تسويه اليوم أيضاً.'], doneToday: ['{w} is done for today.', 'خلصت تمرين اليوم: {w}.'],
  warmup: ['Warm-up', 'الإحماء'], w1: ['5 minutes of easy cardio', '5 دقائق كارديو خفيف'], w2: ['2 lighter sets of: {x}', 'جولتان أخف من: {x}'], w3: ['2 minutes of wrist circles and gentle stretches', 'دقيقتان تدوير وإطالة خفيفة للمعصم'],
  rules: ['Rest 2-3 minutes on presses, rows and big leg machines, and 1-2 minutes on the rest. Stop an exercise if you get sharp or joint pain.', 'الراحة 2-3 دقائق للضغط والسحب وأجهزة الرجل الكبيرة، و1-2 دقيقة للباقي. أوقف التمرين إذا حسيت بألم حاد أو ألم في المفاصل.'],
  hsBlock: ['Handstand, 10 minutes', 'هاندستاند، 10 دقائق'], hsFri: ['Only if your wrists feel good.', 'فقط إذا معاصمك مرتاحة.'], mainBlock: ['Exercises', 'التمارين'],
  finish: ['Finish workout', 'إنهاء التمرين'], finishEmpty: ['No sets are logged yet. Finish this day anyway?', 'ما سجلت أي جولة. تبي تنهي اليوم على أي حال؟'],
  addSet: ['Add a set', 'أضف جولة'], compare: ['Compare all times', 'قارن كل المرات'], timer: ['Rest timer', 'مؤقت الراحة'], holdTimer: ['{n} sec timer', 'مؤقت {n} ثانية'], hold: ['Hold', 'ثبات'],
  note: ['Your note: seat number, grip…', 'ملاحظتك: رقم الكرسي، المسكة…'], overload: ['You hit the top reps on every set last time. Add a little weight.', 'وصلت أعلى التكرارات في كل الجولات المرة الماضية. زد الوزن قليلاً.'],
  first: ['First time. Write your numbers and the comparison starts next time.', 'أول مرة. سجّل أرقامك وتبدأ المقارنة من المرة القادمة.'], same: ['Same as last time', 'مثل آخر مرة'], vsLast: ['vs last time', 'عن آخر مرة'], nextTime: ['Next time: {d}', 'المرة القادمة: {d}'],
  correct: ['Correct form', 'الأداء الصحيح'], mistakes: ['Common mistakes', 'أخطاء شائعة'], drag: ['Drag sideways to turn', 'اسحب يميناً ويساراً للتدوير'], play: ['Play', 'تشغيل'], pause: ['Pause', 'إيقاف'], resume: ['Resume', 'متابعة'], slow: ['Slow', 'بطيء'],
  no3d: ['3D could not load here. Open the app from its website or the installed app.', 'تعذر تحميل 3D هنا. افتح التطبيق من الموقع أو من التطبيق المثبّت.'],
  search: ['Search by name or muscle', 'ابحث بالاسم أو العضلة'], all: ['All', 'الكل'], none: ['No exercise matches. Try another name or muscle.', 'ما فيه تمرين مطابق. جرّب اسم أو عضلة ثانية.'],
  days: ['In your plan', 'في جدولك'], history: ['Every time you did it', 'كل مرة سويت التمرين'], noHist: ['Nothing logged yet.', 'ما فيه تسجيل بعد.'], best: ['Best', 'الأفضل'], latest: ['Latest', 'الأخيرة'], change: ['Since the first time', 'من أول مرة'], times: ['Times', 'عدد المرات'], date: ['Date', 'التاريخ'], top: ['Top', 'الأعلى'],
  chartW: ['Heaviest set each time', 'أثقل جولة في كل مرة'], chartS: ['Longest hold each time', 'أطول ثبات في كل مرة'],
  media: ['Your own photo or video', 'صورتك أو فيديوك الخاص'], mediaFile: ['Choose from this device', 'اختر من الجهاز'], mediaUrl: ['or paste a YouTube or image link', 'أو الصق رابط يوتيوب أو صورة'], save: ['Save', 'حفظ'], back3d: ['Remove and go back to 3D', 'احذفه وارجع لعرض 3D'],
  hsWhen: ['Sunday, Monday and Wednesday, after your warm-up. Add Friday from 10 January if your wrists feel good.', 'الأحد والاثنين والأربعاء بعد الإحماء. أضف الجمعة من 10 يناير إذا معاصمك مرتاحة.'], hsNext: ['Next steps, in order', 'الخطوات القادمة بالترتيب'], wristT: ['Wrist timer 2:00', 'مؤقت المعصم 2:00'], sessT: ['Session timer 10:00', 'مؤقت الجلسة 10:00'],
  hsSafe: ['Skip upside-down work if you have high blood pressure, glaucoma or a neck problem. Stop if your wrists or shoulders hurt.', 'تجنب الأوضاع المقلوبة إذا عندك ضغط مرتفع أو جلوكوما أو مشكلة في الرقبة. توقف إذا آلمك المعصم أو الكتف.'],
  thisWeek: ['This week', 'هذا الأسبوع'], total: ['Workouts logged', 'تمارين مسجلة'], calendar: ['Calendar', 'التقويم'], calDone: ['Done', 'تم'], calPlan: ['Planned', 'مخطط'], cmpAll: ['Weight comparison', 'مقارنة الأوزان'], log: ['Workout log', 'سجل التمارين'], noLog: ['Finish your first workout and it shows up here.', 'خلّص أول تمرين ويظهر هنا.'], del: ['Delete this workout', 'حذف هذا التمرين'], delQ: ['Delete this workout and its numbers?', 'حذف هذا التمرين وأرقامه؟'], earlier: ['earlier', 'سابقاً'],
  settings: ['Settings', 'الإعدادات'], language: ['Language', 'اللغة'], unit: ['Weight unit', 'وحدة الوزن'], plan: ['Number of sets', 'عدد الجولات'], pAuto: ['By date', 'حسب التاريخ'], pLight: ['Light', 'خفيف'], pFull: ['Full', 'كامل'], backup: ['Backup', 'النسخ الاحتياطي'], backupText: ['Everything is saved on this device only. Keep a copy before you change phones.', 'كل شيء محفوظ على هذا الجهاز فقط. احفظ نسخة قبل ما تغير جهازك.'], exportB: ['Save a copy', 'حفظ نسخة'], importB: ['Restore a copy', 'استرجاع نسخة'], importQ: ['Replace what is on this device with this copy?', 'استبدال الموجود على الجهاز بهذه النسخة؟'],
  offline: ['3D offline', '3D بدون إنترنت'], offReady: ['All 27 exercises are saved on this device.', 'كل التمارين الـ 27 محفوظة على الجهاز.'], offBusy: ['Saving for offline use: {n}%', 'جاري الحفظ للعمل بدون إنترنت: {n}%'], offGet: ['Save all 3D for offline use (21 MB)', 'حفظ كل 3D للعمل بدون إنترنت (21 MB)'], offFail: ['Could not save everything. Check your connection and try again.', 'ما انحفظ كل شيء. تأكد من الاتصال وحاول مرة ثانية.'],
  version: ['App version', 'إصدار التطبيق'], updCheck: ['Check for updates', 'ابحث عن تحديث'], updNone: ['You have the latest version.', 'عندك آخر إصدار.'], updGet: ['Downloading the new version…', 'جاري تنزيل الإصدار الجديد…'], updReady: ['The new version is ready.', 'الإصدار الجديد جاهز.'], updNow: ['Update now', 'حدّث الآن'], updFail: ['Could not check. Connect to the internet and try again.', 'تعذر البحث. اتصل بالإنترنت وحاول مرة ثانية.'],
  close: ['Close', 'إغلاق'], doneTitle: ['Workout saved', 'تم حفظ التمرين'], up: ['Went up', 'زاد'], down: ['Went down', 'نزل'], eq: ['Same', 'نفسه'], newx: ['First time', 'أول مرة'], nextW: ['Next workout', 'التمرين القادم'], back: ['This workout again', 'نفس التمرين مرة ثانية'], undo: ['Undo', 'تراجع'], cont: ['Continue', 'متابعة'], undone: ['Workout reopened', 'رجع التمرين مفتوح'],
  timeUp: ['Rest is over', 'انتهت الراحة'], saved: ['Saved', 'تم الحفظ'], badFile: ['This file is not a gym plan backup.', 'هذا الملف ليس نسخة من التطبيق.'], saveFail: ['Could not save on this device. Storage may be full.', 'تعذر الحفظ على الجهاز. يمكن المساحة ممتلئة.'], autoSaved: ['{w} from {d} was saved for you.', 'انحفظ تمرين {w} ليوم {d} تلقائياً.'], install: ['Install', 'تثبيت'], minutes: ['min', 'دقيقة']
};
const li = () => state.lang === 'ar' ? 1 : 0;
const t = (k, v = {}) => T[k][li()].replace(/\{(\w)\}/g, (_, x) => v[x] ?? '');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nSets = n => state.lang === 'ar' ? (n === 1 ? 'جولة واحدة' : n === 2 ? 'جولتان' : `${n} ${n > 2 && n < 11 ? 'جولات' : 'جولة'}`) : `${n} ${n === 1 ? 'set' : 'sets'}`;
const ltr = s => `<bdi dir="ltr">${s}</bdi>`;
const ICON = {
  workout: '<path d="M3 9v6M6.5 6v12M17.5 6v12M21 9v6M6.5 12h11"/>', library: '<path d="M4 6h10M4 12h7M4 18h10M18 5v13m0 0 3-3m-3 3-3-3"/>', handstand: '<circle cx="12" cy="17" r="2"/><path d="M8 21v-5l4-4 4 4v5M12 12V7m0 0L9.5 2M12 7l2.5-5"/>', progress: '<path d="M3 20h18M5 15l5-5 4 3 6-8"/>',
  gear: '<path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2h5"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', down: '<path d="m6 9 6 6 6-6"/>', play: '<path d="M8 5v14l11-7z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', chart: '<path d="M4 20V10m6 10V4m6 16v-7"/>'
};
const icon = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

// ───────── Dates: plain YYYY-MM-DD strings in local time ─────────
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const plus = (s, n) => { const d = day(s); d.setDate(d.getDate() + n); return iso(d); };
const gap = (a, b) => Math.round((day(b) - day(a)) / 864e5);
const today = () => iso(new Date());
const loc = () => state.lang === 'ar' ? 'ar-KW-u-nu-latn-ca-gregory' : 'en-GB';
const fmt = (s, o = { weekday: 'long', day: 'numeric', month: 'long' }) => new Intl.DateTimeFormat(loc(), o).format(day(s));
const fmtS = s => fmt(s, { weekday: 'short', day: 'numeric', month: 'short' });
const fmtD = s => s ? fmt(s, { day: 'numeric', month: 'short', year: '2-digit' }) : t('earlier');

// ───────── Saved data ─────────
const KEY = 'fkb_gym_plan_state_v3';
const fresh = () => ({ v: 3, lang: 'ar', unit: 'kg', mode: 'auto', start: today(), sessions: [], doneFor: {}, draft: {}, notes: {}, hs: {}, seenRoot: {} });
const num = v => { const s = String(v ?? '').replace(/[٠-٩]/g, c => c.charCodeAt(0) - 1632).replace(/[۰-۹]/g, c => c.charCodeAt(0) - 1776).replace(/[٫,]/g, '.').trim(); if (!s) return null; const n = parseFloat(s); return isFinite(n) && n >= 0 ? n : null; };
const LB = 2.2046226218;
const toKg = v => v == null ? null : state.unit === 'lb' ? v / LB : v;
const show = kg => kg == null ? '-' : String(Math.round((state.unit === 'lb' ? kg * LB : kg) * 100) / 100).replace(/(\.\d)\d*$/, (m, a) => state.unit === 'lb' ? a : m).replace(/\.0$/, '');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

const MONTHS_AR = { 'يناير': 1, 'فبراير': 2, 'مارس': 3, 'أبريل': 4, 'ابريل': 4, 'مايو': 5, 'يونيو': 6, 'يوليو': 7, 'أغسطس': 8, 'اغسطس': 8, 'سبتمبر': 9, 'أكتوبر': 10, 'اكتوبر': 10, 'نوفمبر': 11, 'ديسمبر': 12 };
function oldDate(s) {       // "٣ يناير ٢٠٢٧" from version 2
  const x = String(s || '').replace(/[٠-٩]/g, c => c.charCodeAt(0) - 1632).replace(/[\u200e\u200f،,]/g, ' ');
  const m = Object.keys(MONTHS_AR).find(k => x.includes(k)), n = (x.match(/\d+/g) || []).map(Number), y = n.find(v => v > 999), d = n.find(v => v < 32);
  return m && y && d ? `${y}-${String(MONTHS_AR[m]).padStart(2, '0')}-${String(d).padStart(2, '0')}` : null;
}
function fromV2(o) {
  const s = fresh(); s.notes = o.notes || {}; s.hs = o.hsMilestones || {};
  const ar = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  for (const h of o.history || []) { const d = WEEK[ar.indexOf(h.dayAr)]; if (d) s.sessions.push({ id: uid(), key: d.key, date: oldDate(h.date), raw: h.date, full: h.phase === 2, count: h.completedSets || 0, items: [] }); }
  for (const [id, l] of Object.entries(o.lastLogs || {})) {
    const sets = (l.sets || []).map(r => ({ w: num(r.w), r: num(r.r) })).filter(r => r.w != null || r.r != null); if (!sets.length || !EXERCISES[id]) continue;
    let q = s.sessions.find(x => x.raw === l.date && dayHas(x.key, +id));
    if (!q) { q = { id: uid(), key: null, date: oldDate(l.date), raw: l.date, full: false, count: 0, items: [] }; s.sessions.push(q); }
    q.items.push({ ex: +id, sets });
  }
  for (const q of s.sessions) { delete q.raw; if (q.key && q.date) { const due = nearest(q.key, q.date); if (!(s.doneFor[q.key] > due)) s.doneFor[q.key] = due; } }
  for (const [k, rows] of Object.entries(o.currentLogs || {})) {
    const [key, id] = k.split('_'), d = WEEK.find(w => w.key === key); if (!d || !EXERCISES[id] || !rows.some(r => r.done)) continue;
    (s.draft[key] ??= { at: Date.now(), sets: {}, warm: {} }).sets[id] = rows.map(r => ({ w: r.w || '', r: r.r || '', done: !!r.done }));
  }
  sortSessions(s); return s;
}
function fromRoot(s, o) {       // the older page one folder up keeps { exercise: { date: [[weight, reps]] } }
  const lb = o.unit === 'باوند';
  for (const [id, by] of Object.entries(o.logs || {})) for (const [date, rows] of Object.entries(by || {})) {
    const mark = id + '|' + date; if (!EXERCISES[id] || !/^\d{4}-\d\d-\d\d$/.test(date) || s.seenRoot[mark] || date === today()) continue;
    const sets = (rows || []).filter(Boolean).map(r => ({ w: num(r[0]) == null ? null : num(r[0]) / (lb ? LB : 1), r: num(r[1]) })).filter(r => r.w != null || r.r != null); if (!sets.length) continue;
    s.seenRoot[mark] = 1; const key = WEEK[day(date).getDay()].key; let q = s.sessions.find(x => x.date === date && x.key === key);
    if (!q) { q = { id: uid(), key: WEEK[day(date).getDay()].rest ? null : key, date, full: date > LIGHT_UNTIL, count: 0, items: [] }; s.sessions.push(q); if (q.key && !(s.doneFor[q.key] >= date)) s.doneFor[q.key] = date; }
    if (!q.items.some(i => i.ex === +id)) { q.items.push({ ex: +id, sets }); q.count += sets.length; }
  }
  sortSessions(s);
}
const sortSessions = s => s.sessions.sort((a, b) => (a.date || '') < (b.date || '') ? -1 : (a.date || '') > (b.date || '') ? 1 : 0);
const dayHas = (key, id) => { const d = WEEK.find(w => w.key === key); return !!d && (d.items.some(i => i[0] === id) || (id > 25 && d.hs !== 'none' && !d.rest)); };
const nearest = (key, date) => { const js = WEEK.find(w => w.key === key).js; let n = (js - day(date).getDay() + 7) % 7; if (n > 3) n -= 7; return plus(date, n); };
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
function load() {
  const v3 = read(KEY), v2 = v3 ? null : read('fkb_gym_plan_state_v2') || read('fkb_gym_plan_state_v1');
  const s = v3 ? { ...fresh(), ...v3 } : v2 ? fromV2(v2) : fresh();
  const logs = read('logs'); if (logs && typeof logs === 'object') fromRoot(s, { logs, unit: read('unit') });
  return s;
}
let state = load(), warned = false;
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { if (!warned) toast(t('saveFail')); warned = true; } }

// ───────── The plan on the calendar ─────────
const dayOf = key => WEEK.find(w => w.key === key);
const nameOf = d => d.rest ? t('rest') : d[state.lang];
/** The date a day stands at: the next one that is not done. A workout missed in the last 3 days waits at its own date. */
function dueOf(key, now = today()) {
  const d = dayOf(key), done = state.doneFor[key] || ''; let next = plus(now, (d.js - day(now).getDay() + 7) % 7); const prev = plus(next, -7);
  if (!d.rest && next !== now && prev >= state.start && done < prev && gap(prev, now) <= 3) return prev;
  while (!d.rest && done >= next) next = plus(next, 7); return next;
}
const agenda = () => WEEK.map(d => ({ d, due: dueOf(d.key) })).sort((a, b) => a.due < b.due ? -1 : 1);
const isFull = date => state.mode === 'auto' ? date > LIGHT_UNTIL : state.mode === 'full';
const withHs = (d, date) => d.hs === 'always' || (d.hs === 'full' && isFull(date));
const itemsOf = (d, date) => [...(withHs(d, date) ? HANDSTAND : []), ...d.items];
const setsOf = (it, date) => isFull(date) ? it[1] : 2;
function nextFor(id, after) {       // the next planned day with this exercise
  let best = null; for (const { d, due } of agenda()) { if (d.rest) continue; let x = due; if (x <= after) x = plus(x, 7); if (itemsOf(d, x).some(i => i[0] === id) && (!best || x < best)) best = x; } return best;
}
function firstPick() {
  const now = today(), a = agenda(), w = a.filter(x => !x.d.rest), open = w.find(x => draftDone(x.d.key)); if (open) return open.d.key;
  const on = a.find(x => x.due === now); if (on) return on.d.key; return w[0].d.key;
}

// ───────── Sets being logged ─────────
const blank = () => ({ w: '', r: '', done: false });
const draft = key => state.draft[key] ??= { at: Date.now(), sets: {}, warm: {} };
const draftDone = key => Object.values(state.draft[key]?.sets || {}).some(r => r.some(x => x.done));
function rowsOf(key, it, date) { const r = (state.draft[key]?.sets[it[0]] || []).slice(); while (r.length < setsOf(it, date)) r.push(blank()); return r; }
function editRows(key, id, n) { const s = draft(key).sets, r = s[id] ??= []; while (r.length < n) r.push(blank()); state.draft[key].at = Date.now(); return r; }

// ───────── Comparison ─────────
const isSec = id => EXERCISES[id].unit === 'sec';
function score(id, sets) {
  const u = sets.filter(s => s.w != null || s.r != null); if (!u.length) return null;
  if (isSec(id)) return { top: Math.max(...u.map(s => s.r || 0)), reps: 0 };
  const top = Math.max(...u.map(s => s.w || 0)); return { top, reps: Math.max(0, ...u.filter(s => (s.w || 0) === top).map(s => s.r || 0)) };
}
function timesOf(id) { const out = []; for (const s of state.sessions) { const i = s.items.find(x => x.ex === id), q = i && score(id, i.sets); if (q) out.push({ ...q, date: s.date, key: s.key, full: s.full, sets: i.sets }); } return out; }
/** Change between two times: weight first, then reps at the same weight. */
function diff(id, a, b) {
  const d = b.top - a.top; if (Math.abs(d) > .01) return { dir: d > 0 ? 1 : -1, n: isSec(id) ? Math.abs(d) : show(Math.abs(d)), unit: t(isSec(id) ? 'sec' : state.unit) };
  const r = b.reps - a.reps; if (!isSec(id) && r && a.reps && b.reps) return { dir: r > 0 ? 1 : -1, n: Math.abs(r), unit: t('reps') }; return { dir: 0 };
}
const chip = d => d ? `<span class="delta ${d.dir > 0 ? 'up' : d.dir < 0 ? 'down' : 'eq'}">${d.dir ? `${ltr((d.dir > 0 ? '▲ +' : '▼ −') + d.n)} ${d.unit}` : '= ' + t('eq')}</span>` : '';
const setText = (id, s) => isSec(id) ? `${s.r ?? '-'}` : `${show(s.w)}×${s.r ?? '-'}`;
const topText = (id, e) => isSec(id) ? `${e.top} ${t('sec')}` : `${show(e.top)} ${t(state.unit)}`;
function liveCompare(key, it, date) {
  const id = it[0], p = timesOf(id).at(-1); if (!p) return `<p class="muted">${t('first')}</p>`;
  const rows = rowsOf(key, it, date).map(r => ({ w: toKg(num(r.w)), r: num(r.r) })).filter(r => isSec(id) ? r.r != null : r.w != null), now = score(id, rows);
  return `<div class="cmp-line"><span>${t('last')}, ${p.date ? fmtS(p.date) : t('earlier')}</span><b>${ltr(p.sets.map(s => setText(id, s)).join('  ·  '))}</b></div>${now ? `<div class="cmp-line"><span>${t('today')}: ${topText(id, now)}</span>${chip(diff(id, p, now))}</div>` : ''}`;
}
function hitTop(it) { const p = timesOf(it[0]).at(-1); return !isSec(it[0]) && p && p.full && p.sets.length >= it[1] && p.sets.every(s => s.w && s.r >= it[3]); }

// ───────── Finishing a day ─────────
function finish(key, on = today(), auto = false) {
  const d = dayOf(key), due = dueOf(key, on), items = itemsOf(d, due), before = JSON.stringify(state), out = [], cmp = []; let count = 0;
  for (const it of items) {
    const rows = rowsOf(key, it, due); count += rows.filter(r => r.done).length;
    const sets = rows.filter(r => r.done || num(r.w) != null || num(r.r) != null).map(r => ({ w: isSec(it[0]) ? null : toKg(num(r.w)), r: num(r.r) })).filter(s => s.w != null || s.r != null);
    if (sets.length) { const p = timesOf(it[0]).at(-1); out.push({ ex: it[0], sets }); cmp.push({ id: it[0], now: score(it[0], sets), d: p ? diff(it[0], p, score(it[0], sets)) : null }); }
  }
  state.sessions.push({ id: uid(), key, date: on, due, full: isFull(due), count, items: out }); sortSessions(state);
  state.doneFor[key] = due; delete state.draft[key]; save(); return { before, count, cmp, due, auto };
}
/** A workout that was logged on an earlier day but never finished is saved under that day. */
function sweep() {
  const now = today(); let msg = '';
  for (const d of WEEK) { const q = state.draft[d.key]; if (!q || d.rest) continue; const on = iso(new Date(q.at)); if (on >= now || Date.now() - q.at < 5 * 36e5) continue; if (draftDone(d.key)) { finish(d.key, on, true); msg = t('autoSaved', { w: nameOf(d), d: fmtS(on) }); } else { delete state.draft[d.key]; save(); } }
  return msg;
}

// ───────── 3D ─────────
const V = { p: null, canvas: null, id: null, ready: false, paused: false, slow: false, mistake: '', fail: false, turn: 0, boot: null };
async function bootPlayer() {
  if (V.p) return V.p;
  return V.boot ??= (async () => {
    const { ExercisePlayer } = await import('./3d/player.js'); V.canvas = document.createElement('canvas'); V.canvas.className = 'live';
    const p = new ExercisePlayer(V.canvas, { data: './3d' }); p.controls.enableZoom = false; V.canvas.style.touchAction = 'pan-y';
    V.canvas.addEventListener('webglcontextlost', () => { V.id = null; V.p = null; V.boot = null; V.canvas.remove(); setTimeout(stage, 800); }, { once: true }); return V.p = p;
  })();
}
/** Puts the one live player into the stage that is on screen. Pictures stay below it until it is ready. */
async function stage() {
  const host = document.querySelector('#sheet.open [data-stage]') || (document.querySelector('.sheet-wrap.open') ? null : document.querySelector('#root [data-stage]'));
  const turn = ++V.turn; if (!host || document.hidden) { V.p?.pause(); return; }
  const id = +host.dataset.stage; if (media[id]) { V.p?.pause(); return; }
  const fail = () => { host.classList.remove('busy'); host.querySelector('.stage-msg').textContent = t('no3d'); };
  if (V.id !== id) { host.classList.add('busy'); V.mistake = ''; V.ready = false; }
  let p; try { p = await bootPlayer(); } catch { V.boot = null; if (turn === V.turn) fail(); return; }
  if (turn !== V.turn) return;
  if (V.canvas.parentNode !== host) { V.canvas.classList.toggle('on', V.id === id && V.ready); host.append(V.canvas); }
  if (V.id !== id || !V.ready) {
    V.id = id; const ex = EXERCISES[id];
    try { const ok = await p.load(ex.clip, 'male', ex.muscles.map(m => m[1])); if (!ok || turn !== V.turn) { if (V.id === id) V.id = null; return; } }
    catch { if (V.id === id) V.id = null; if (turn === V.turn) fail(); return; }
    V.ready = true;
  }
  p.speed = V.slow ? .4 : 1; V.paused ? p.pause() : p.play(); host.classList.remove('busy'); requestAnimationFrame(() => V.canvas.classList.add('on')); marks();
}
function marks() {
  document.querySelectorAll('[data-act=pause]').forEach(b => { b.innerHTML = icon(V.paused ? 'play' : 'pause'); b.setAttribute('aria-label', t(V.paused ? 'play' : 'pause')); });
  document.querySelectorAll('[data-act=slow]').forEach(b => b.setAttribute('aria-pressed', V.slow));
  document.querySelectorAll('[data-act=form]').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === V.mistake));
}
function stageHtml(ex) {
  const m = media[ex.id]; if (m) return `<div class="stage own">${mediaHtml(m)}</div>`;
  return `<div class="stage" data-stage="${ex.id}"><img src="./3d/posters/${ex.id}.webp" alt="${esc(ex[state.lang])}" /><span class="spin"></span><span class="stage-msg"></span></div>
  <div class="stage-bar"><button class="round" data-act="pause">${icon('pause')}</button><button class="pill" data-act="slow" aria-pressed="false">${t('slow')}</button><span class="muted small">${t('drag')}</span></div>
  ${ex.mistakes.length ? `<div class="forms" role="group" aria-label="${t('mistakes')}"><button class="pill good" data-act="form" data-m="" aria-pressed="true">${t('correct')}</button>${ex.mistakes.map(x => `<button class="pill bad" data-act="form" data-m="${x[0]}" aria-pressed="false">${x[state.lang === 'ar' ? 3 : 2]}</button>`).join('')}</div>` : ''}`;
}

// ───────── Own photos and videos ─────────
const media = {}; let dbP;
const db = () => dbP ??= new Promise((ok, no) => { const r = indexedDB.open('GymPlanMediaDB', 1); r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains('media')) r.result.createObjectStore('media', { keyPath: 'id' }); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const store = async (mode, f) => { const d = await db(); return new Promise((ok, no) => { const x = d.transaction('media', mode), q = f(x.objectStore('media')); x.oncomplete = () => ok(q.result); x.onerror = () => no(x.error); }); };
const asMedia = r => r.blob ? { type: (r.mime || '').startsWith('video') ? 'video' : 'image', src: URL.createObjectURL(r.blob) } : { type: 'url', src: r.url };
async function loadMedia() { try { for (const r of await store('readonly', s => s.getAll())) media[r.id] = asMedia(r); } catch { } }
const webUrl = s => { try { const u = new URL(s); return /^https?:$/.test(u.protocol) ? u : null; } catch { return null; } };
function mediaHtml(m) {
  if (m.type === 'image') return `<img src="${esc(m.src)}" alt="" />`; if (m.type === 'video') return `<video src="${esc(m.src)}" controls playsinline loop muted></video>`;
  const u = webUrl(m.src); if (!u) return ''; const h = u.hostname.replace(/^(www|m)\./, ''), id = h === 'youtu.be' ? u.pathname.slice(1) : h === 'youtube.com' ? (u.pathname.match(/^\/(?:shorts|embed)\/([\w-]+)/)?.[1] || u.searchParams.get('v')) : null;
  if (id) return `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(id)}" allowfullscreen loading="lazy" title="YouTube"></iframe>`; return /\.(mp4|webm|mov)$/i.test(u.pathname) ? `<video src="${esc(u.href)}" controls playsinline loop></video>` : `<img src="${esc(u.href)}" alt="" />`;
}

// ───────── Timer: counts to a clock time, so it stays right when the screen was off ─────────
const clock = { end: 0, left: 0, paused: false, id: 0 }; let audio;
function startTimer(sec, label) { clearInterval(clock.id); try { audio ??= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch { } Object.assign(clock, { end: Date.now() + sec * 1000, paused: false, id: setInterval(tick, 250) }); document.getElementById('tLabel').textContent = label; document.getElementById('timer').hidden = false; tick(); }
function tick() {
  const left = clock.paused ? clock.left : Math.max(0, clock.end - Date.now()), s = Math.ceil(left / 1000); document.getElementById('tClock').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; document.getElementById('tPause').textContent = t(clock.paused ? 'resume' : 'pause');
  if (left <= 0 && !clock.paused) { clearInterval(clock.id); document.getElementById('timer').hidden = true; beep(); toast(t('timeUp')); }
}
function beep() { try { [0, .22, .44].forEach(d => { const o = audio.createOscillator(), g = audio.createGain(), n = audio.currentTime + d; o.frequency.value = 880; g.gain.setValueAtTime(.18, n); g.gain.exponentialRampToValueAtTime(.001, n + .16); o.connect(g).connect(audio.destination); o.start(n); o.stop(n + .17); }); } catch { } navigator.vibrate?.([200, 100, 200]); }
let wake; const keepAwake = async () => { try { if (!document.hidden && Object.keys(state.draft).some(draftDone)) wake = await navigator.wakeLock?.request('screen'); } catch { } };

// ───────── Screens ─────────
let tab = 'workout', pick = null, openEx = null, warm = false, query = '', group = '', month = null, sheetFor = null, lastFinish = null, seenDay = today();
const $ = s => document.querySelector(s);
const label = date => { const n = gap(today(), date); return n === 0 ? t('today') : n === 1 ? t('tomorrow') : n < 0 ? t('late') : ''; };
const target = it => `${it[2]}-${it[3]}${isSec(it[0]) ? ' ' + t('sec') : ''}`;
const thumb = id => `<img class="thumb" src="./3d/posters/${id}.webp" alt="" loading="lazy" />`;
const names = ex => `<span class="n1" dir="${state.lang === 'ar' ? 'rtl' : 'ltr'}">${ex[state.lang]}</span>${state.lang === 'ar' ? `<span class="n2" dir="ltr">${ex.en}</span>` : ''}`;

function workoutHtml() {
  const a = agenda(); if (!pick || !dayOf(pick)) pick = firstPick(); const d = dayOf(pick), due = dueOf(pick), now = today(), n = gap(now, due);
  const strip = `<div class="strip" role="tablist">${a.map(x => `<button class="chip ${x.d.rest ? 'rest' : ''} ${gap(now, x.due) < 0 ? 'late' : ''}" role="tab" aria-selected="${x.d.key === pick}" data-act="day" data-k="${x.d.key}"><span class="c0">${label(x.due) || '&nbsp;'}</span><span class="c1">${fmt(x.due, { weekday: 'long' })}</span><span class="c2">${fmt(x.due, { day: 'numeric', month: 'short' })}</span><span class="c3">${nameOf(x.d)}</span></button>`).join('')}</div>`;
  const did = state.sessions.filter(s => s.date === now && s.key).at(-1), ok = did && did.key === pick || did && n > 0 ? `<p class="done-note">${icon('check')}<span>${t('doneToday', { w: nameOf(dayOf(did.key)) })}</span></p>` : '';
  if (d.rest) { const nx = a.find(x => !x.d.rest); return strip + `<section class="restday"><p class="eyebrow">${fmt(due)}</p><h2>${t('restDay')}</h2><p>${t('restText')}</p><button class="btn" data-act="day" data-k="${nx.d.key}">${t('goNext')}: ${nameOf(nx.d)}, ${fmtS(nx.due)}</button></section>`; }
  const items = itemsOf(d, due), all = items.map(i => rowsOf(pick, i, due)), tot = all.flat().length, done = all.flat().filter(r => r.done).length, hs = withHs(d, due);
  if (openEx === null) openEx = (items.find((i, j) => !all[j].every(r => r.done)) || [0])[0];
  const w = [['w1', t('w1')], ['w2', t('w2', { x: EXERCISES[d.items[0][0]][state.lang] })]]; if (hs) w.push(['w3', t('w3')]); const wd = state.draft[pick]?.warm || {};
  return `${strip}${ok}<section class="head"><p class="eyebrow">${fmt(due)}</p><h2>${nameOf(d)}</h2>
    <div class="bar" role="progressbar" aria-valuenow="${done}" aria-valuemax="${tot}"><i style="width:${tot ? done / tot * 100 : 0}%"></i></div><p class="small muted">${ltr(`${done} / ${tot}`)} ${t('sets')}</p>
    ${n < 0 ? `<p class="callout warn">${t('lateNote', { d: fmtS(due), n: fmtS(plus(due, 7)) })}</p>` : n > 0 && !ok ? `<p class="callout">${t('earlyNote', { d: fmtS(due) })}</p>` : ''}
    <p class="small">${isFull(due) ? t('fullNote') : t('lightNote', { d: fmtS(LIGHT_UNTIL) })}</p></section>
    <section class="fold"><button class="fold-head" data-act="warm" aria-expanded="${warm}"><b>${t('warmup')}</b><span class="small muted">${ltr(`${w.filter(x => wd[x[0]]).length} / ${w.length}`)}</span>${icon('down')}</button>${warm ? `<div class="fold-body">${w.map(x => `<label class="tick"><input type="checkbox" data-in="warm" data-w="${x[0]}" ${wd[x[0]] ? 'checked' : ''}/><span>${x[1]}</span></label>`).join('')}<p class="small muted">${t('rules')}</p></div>` : ''}</section>
    ${hs ? `<h3 class="block">${t('hsBlock')}</h3>${d.hs === 'full' ? `<p class="small muted">${t('hsFri')}</p>` : ''}${HANDSTAND.map(i => cardHtml(i, due)).join('')}` : ''}
    <h3 class="block">${t('mainBlock')}</h3>${d.items.map(i => cardHtml(i, due)).join('')}
    <button class="btn big" data-act="finish">${icon('check')}${t('finish')}</button>`;
}
function cardHtml(it, due) {
  const id = it[0], ex = EXERCISES[id], rows = rowsOf(pick, it, due), done = rows.filter(r => r.done).length, all = done === rows.length, open = openEx === id, p = timesOf(id).at(-1), sec = isSec(id);
  const head = `<button class="ex-head" data-act="open" data-id="${id}" aria-expanded="${open}">${open ? '' : thumb(id)}<span class="ex-name">${names(ex)}<span class="small muted">${ltr(`${setsOf(it, due)} × ${it[2]}-${it[3]}`)}${sec ? ' ' + t('sec') : ''}${isFull(due) ? '' : `, ${t('lightTag')}`}${!open && p ? ` · ${t('last')} ${topText(id, p)}` : ''}</span></span><span class="count ${all ? 'ok' : ''}">${all ? icon('check') : ltr(`${done}/${rows.length}`)}</span></button>`;
  if (!open) return `<article class="ex ${all ? 'all' : ''}" id="ex${id}">${head}</article>`;
  const nx = nextFor(id, due), pr = p?.sets || [];
  return `<article class="ex open ${all ? 'all' : ''}" id="ex${id}">${head}${stageHtml(ex)}<p class="cue">${ex[state.lang === 'ar' ? 'cueAr' : 'cueEn']}</p>${isFull(due) && hitTop(it) ? `<p class="callout good">${t('overload')}</p>` : ''}
    <div class="sets ${sec ? 'sec' : ''}"><div class="set hd"><span>${t('set')}</span>${sec ? '' : `<span>${t('weight')} (${t(state.unit)})</span>`}<span>${t(sec ? 'sec' : 'reps')}</span><span></span></div>
    ${rows.map((r, i) => { const q = pr[i]; return `<div class="set ${r.done ? 'done' : ''}"><span class="idx">${i + 1}</span>${sec ? '' : `<input inputmode="decimal" autocomplete="off" data-in="w" data-id="${id}" data-i="${i}" value="${esc(r.w)}" placeholder="${q?.w != null ? show(q.w) : '-'}" aria-label="${t('weight')} ${i + 1}"/>`}<input inputmode="numeric" autocomplete="off" data-in="r" data-id="${id}" data-i="${i}" value="${esc(r.r)}" placeholder="${q?.r ?? `${it[2]}-${it[3]}`}" aria-label="${t(sec ? 'sec' : 'reps')} ${i + 1}"/><button class="tickbtn" data-act="done" data-id="${id}" data-i="${i}" aria-pressed="${r.done}" aria-label="${t('set')} ${i + 1}">${icon('check')}</button></div>`; }).join('')}</div>
    <div class="cmp" id="cmp${id}">${liveCompare(pick, it, due)}</div>
    <div class="row"><button class="pill" data-act="add" data-id="${id}">${icon('plus')}${t('addSet')}</button><button class="pill" data-act="sheet" data-id="${id}">${icon('chart')}${t('compare')}</button>${sec ? `<button class="pill" data-act="hold" data-s="${it[3]}">${icon('clock')}${t('holdTimer', { n: it[3] })}</button>` : ''}</div>
    <input class="note" data-in="note" data-id="${id}" value="${esc(state.notes[id])}" placeholder="${t('note')}" aria-label="${t('note')}"/>${nx ? `<p class="small muted next">${t('nextTime', { d: fmt(nx) })}</p>` : ''}</article>`;
}
const AZ = Object.values(EXERCISES).sort((a, b) => a.en.localeCompare(b.en, 'en'));
const plain = s => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/[\u064b-\u0652]/g, '');
function listHtml() {
  const q = plain(query.trim()), hit = AZ.filter(e => (!group || e.group === group) && (!q || q.split(/\s+/).every(w => plain([e.en, e.ar, ...GROUPS[e.group], ...e.muscles.flatMap(m => [m[0], MUSCLE_AR[m[0]]])].join(' ')).includes(w)))); if (!hit.length) return `<p class="empty">${t('none')}</p>`;
  let L = ''; return hit.map(e => `${e.en[0] !== L ? `<h3 class="letter" dir="ltr">${L = e.en[0]}</h3>` : ''}<button class="lib" data-act="sheet" data-id="${e.id}">${thumb(e.id)}<span class="ex-name"><span class="n1" dir="ltr">${e.en}</span>${state.lang === 'ar' ? `<span class="n2">${e.ar}</span>` : ''}<span class="small muted">${GROUPS[e.group][li()]}</span></span></button>`).join('');
}
const libraryHtml = () => `<h2 class="page">${t('library')}</h2><input class="search" type="search" data-in="q" value="${esc(query)}" placeholder="${t('search')}" aria-label="${t('search')}"/><div class="forms">${[['', t('all')], ...Object.entries(GROUPS).map(([k, v]) => [k, v[li()]])].map(([k, v]) => `<button class="pill" data-act="group" data-g="${k}" aria-pressed="${group === k}">${v}</button>`).join('')}</div><div id="list">${listHtml()}</div>`;
const handstandHtml = () => `<h2 class="page">${t('handstand')}</h2><p>${t('hsWhen')}</p><p>${t('w3')}.</p><div class="row"><button class="pill" data-act="t" data-s="120" data-l="wristT">${icon('clock')}${t('wristT')}</button><button class="pill" data-act="t" data-s="600" data-l="sessT">${icon('clock')}${t('sessT')}</button></div>
  ${HANDSTAND.map(i => `<button class="lib" data-act="sheet" data-id="${i[0]}">${thumb(i[0])}<span class="ex-name">${names(EXERCISES[i[0]])}<span class="small muted">${ltr(`${i[1]} × ${i[2]}-${i[3]}`)} ${t('sec')}</span></span></button>`).join('')}
  <h3 class="block">${t('hsNext')}</h3><ol class="steps">${HS_STEPS.map(s => `<li><label class="tick"><input type="checkbox" data-in="hs" data-k="${s[0]}" ${state.hs[s[0]] ? 'checked' : ''}/><span><b>${s[1 + li()]}</b><span class="small muted">${s[3 + li()]}</span></span></label></li>`).join('')}</ol><p class="callout warn">${t('hsSafe')}</p>`;
function calendarHtml() {
  month ??= today().slice(0, 7); const first = month + '-01', lead = day(first).getDay(), len = new Date(+month.slice(0, 4), +month.slice(5), 0).getDate(), now = today(), done = new Set(state.sessions.filter(s => s.date).map(s => s.date)), due = Object.fromEntries(WEEK.filter(d => !d.rest).map(d => [d.js, dueOf(d.key)])); let c = '';
  for (let i = 0; i < 7; i++) c += `<span class="dow">${fmt(plus('2027-01-03', i), { weekday: 'narrow' })}</span>`;
  for (let i = 0; i < lead; i++) c += '<span></span>';
  for (let i = 1; i <= len; i++) { const s = `${month}-${String(i).padStart(2, '0')}`, js = day(s).getDay(), plan = due[js] && s >= due[js], is = done.has(s); c += `<button class="cell ${is ? 'is' : plan ? 'plan' : ''} ${s === now ? 'now' : ''}" ${is || plan ? '' : 'disabled'} data-act="cell" data-d="${s}" aria-label="${fmt(s)}${is ? ', ' + t('calDone') : plan ? ', ' + nameOf(WEEK[js]) : ''}">${i}</button>`; }
  return `<div class="cal-head"><button class="round" data-act="mon" data-n="-1" aria-label="${fmt(plus(first, -1), { month: 'long' })}">${icon('down')}</button><b>${fmt(first, { month: 'long', year: 'numeric' })}</b><button class="round nxt" data-act="mon" data-n="1" aria-label="${fmt(plus(first, 32), { month: 'long' })}">${icon('down')}</button></div><div class="cal">${c}</div><p class="key small muted"><i class="is"></i>${t('calDone')}<i class="plan"></i>${t('calPlan')}</p>`;
}
function progressHtml() {
  const now = today(), sun = plus(now, -day(now).getDay()), wk = new Set(state.sessions.filter(s => s.key && s.date >= sun).map(s => s.key)).size, real = state.sessions.filter(s => s.key);
  const cmp = AZ.map(e => ({ e, x: timesOf(e.id) })).filter(q => q.x.length);
  return `<h2 class="page">${t('progress')}</h2><div class="stats"><div><b>${ltr(`${wk} / 5`)}</b><span>${t('thisWeek')}</span></div><div><b>${real.length}</b><span>${t('total')}</span></div></div>
  <h3 class="block">${t('cmpAll')}</h3>${cmp.length ? cmp.map(({ e, x }) => `<button class="lib slim" data-act="sheet" data-id="${e.id}"><span class="ex-name"><span class="n1" dir="ltr">${e.en}</span><span class="small muted">${x.length > 1 ? `${ltr([x.at(-2), x.at(-1)].map(q => isSec(e.id) ? q.top : show(q.top)).join(' → '))} ${t(isSec(e.id) ? 'sec' : state.unit)}` : topText(e.id, x[0])}</span></span>${x.length > 1 ? chip(diff(e.id, x.at(-2), x.at(-1))) : `<span class="small muted">${t('newx')}</span>`}</button>`).join('') : `<p class="empty">${t('noHist')}</p>`}
  <h3 class="block">${t('calendar')}</h3>${calendarHtml()}
  <h3 class="block">${t('log')}</h3>${state.sessions.length ? state.sessions.slice().reverse().map(s => `<details class="log" data-date="${s.date || ''}"><summary><span><b>${s.key ? nameOf(dayOf(s.key)) : t('mainBlock')}</b><span class="small muted">${s.date ? fmt(s.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : t('earlier')}</span></span><span class="small">${nSets(s.count)}</span></summary>${s.items.map(i => `<p class="cmp-line"><span>${EXERCISES[i.ex][state.lang]}</span><b>${ltr(i.sets.map(x => setText(i.ex, x)).join('  ·  '))}</b></p>`).join('')}<button class="pill bad" data-act="del" data-id="${s.id}">${t('del')}</button></details>`).join('') : `<p class="empty">${t('noLog')}</p>`}`;
}

// ───────── Exercise page with every time it was done ─────────
function chartHtml(id, x) {
  const pts = x.slice(-24); if (pts.length < 2) return ''; const W = 340, H = 150, l = 38, r = 14, tp = 22, b = 24, conv = v => isSec(id) ? v : state.unit === 'lb' ? v * LB : v, ys = pts.map(p => conv(p.top)); let lo = Math.min(...ys), hi = Math.max(...ys); if (hi - lo < 1) { lo = Math.max(0, lo - 2); hi += 2; } 
  const X = i => l + i * (W - l - r) / (pts.length - 1), Y = v => tp + (hi - v) * (H - tp - b) / (hi - lo), f = v => String(Math.round(v * 10) / 10), end = pts.length - 1, sh = d => d ? fmt(d, { day: 'numeric', month: 'short' }) : '';
  return `<figure><figcaption class="small muted">${t(isSec(id) ? 'chartS' : 'chartW')} (${t(isSec(id) ? 'sec' : state.unit)})</figcaption><svg class="chart" viewBox="0 0 ${W} ${H}" direction="ltr" role="img" aria-label="${t(isSec(id) ? 'chartS' : 'chartW')}">${[lo, hi].map(v => `<line class="grid" x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${l - 6}" y="${Y(v) + 4}" text-anchor="end">${f(v)}</text>`).join('')}<polyline points="${ys.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}"/>${ys.map((v, i) => `<g class="pt" tabindex="0" data-act="pt" data-t="${esc(`${topText(id, pts[i])}, ${sh(pts[i].date) || t('earlier')}`)}"><circle class="hit" cx="${X(i)}" cy="${Y(v)}" r="16"/><circle cx="${X(i)}" cy="${Y(v)}" r="4.5"/></g>`).join('')}<text class="val" x="${X(end)}" y="${Y(ys[end]) - 10}" text-anchor="end">${f(ys[end])}</text><text x="${l}" y="${H - 6}">${sh(pts[0].date)}</text><text x="${W - r}" y="${H - 6}" text-anchor="end">${sh(pts[end].date)}</text></svg><p class="pt-note small" aria-live="polite"></p></figure>`;
}
function exSheet(id) {
  const ex = EXERCISES[id], x = timesOf(id), best = x.reduce((a, b) => !a || b.top > a.top || b.top === a.top && b.reps > a.reps ? b : a, null), at = agenda().filter(q => !q.d.rest).map(q => [q, [...HANDSTAND, ...q.d.items].find(i => i[0] === id)]).filter(([q, i]) => i && itemsOf(q.d, q.due).some(j => j[0] === id));
  return `<header class="sheet-head"><div>${names(ex)}</div><button class="round" data-act="close" aria-label="${t('close')}">${icon('x')}</button></header>${stageHtml(ex)}<p class="cue">${ex[state.lang === 'ar' ? 'cueAr' : 'cueEn']}</p>
  <div class="tags">${ex.muscles.map((m, i) => `<span class="tag ${i ? '' : 'main'}">${state.lang === 'ar' ? MUSCLE_AR[m[0]] : m[0]}</span>`).join('')}</div>
  <h3 class="block">${t('history')}</h3>${x.length ? `<div class="stats three"><div><b>${topText(id, x.at(-1))}</b><span>${t('latest')}</span></div><div><b>${topText(id, best)}</b><span>${t('best')}</span></div><div><b>${x.length > 1 ? chip(diff(id, x[0], x.at(-1))) : '-'}</b><span>${t('change')}</span></div></div>${chartHtml(id, x)}
  <div class="tbl"><table><thead><tr><th>${t('date')}</th><th>${t('sets')}</th><th>${t('top')}</th><th></th></tr></thead><tbody>${x.map((e, i) => `<tr><td>${fmtD(e.date)}</td><td>${ltr(e.sets.map(s => setText(id, s)).join(', '))}</td><td>${topText(id, e)}</td><td>${i ? chip(diff(id, x[i - 1], e)) : ''}</td></tr>`).reverse().join('')}</tbody></table></div>` : `<p class="empty">${t('noHist')}</p>`}
  <h3 class="block">${t('days')}</h3>${at.map(([q, i]) => `<p class="cmp-line"><span>${fmtS(q.due)}: ${nameOf(q.d)}</span><b>${ltr(`${setsOf(i, q.due)} × ${i[2]}-${i[3]}`)}</b></p>`).join('')}
  <details class="log"><summary><b>${t('media')}</b>${icon('down')}</summary><label class="btn ghost">${t('mediaFile')}<input type="file" accept="image/*,video/*" data-in="file" data-id="${id}" hidden/></label><p class="small muted">${t('mediaUrl')}</p><div class="row"><input class="note" type="url" dir="ltr" id="mUrl" placeholder="https://"/><button class="pill" data-act="url" data-id="${id}">${t('save')}</button></div>${media[id] ? `<button class="pill bad" data-act="unmedia" data-id="${id}">${t('back3d')}</button>` : ''}</details>`;
}
const seg = (act, now, o) => `<div class="seg" role="group">${o.map(([v, l]) => `<button data-act="${act}" data-v="${v}" aria-pressed="${now === v}">${l}</button>`).join('')}</div>`;
const settingsHtml = () => `<header class="sheet-head"><h2>${t('settings')}</h2><button class="round" data-act="close" aria-label="${t('close')}">${icon('x')}</button></header>
  <h3 class="block">${t('language')}</h3>${seg('lang', state.lang, [['ar', 'العربية'], ['en', 'English']])}<h3 class="block">${t('unit')}</h3>${seg('unit', state.unit, [['kg', t('kg')], ['lb', t('lb')]])}<h3 class="block">${t('plan')}</h3>${seg('mode', state.mode, [['auto', t('pAuto')], ['light', t('pLight')], ['full', t('pFull')]])}
  ${canStore() ? `<h3 class="block">${t('offline')}</h3><p class="small" id="off"></p>` : ''}
  <h3 class="block">${t('backup')}</h3><p class="small muted">${t('backupText')}</p><div class="row"><button class="btn ghost" data-act="export">${t('exportB')}</button><label class="btn ghost">${t('importB')}<input type="file" accept="application/json,.json" data-in="import" hidden/></label></div>
  <h3 class="block">${t('version')}</h3><p class="small muted">${BUILD ? ltr(new Date(BUILD * 1000).toISOString().slice(0, 16).replace('T', ' ')) : 'dev'}</p><div id="upd">${updHtml()}</div>`;
const timerHtml = () => `<header class="sheet-head"><h2>${t('timer')}</h2><button class="round" data-act="close" aria-label="${t('close')}">${icon('x')}</button></header><p class="small muted">${t('rules')}</p><div class="times">${[20, 30, 40, 60, 90, 120, 150, 180, 300].map(s => `<button class="btn ghost" data-act="t" data-s="${s}" data-l="${s < 60 ? 'hold' : s === 300 ? 'warmup' : 'timer'}">${s < 60 ? s + ' ' + t('sec') : ltr(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`)}</button>`).join('')}</div>`;
function doneHtml({ count, cmp, due }, key) {
  const nx = agenda().find(x => !x.d.rest); return `<header class="sheet-head"><h2>${t('doneTitle')}</h2><button class="round" data-act="close" aria-label="${t('close')}">${icon('x')}</button></header><p>${nameOf(dayOf(key))}: ${nSets(count)}</p>${cmp.map(c => `<p class="cmp-line"><span>${EXERCISES[c.id][state.lang]}</span><span><b>${topText(c.id, c.now)}</b> ${c.d ? chip(c.d) : `<span class="small muted">${t('newx')}</span>`}</span></p>`).join('')}
  <div class="stats"><div><b>${fmtS(nx.due)}</b><span>${t('nextW')}: ${nameOf(nx.d)}</span></div><div><b>${fmtS(dueOf(key))}</b><span>${t('back')}</span></div></div><div class="row"><button class="btn" data-act="close">${t('cont')}</button><button class="btn ghost" data-act="undo">${t('undo')}</button></div>`;
}
function openSheet(html, id = null) { const el = $('#sheet'); el.querySelector('.sheet').innerHTML = html; if (!el.classList.contains('open')) { el.classList.add('open'); document.body.classList.add('locked'); history.pushState({ sheet: 1 }, ''); } el.querySelector('.sheet').scrollTop = 0; sheetFor = id; el.querySelector('[data-act=close]')?.focus({ preventScroll: true }); stage(); }
function shut() { const el = $('#sheet'); if (!el.classList.contains('open')) return; el.classList.remove('open'); document.body.classList.remove('locked'); el.querySelector('.sheet').innerHTML = ''; sheetFor = null; stage(); }
const closeSheet = () => { if (history.state?.sheet) history.back(); else shut(); };

function shell() {
  document.documentElement.lang = state.lang; document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr'; document.title = t('app'); $('#brand').textContent = t('app'); $('#langBtn').textContent = state.lang === 'ar' ? 'EN' : 'عربي'; $('#langBtn').lang = state.lang === 'ar' ? 'en' : 'ar';
  $('#nav').innerHTML = ['workout', 'library', 'handstand', 'progress'].map(k => `<button data-act="tab" data-k="${k}" ${tab === k ? 'aria-current="page"' : ''}>${icon(k)}<span>${t(k)}</span></button>`).join(''); $('#timeBtn').setAttribute('aria-label', t('timer')); $('#setBtn').setAttribute('aria-label', t('settings')); $('#installBtn').textContent = t('install');
}
function render() {
  const strip = $('.strip')?.scrollLeft; shell(); $('#root').innerHTML = { workout: workoutHtml, library: libraryHtml, handstand: handstandHtml, progress: progressHtml }[tab](); if (strip != null && $('.strip')) $('.strip').scrollLeft = strip; stage();
}
let toastId; function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('show'); clearTimeout(toastId); toastId = setTimeout(() => e.classList.remove('show'), 3200); }
const showChip = () => $('.chip[aria-selected=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
const itemNow = id => itemsOf(dayOf(pick), dueOf(pick)).find(i => i[0] === id);

// ───────── Taps ─────────
const ACT = {
  tab: e => { tab = e.k; render(); scrollTo(0, 0); }, day: e => { pick = e.k; openEx = null; warm = false; render(); showChip(); }, warm: () => { warm = !warm; render(); },
  open: e => { const id = +e.id; openEx = openEx === id ? 0 : id; render(); if (openEx) $('#ex' + id).scrollIntoView({ block: 'start', behavior: 'smooth' }); },
  done: e => {
    const id = +e.id, i = +e.i, it = itemNow(id), due = dueOf(pick), rows = editRows(pick, id, Math.max(i + 1, setsOf(it, due))), r = rows[i], p = timesOf(id).at(-1)?.sets[i]; r.done = !r.done;
    if (r.done) {       // an empty field takes the number it shows
      if (!isSec(id) && num(r.w) == null) r.w = rows[i - 1]?.w || (p?.w != null ? show(p.w) : ''); if (num(r.r) == null && p?.r != null) r.r = String(p.r);
      const left = itemsOf(dayOf(pick), due).some(x => rowsOf(pick, x, due).some(y => !y.done)); if (left) startTimer(EXERCISES[id].rest, t('timer')); keepAwake();
      if (rows.every(x => x.done)) { save(); const list = itemsOf(dayOf(pick), due), n = list.findIndex(x => x[0] === id), nx = [...list.slice(n + 1), ...list.slice(0, n)].find(x => !rowsOf(pick, x, due).every(y => y.done)); openEx = nx ? nx[0] : 0; render(); (nx ? $('#ex' + nx[0]) : $('[data-act=finish]')).scrollIntoView({ block: nx ? 'start' : 'center', behavior: 'smooth' }); return; }
    }
    save(); render();
  },
  add: e => { const id = +e.id, n = rowsOf(pick, itemNow(id), dueOf(pick)).length; editRows(pick, id, n + 1); save(); render(); },
  hold: e => startTimer(+e.s, t('hold')), t: e => { startTimer(+e.s, t(e.l)); closeSheet(); }, sheet: e => openSheet(exSheet(+e.id), +e.id), close: closeSheet,
  finish: () => { if (!draftDone(pick) && !Object.values(state.draft[pick]?.sets || {}).some(r => r.some(x => num(x.w) != null || num(x.r) != null)) && !confirm(t('finishEmpty'))) return; const key = pick, r = lastFinish = { ...finish(key), key }; clearInterval(clock.id); $('#timer').hidden = true; wake?.release?.(); pick = agenda().find(x => !x.d.rest).d.key; openEx = null; warm = false; render(); $('.strip').scrollLeft = 0; showChip(); scrollTo(0, 0); openSheet(doneHtml(r, key)); },
  undo: () => { if (!lastFinish) return; state = JSON.parse(lastFinish.before); pick = lastFinish.key; lastFinish = null; openEx = null; save(); closeSheet(); render(); toast(t('undone')); },
  pause: () => { V.paused = !V.paused; V.paused ? V.p?.pause() : V.p?.play(); marks(); }, slow: () => { V.slow = !V.slow; if (V.p) V.p.speed = V.slow ? .4 : 1; marks(); },
  form: e => { if (!V.p || !V.ready) return; V.mistake = e.m; const m = EXERCISES[V.id].mistakes.find(x => x[0] === e.m); V.p.compare(m ? { id: m[0], region: m[1], label: m[2] } : null); marks(); },
  group: e => { group = group === e.g ? '' : e.g; render(); }, mon: e => { const d = day(month + '-15'); d.setMonth(d.getMonth() + +e.n); month = iso(d).slice(0, 7); render(); },
  cell: e => { const log = $(`.log[data-date="${e.d}"]`); if (log) { log.open = true; log.scrollIntoView({ block: 'center', behavior: 'smooth' }); } else { pick = WEEK[day(e.d).getDay()].key; openEx = null; tab = 'workout'; render(); showChip(); scrollTo(0, 0); } },
  del: e => { if (!confirm(t('delQ'))) return; state.sessions = state.sessions.filter(s => s.id !== e.id); state.doneFor = {}; for (const s of state.sessions) if (s.key && s.date) { const due = s.due || nearest(s.key, s.date); if (!(state.doneFor[s.key] > due)) state.doneFor[s.key] = due; } save(); render(); },
  pt: (e, el) => { el.closest('figure').querySelector('.pt-note').textContent = e.t; }, settings: () => { openSheet(settingsHtml()); offline(); }, timer: () => openSheet(timerHtml()),
  lang: e => setLang(e.v), flip: () => setLang(state.lang === 'ar' ? 'en' : 'ar'), mode: e => { state.mode = e.v; openEx = null; save(); render(); openSheet(settingsHtml()); offline(); },
  unit: e => { if (e.v === state.unit) return; const k = e.v === 'lb' ? LB : 1 / LB; for (const d of Object.values(state.draft)) for (const rows of Object.values(d.sets)) for (const r of rows) if (num(r.w) != null) r.w = String(Math.round(num(r.w) * k * 10) / 10); state.unit = e.v; save(); render(); openSheet(settingsHtml()); offline(); },
  tAdd: e => { if (clock.paused) clock.left = Math.max(5000, clock.left + e.n * 1000); else clock.end = Math.max(Date.now() + 5000, clock.end + e.n * 1000); tick(); }, tPause: () => { if (clock.paused) clock.end = Date.now() + clock.left; else clock.left = Math.max(0, clock.end - Date.now()); clock.paused = !clock.paused; tick(); }, tStop: () => { clearInterval(clock.id); $('#timer').hidden = true; },
  export: async () => { const name = `gym-plan-${today()}.json`; if (window.Capacitor?.nativePromise) { try { const q = await Capacitor.nativePromise('Filesystem', 'writeFile', { path: name, data: JSON.stringify(state), directory: 'CACHE', encoding: 'utf8' }); await Capacitor.nativePromise('Share', 'share', { title: name, files: [q.uri] }); } catch (x) { if (!/cancel/i.test(x?.message || '')) toast(t('saveFail')); } return; } const f = new File([JSON.stringify(state)], name, { type: 'application/json' }); try { if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (x) { if (x.name === 'AbortError') return; } const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); },
  updCheck: () => checkUpdate(true), updNow: () => applyUpdate(),
  install: async () => { await prompt_?.prompt(); prompt_ = null; $('#installBtn').hidden = true; }, offline: () => offline(true),
  url: async e => { const u = webUrl($('#mUrl').value.trim()); if (!u) { $('#mUrl').focus(); return; } await setMedia(+e.id, { id: +e.id, url: u.href }); }, unmedia: async e => { const id = +e.id; await store('readwrite', s => s.delete(id)); if (media[id]?.src.startsWith('blob:')) URL.revokeObjectURL(media[id].src); delete media[id]; render(); openSheet(exSheet(id), id); }
};
function setLang(l) { state.lang = l; save(); render(); if ($('#sheet').classList.contains('open')) { const id = sheetFor; openSheet(id ? exSheet(id) : settingsHtml(), id); if (!id) offline(); } else showChip(); }
async function setMedia(id, r) { try { await store('readwrite', s => s.put(r)); media[id] = asMedia(r); render(); openSheet(exSheet(id), id); toast(t('saved')); } catch { toast(t('saveFail')); } }
document.addEventListener('click', e => { if (e.target.id === 'sheet') return closeSheet(); const b = e.target.closest('[data-act]'); if (b && !b.disabled) ACT[b.dataset.act](b.dataset, b); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); if (e.key === 'Enter' && e.target.matches?.('.pt')) ACT.pt(e.target.dataset, e.target); });
document.addEventListener('pointerover', e => { const p = e.target.closest?.('.pt'); if (p) ACT.pt(p.dataset, p); });
document.addEventListener('input', e => {
  const d = e.target.dataset, v = e.target.value;
  if (d.in === 'w' || d.in === 'r') { const id = +d.id, it = itemNow(id); editRows(pick, id, +d.i + 1)[+d.i][d.in] = v; save(); $('#cmp' + id).innerHTML = liveCompare(pick, it, dueOf(pick)); }
  else if (d.in === 'note') { state.notes[d.id] = v; save(); } else if (d.in === 'q') { query = v; $('#list').innerHTML = listHtml(); }
});
document.addEventListener('change', async e => {
  const d = e.target.dataset, f = e.target.files?.[0];
  if (d.in === 'warm') { draft(pick).warm[d.w] = e.target.checked; save(); render(); } else if (d.in === 'hs') { state.hs[d.k] = e.target.checked; save(); }
  else if (d.in === 'file' && f) setMedia(+d.id, { id: +d.id, blob: f, mime: f.type });
  else if (d.in === 'import' && f) { try { const o = JSON.parse(await f.text()); let s; if (o.v === 3 && Array.isArray(o.sessions)) s = { ...fresh(), ...o }; else if (o.lastLogs || o.history) s = fromV2(o); else if (o.logs) { s = JSON.parse(JSON.stringify(state)); fromRoot(s, o); } else throw 0; if (!confirm(t('importQ'))) return; if (o.v !== 3) { s.lang = state.lang; s.unit = state.unit; } state = s; pick = openEx = null; save(); closeSheet(); render(); toast(t('saved')); } catch { toast(t('badFile')); } }
});
addEventListener('popstate', shut);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (clock.id && !$('#timer').hidden) tick(); wakeUp(); keepAwake(); } stage(); });
function wakeUp() { if (seenDay === today()) return; seenDay = today(); const m = sweep(); pick = openEx = null; render(); if (m) toast(m); }
setInterval(wakeUp, 60000);

// ───────── Updates ─────────
const BUILD = Number('1798818962') || 0, SITE = 'https://uv2x.github.io/gym-plan/', native = (m, o = {}) => window.Capacitor.nativePromise('CapacitorUpdater', m, o);
const upd = { state: '', next: null, last: 0, busy: false };
function updHtml() { const m = { none: 'updNone', get: 'updGet', ready: 'updReady', fail: 'updFail' }[upd.state]; return `${m ? `<p class="small">${t(m)}</p>` : ''}${upd.state === 'get' ? '' : `<button class="btn ghost" data-act="${upd.state === 'ready' ? 'updNow' : 'updCheck'}">${t(upd.state === 'ready' ? 'updNow' : 'updCheck')}</button>`}`; }
function updSay(s) { upd.state = s; const el = $('#upd'); if (el) el.innerHTML = updHtml(); }
/** Looks for a newer version on the site. In the Android app it is downloaded whole and used from the next start. */
async function checkUpdate(asked) {
  if (!BUILD || upd.busy || upd.state === 'ready' || !asked && Date.now() - upd.last < 36e5) return; upd.busy = true; upd.last = Date.now();
  try {
    const v = await (await fetch(`${window.Capacitor ? SITE : './'}version.json?${Date.now()}`, { cache: 'no-store' })).json(); if (!(v.build > BUILD)) { updSay('none'); return; } updSay('get');
    if (window.Capacitor) {
      const have = (await native('list')).bundles.find(b => b.version === `4.0.${v.build}` && (b.status === 'success' || b.status === 'pending'));
      const b = have || await native('download', { version: `4.0.${v.build}`, url: `${SITE}app-${v.build}.zip`, checksum: v.sha256 }); await native('next', { id: b.id }); upd.next = b.id;
    } else {
      const c = await caches.open('gym-plan-shell-v3'), got = await Promise.all((await c.keys()).map(async q => [q, await fetch(q.url, { cache: 'reload' })])); if (got.some(g => !g[1].ok)) throw 0; await Promise.all(got.map(g => c.put(...g)));
    }
    updSay('ready');
  } catch (x) { upd.err = String(x?.message || x); upd.last = Date.now() - 33e5; updSay('fail'); } finally { upd.busy = false; }
}
function applyUpdate() { save(); if (upd.next) native('set', { id: upd.next }).catch(() => updSay('fail')); else location.reload(); }
if (window.Capacitor?.nativePromise) native('notifyAppReady').catch(() => { });
setTimeout(checkUpdate, 4000); document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUpdate(); });

// ───────── Install and offline ─────────
let prompt_; addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt_ = e; $('#installBtn').hidden = false; });
const canStore = () => 'caches' in window && location.protocol.startsWith('http') && !window.Capacitor;
let busy = false;
async function offline(go) {
  const say = (x, b) => { const el = $('#off'); if (el) el.innerHTML = b ? `<button class="btn ghost" data-act="offline">${x}</button>` : x; }; if (!canStore()) return; if (busy) return;
  try {
    const list = await (await fetch('./3d/files.json')).json(), c = await caches.open(list.cache), have = new Set((await c.keys()).map(r => r.url)), miss = list.files.filter(f => !have.has(new URL('./3d/' + f, location.href).href)); if (!miss.length) return say(t('offReady')); if (!go) return say(t('offGet'), true);
    busy = true; navigator.storage?.persist?.(); let n = list.files.length - miss.length; const work = async () => { for (let f; f = miss.pop();) { await c.add('./3d/' + f); say(t('offBusy', { n: Math.round(++n / list.files.length * 100) })); } }; await Promise.all([1, 2, 3, 4].map(work)); busy = false; say(t('offReady'));
  } catch { busy = false; say(t('offFail') + '<br>' + `<button class="btn ghost" data-act="offline">${t('offGet')}</button>`); }
}
if ('serviceWorker' in navigator && !window.Capacitor && location.protocol.startsWith('http')) addEventListener('load', async () => { try { await navigator.serviceWorker.register('./sw.js'); if (matchMedia('(display-mode: standalone)').matches && !navigator.connection?.saveData) setTimeout(() => offline(true), 6000); } catch { } });

const auto = sweep(); save(); render(); showChip(); keepAwake(); if (auto) toast(auto);
loadMedia().then(() => { if (Object.keys(media).length) render(); });
