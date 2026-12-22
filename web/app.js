// Numbers come from the notebooks and from re-running the saved model on data/processed/test_set.csv.
const DATA = {
  missing: [
    { k: 'age', v: 72, note: '72 blanks + 6 impossible ages, filled with the median' },
    { k: 'monthly charges', v: 50, note: 'filled with the median' },
    { k: 'total charges', v: 47, note: 'rebuilt as monthly × tenure' },
    { k: 'payment method', v: 25, note: 'filled with the most common value' }
  ],
  byContract: [
    { k: 'Month-to-month', v: 0.627, n: 547 },
    { k: 'One year', v: 0.182, n: 258 },
    { k: 'Two year', v: 0.138, n: 195 }
  ],
  byTenure: [
    { k: '0–12', v: 0.624, n: 271 },
    { k: '13–24', v: 0.513, n: 310 },
    { k: '25–48', v: 0.292, n: 260 },
    { k: '49+', v: 0.082, n: 159 }
  ],
  byCalls: [
    { k: '0 calls', v: 0.282, n: 238 },
    { k: '1 call', v: 0.384, n: 328 },
    { k: '2 calls', v: 0.517, n: 234 },
    { k: '3 calls', v: 0.493, n: 140 },
    { k: '4 calls', v: 0.567, n: 60 }
  ],
  models: [
    { name: 'K-Nearest Neighbours', train: 0.766, test: 0.765, precision: 0.720, recall: 0.711, f1: 0.715 },
    { name: 'Logistic Regression', train: 0.788, test: 0.755, precision: 0.743, recall: 0.627, f1: 0.680 },
    { name: 'Decision Tree', train: 0.802, test: 0.730, precision: 0.679, recall: 0.663, f1: 0.671 },
    { name: 'Random Forest', train: 0.914, test: 0.745, precision: 0.735, recall: 0.602, f1: 0.662 }
  ]
};

const pct = v => (v * 100).toFixed(1) + '%';
const tip = document.createElement('div');
tip.className = 'tip';
tip.setAttribute('role', 'status');
document.body.appendChild(tip);

function showTip(el, text) {
  tip.textContent = text;
  const r = el.getBoundingClientRect();
  tip.classList.add('on');
  const w = tip.offsetWidth;
  tip.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
  tip.style.top = Math.max(8, r.top - tip.offsetHeight - 8) + 'px';
}
const hideTip = () => tip.classList.remove('on');

function bars(id, rows, { max, fmt, tipText }) {
  const host = document.getElementById(id);
  const top = max || Math.max(...rows.map(r => r.v));
  host.setAttribute('role', 'list');
  rows.forEach(r => {
    const row = document.createElement('div');
    row.className = 'bar';
    row.tabIndex = 0;
    row.setAttribute('role', 'listitem');
    row.setAttribute('aria-label', `${r.k}: ${fmt(r.v)}`);
    row.innerHTML = `<span class="bar-k">${r.k}</span><span class="bar-track"><span class="bar-fill" data-w="${(r.v / top) * 100}"></span></span><span class="bar-v">${fmt(r.v)}</span>`;
    const t = tipText(r);
    row.addEventListener('mouseenter', () => showTip(row, t));
    row.addEventListener('focus', () => showTip(row, t));
    row.addEventListener('mouseleave', hideTip);
    row.addEventListener('blur', hideTip);
    host.appendChild(row);
  });
}

bars('missing', DATA.missing, { fmt: v => String(v), tipText: r => `${r.k}: ${r.v} missing → 0. ${r.note}.` });
const rateTip = r => `${r.k}: ${Math.round(r.v * r.n)} of ${r.n} customers churned (${pct(r.v)})`;
bars('byContract', DATA.byContract, { max: 0.7, fmt: pct, tipText: rateTip });
bars('byTenure', DATA.byTenure, { max: 0.7, fmt: pct, tipText: rateTip });
bars('byCalls', DATA.byCalls, { max: 0.7, fmt: pct, tipText: rateTip });

const tbody = document.querySelector('#modelTable tbody');
DATA.models.forEach((m, i) => {
  const tr = document.createElement('tr');
  if (i === 0) tr.className = 'best';
  if (m.train - m.test > 0.1) { tr.classList.add('over'); tr.title = 'Big gap between train and test: overfitting'; }
  tr.innerHTML = `<td>${m.name}</td><td>${pct(m.train)}</td><td>${pct(m.test)}</td><td>${m.precision.toFixed(3)}</td><td>${m.recall.toFixed(3)}</td><td><span class="f1cell"><span class="f1bar" aria-hidden="true"><i style="width:${m.f1 * 100}%"></i></span>${m.f1.toFixed(3)}</span></td>`;
  tbody.appendChild(tr);
});

// Grow bars when they scroll into view
const fills = document.querySelectorAll('.bar-fill');
const grow = el => { el.style.width = el.dataset.w + '%'; };
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { grow(e.target); io.unobserve(e.target); } }), { threshold: 0.3 });
  fills.forEach(f => io.observe(f));
} else fills.forEach(grow);
window.addEventListener('scroll', hideTip, { passive: true });
