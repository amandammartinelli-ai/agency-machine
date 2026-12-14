// shared icon markup injected where <i data-ic="..."> appears
const IC={
cal:'<svg viewBox="0 0 24 24" fill="none" stroke="#fcd317" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
clock:'<svg viewBox="0 0 24 24" fill="none" stroke="#fcd317" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6.5V12l3.5 2.5"/></svg>',
zoom:'<svg viewBox="0 0 24 24" fill="none" stroke="#fcd317" stroke-width="2.4" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10.5l6-3.5v10l-6-3.5z"/></svg>',
fam:'<svg viewBox="0 0 24 24" fill="none" stroke="#fcd317" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="6" r="2.6"/><circle cx="16.5" cy="9" r="2"/><path d="M3.5 21v-5a4.5 4.5 0 0 1 9 0v5M13 21v-3.5a3.5 3.5 0 0 1 7 0V21"/></svg>'};
document.querySelectorAll('[data-ic]').forEach(e=>{e.outerHTML=IC[e.dataset.ic].replace('<svg','<svg style="width:'+(e.dataset.s||44)+'px;height:'+(e.dataset.s||44)+'px"')});
