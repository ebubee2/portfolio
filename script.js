'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
if (menu && nav) {
  const close = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') === 'true';
    if (open) close(); else {nav.classList.add('open'); menu.setAttribute('aria-expanded','true');}
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { close(); menu.focus(); } });
  window.matchMedia('(min-width: 741px)').addEventListener('change', close);
}
document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(button.dataset.copy);
      status.textContent = 'Email address copied.';
      button.textContent = 'Copied';
      setTimeout(() => {button.textContent = 'Copy'; status.textContent = '';}, 2500);
    } catch {
      status.textContent = 'Copy the email address manually, or select the email link.';
    }
  });
});
