// Menus: close on outside click or Escape.
const menus = document.querySelectorAll('.top details');
document.addEventListener('click', (e) => menus.forEach((d) => { if (!d.contains(e.target)) d.open = false; }));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  menus.forEach((d) => { if (d.open) { d.open = false; d.querySelector('summary').focus(); } });
});

// Tour filters apply as soon as a value is chosen.
const filters = document.querySelector('.filters');
filters?.addEventListener('change', () => {
  const q = new URLSearchParams([...new FormData(filters)].filter(([, v]) => v));
  location.href = filters.action + (q.size ? `?${q}` : '');
});

// Hide the bottom bar on phones while the form itself is on screen.
const bar = document.querySelector('.bar');
const target = document.getElementById('request');
if (bar && target) new IntersectionObserver(([e]) => bar.classList.toggle('off', e.isIntersecting)).observe(target);

document.querySelectorAll('.req').forEach((form) => {
  const err = form.querySelector('.err');
  const button = form.querySelector('button');
  const label = button.textContent;
  const show = (text, input) => {
    err.textContent = text;
    err.hidden = !text;
    form.querySelectorAll('[aria-invalid]').forEach((i) => i.removeAttribute('aria-invalid'));
    if (input) { input.setAttribute('aria-invalid', 'true'); input.focus(); }
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const { name, contact } = form.elements;
    if (!name.value.trim()) return show(form.dataset.errName, name);
    const c = contact.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) || (/^[+\d][\d\s().-]*$/.test(c) && c.replace(/\D/g, '').length >= 9);
    if (!ok) return show(form.dataset.errContact, contact);
    show('');
    button.disabled = true;
    button.textContent = form.dataset.sending;
    try {
      const res = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      location.href = data.next;
    } catch {
      show(form.dataset.errSend);
      button.disabled = false;
      button.textContent = label;
    }
  });
});
