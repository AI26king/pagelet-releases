const tabs = [...document.querySelectorAll('.tabs a')];
const current = document.querySelector('.current');
const large = document.querySelector('dialog');
const language = document.querySelector('.language');
const otherPage = language.getAttribute('href');
let active = 0;

function show(index) {
  active = (index + tabs.length) % tabs.length;
  const tab = tabs[active];
  for (const link of tabs) link.removeAttribute('aria-current');
  tab.setAttribute('aria-current','true');
  current.href = tab.href;
  current.querySelector('img').src = tab.href;
  current.querySelector('img').alt = tab.dataset.alt;
  if (large.open) zoom();
  language.href = otherPage + (active ? '#' + tab.dataset.view : '');
}
function zoom() {
  const img = large.querySelector('img');
  img.src = current.href;
  img.alt = tabs[active].dataset.alt;
  if (!large.open) large.showModal();
}
function loadView() {
  const index = tabs.findIndex(link => '#' + link.dataset.view === location.hash);
  if (index >= 0) show(index);
  else if (!location.hash) show(0);
}
function select(index) {
  show(index);
  history.replaceState(null, '', location.pathname + location.search + (active ? '#' + tabs[active].dataset.view : ''));
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    select(index);
  });
});
current.addEventListener('click', event => {
  if (!large.showModal || matchMedia('(max-width: 700px)').matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  zoom();
});
large.addEventListener('click', event => {
  if (event.target === large) large.close();
});
document.querySelector('.gallery').addEventListener('keydown', event => {
  if (!['ArrowLeft','ArrowRight'].includes(event.key) || event.altKey || event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  select(active + (event.key === 'ArrowRight' ? 1 : -1));
  if (!large.open) tabs[active].focus();
});
window.addEventListener('hashchange', loadView);
loadView();
