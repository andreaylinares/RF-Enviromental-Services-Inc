/* RF Environmental Services — site scripts */

/* ---------- Project data ----------
   To add or update a project, edit this list.
   Leave status or amount as "" to hide it until RFES confirms it. */
const PROJECTS = [
  {
    name: 'Broward County WTP 1A & 2A Treatment Unit #2 Rehabilitation',
    county: 'Broward',
    type: 'Water',
    status: '',
    amount: '$1,913,010',
    photo: 'images/project-basin.jpg',
    alt: 'Treatment basin at a South Florida water plant',
    scope: "Rehabilitation of two existing lime treatment units at Broward County's Water Treatment Plants 1A & 2A.",
    details: 'For each of the two units, RFES removed and replaced the existing outer draft tube and impeller drive shaft, and replaced the existing collection, effluent and radial launders with new 304 stainless steel launders. The work also included complete interior eco-blasting and re-coating of one unit.'
  },
  {
    name: 'Broward County District 2A Ground Storage Tank',
    county: 'Broward',
    type: 'Water',
    status: '',
    amount: '$3,632,000',
    photo: 'images/project-basin.jpg',
    alt: 'Water treatment plant structures',
    scope: 'Construction of a new 5-million-gallon above-ground water storage tank.',
    details: "RFES installed one 5-million-gallon above-ground water storage tank, including all site preparation, underground 42\" and 54\" ductile iron piping, valves and concrete pipe encasement. After construction, our team installed two 42\" x 120' Tide-Flex static tank mixers: one in the new tank and one in the existing 5 MG storage tank."
  },
  {
    name: 'SDWWTP Chlorine Contact Chamber Gate Replacement',
    county: 'Miami-Dade',
    type: 'Wastewater',
    status: 'Completed',
    amount: '',
    photo: 'images/wastewater-generator.jpg',
    alt: 'Crew working at a wastewater treatment plant',
    scope: 'Removal and replacement of eleven 60" square cast-iron sluice gates.',
    details: 'RFES removed and replaced eleven 60" square cast-iron sluice gates, including new 316 stainless steel adapter plates, gear operator floor stands, and modifications to the existing concrete and handrails.'
  },
  {
    name: 'NDWWTP 96" Butterfly Valve Replacement',
    county: 'Miami-Dade',
    type: 'Wastewater',
    status: 'Completed',
    amount: '$1,100,000',
    photo: 'images/wastewater-generator.jpg',
    alt: 'Crew working at a wastewater treatment plant',
    scope: 'Removal and replacement of one 96" butterfly valve.',
    details: 'RFES removed and replaced one 96" butterfly valve.'
  }
];

/* ---------- In the Field gallery ----------
   Add photos as { src: 'images/field/....jpg', alt: '...' } under each type of work.
   Tabs with no photos are hidden; if all are empty the section is hidden. */
const FIELD = {
  'Dissolved Air Flotation': [],
  'Biosolids / Odor Control': [],
  'Reverse Osmosis': [],
  'RO Skid': [],
  'Rooftop': [],
  'Civil Works': [],
  'Manholes': []
};

/* ---------- Header: mobile menu + shadow on scroll ---------- */
(function header() {
  const btn = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }
  const bar = document.querySelector('.site-header');
  const onScroll = () => bar && bar.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

/* ---------- Reveal on scroll ---------- */
(function reveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('visible')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(e => io.observe(e));
})();

/* ---------- Projects slider + filter ---------- */
(function projects() {
  const slider = document.getElementById('slider');
  if (!slider) return;
  const img = slider.querySelector('img');
  const $ = id => document.getElementById(id);
  const filters = document.querySelectorAll('[data-filter]');
  let filter = 'All';
  const fromHash = location.hash.replace('#', '').toLowerCase();
  if (fromHash === 'water') filter = 'Water';
  if (fromHash === 'wastewater') filter = 'Wastewater';
  let i = 0;
  let open = false;

  const list = () => filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.type === filter);

  function render() {
    const items = list();
    const p = items[i];
    img.src = p.photo;
    img.alt = p.alt;
    $('p-name').textContent = p.name;
    $('p-scope').textContent = p.scope;
    $('p-details').textContent = p.details;
    $('p-details').hidden = !open;
    $('p-toggle').textContent = open ? 'Hide details' : 'Project details';
    $('p-toggle').setAttribute('aria-expanded', String(open));
    const tags = [p.type, p.county, p.status].filter(Boolean);
    $('p-tags').innerHTML = '';
    tags.forEach(t => { const s = document.createElement('span'); s.className = 'tag'; s.textContent = t; $('p-tags').appendChild(s); });
    $('p-amount').hidden = !p.amount;
    $('p-amount-value').textContent = p.amount;
    $('p-counter').textContent = (i + 1) + ' / ' + items.length;
    filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
  }

  filters.forEach(b => b.addEventListener('click', () => { filter = b.dataset.filter; i = 0; open = false; render(); }));
  $('p-prev').addEventListener('click', () => { const n = list().length; i = (i - 1 + n) % n; open = false; render(); });
  $('p-next').addEventListener('click', () => { i = (i + 1) % list().length; open = false; render(); });
  $('p-toggle').addEventListener('click', () => { open = !open; render(); });
  render();
})();

/* ---------- In the Field gallery ---------- */
(function field() {
  const section = document.getElementById('in-the-field');
  if (!section) return;
  const types = Object.keys(FIELD).filter(k => FIELD[k].length);
  if (!types.length) { section.hidden = true; return; }
  const tabs = section.querySelector('.field-tabs');
  const grid = section.querySelector('.gallery');
  let current = types[0];
  function draw() {
    tabs.innerHTML = '';
    types.forEach(t => {
      const b = document.createElement('button');
      b.className = 'pill'; b.type = 'button'; b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(t === current));
      b.textContent = t;
      b.addEventListener('click', () => { current = t; draw(); });
      tabs.appendChild(b);
    });
    grid.innerHTML = '';
    FIELD[current].slice(0, 5).forEach(ph => {
      const f = document.createElement('figure');
      const im = document.createElement('img');
      im.src = ph.src; im.alt = ph.alt || current; im.loading = 'lazy';
      const c = document.createElement('figcaption'); c.textContent = current;
      f.appendChild(im); f.appendChild(c); grid.appendChild(f);
    });
  }
  draw();
})();
