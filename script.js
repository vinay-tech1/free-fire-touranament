// Mobile menu
const nav = document.getElementById('menu');
document.getElementById('burger').onclick = () => nav.classList.toggle('open');
nav.onclick = e => { if (e.target.tagName === 'A') nav.classList.remove('open') };
// Countdown (change date here)
const target = new Date('2026-11-15T18:00:00+05:30').getTime();
setInterval(() => {
    let d = Math.max(0, target - Date.now());
    const v = [Math.floor(d / 864e5), Math.floor(d % 864e5 / 36e5), Math.floor(d % 36e5 / 6e4), Math.floor(d % 6e4 / 1e3)];
    document.querySelectorAll('#cd b').forEach((el, i) => el.textContent = String(v[i]).padStart(2, '0'))
}, 1000);
// Stat counters
const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const n = +e.target.dataset.n, pre = e.target.dataset.p || ''; let c = 0;
    const t = setInterval(() => { c += n / 50; if (c >= n) { c = n; clearInterval(t) } e.target.textContent = pre + Math.round(c).toLocaleString('en-IN') + '+' }, 30)
}));
document.querySelectorAll('[data-n]').forEach(el => io.observe(el));
// Fire particles
const cv = document.getElementById('fx'), cx = cv.getContext('2d'); let P = [];
function rs() { cv.width = innerWidth; cv.height = innerHeight } rs(); addEventListener('resize', rs);
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) (function f() {
    cx.clearRect(0, 0, cv.width, cv.height);
    if (P.length < 45) P.push({ x: Math.random() * cv.width, y: cv.height + 10, r: Math.random() * 2 + 1, v: Math.random() * 1.2 + .4, h: Math.random() * 40 + 15 });
    P = P.filter(p => p.y > -10); P.forEach(p => { p.y -= p.v; p.x += Math.sin(p.y / 30) * .5; cx.fillStyle = `hsla(${p.h},100%,55%,${p.y / cv.height})`; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill() }); requestAnimationFrame(f)
})();
// Register form -> PHP backend (falls back to demo message if PHP not running)
document.getElementById('reg').onsubmit = async e => {
    e.preventDefault(); const f = e.target, m = document.getElementById('msg');
    if (f.password.value !== f.confirm.value) { m.textContent = 'Passwords do not match.'; return }
    if (!/^\d{9,12}$/.test(f.uid.value)) { m.textContent = 'Enter a valid Free Fire UID (numbers only).'; return }
    try { const r = await fetch('backend/register.php', { method: 'POST', body: new FormData(f) }); const j = await r.json(); m.textContent = j.message }
    catch { m.textContent = 'Demo mode: run on a PHP server to save registrations.' }
};
document.getElementById('con').onsubmit = e => { e.preventDefault(); document.getElementById('cm').textContent = 'Message sent. Our support team will reply soon.'; e.target.reset() };