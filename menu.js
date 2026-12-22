const gomb = document.getElementById('menugomb');
const menu = document.getElementById('mobilmenu');
const rajz = gomb.querySelector('path');
function allit(nyitva) {
  menu.hidden = !nyitva;
  gomb.setAttribute('aria-expanded', String(nyitva));
  gomb.setAttribute('aria-label', nyitva ? 'Menü bezárása' : 'Menü megnyitása');
  rajz.setAttribute('d', nyitva ? 'M5 5 L21 21 M21 5 L5 21' : 'M3 7 H23 M3 13 H23 M3 19 H23');
}
gomb.addEventListener('click', () => allit(menu.hidden));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) allit(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { allit(false); gomb.focus(); } });
