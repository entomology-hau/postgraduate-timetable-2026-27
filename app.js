/* Standalone Applied Ecology timetable. Source records are kept in data.js. */
(() => {
  'use strict';

  const courses = ['Entomology', 'Integrated Pest Management', 'Biological Recording'];
  const views = ['list', 'week', 'month', 'year'];
  const courseDescriptions = {
    Entomology: 'PgC, PgD and MSc Entomology',
    'Integrated Pest Management': 'PgC, PgD and MSc Integrated Pest Management',
    'Biological Recording': 'PgC Recording & Surveying · PgD Recording & Monitoring · MSc Recording & Analysis'
  };
  const records = MODULES.map((module, index) => ({ module, id: `module-${index}` }));
  const byId = new Map(records.map(record => [record.id, record.module]));
  const ids = new Map(records.map(record => [record.module, record.id]));
  const $ = id => document.getElementById(id);
  const el = Object.fromEntries([
    'courseTabs', 'courseTitle', 'courseSubtitle', 'searchInput', 'awardFilter',
    'providerFilter', 'resetFilters', 'resultSummary', 'nextSession', 'viewControls',
    'listScope', 'listScopeWrap', 'periodNav', 'prevBtn', 'nextBtn', 'todayBtn',
    'dateJump', 'dateJumpWrap', 'navLabel', 'timetable', 'themeToggle', 'themeLabel',
    'printBtn', 'printArea', 'moduleDialog', 'dialogTitle', 'dialogContent',
    'closeDialog', 'liveStatus'
  ].map(id => [id, $(id)]));

  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));
  const unique = values => [...new Set(values)];
  const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
  const readStorage = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const writeStorage = (key, value) => { try { localStorage.setItem(key, value); } catch { /* Browsing works without storage. */ } };
  const toISO = value => `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`;
  const date = iso => {
    const [year, month, day] = iso.split('-').map(Number);
    return new Date(year, month - 1, day, 12);
  };
  const validDate = iso => typeof iso === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(iso) && toISO(date(iso)) === iso;
  const addDays = (iso, amount) => {
    const value = date(iso);
    value.setDate(value.getDate() + amount);
    return toISO(value);
  };
  const monday = iso => addDays(iso, -((date(iso).getDay() + 6) % 7));
  const format = (iso, options = { day: 'numeric', month: 'short', year: 'numeric' }) => date(iso).toLocaleDateString('en-GB', options);
  const monthLabel = month => format(`${month}-01`, { month: 'long', year: 'numeric' });
  const ukToday = () => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const part = type => parts.find(value => value.type === type).value;
    return `${part('year')}-${part('month')}-${part('day')}`;
  };
  const today = ukToday();
  const firstDate = '2026-09-01';
  const lastDate = '2027-09-30';
  const firstWeek = '2026-08-31';
  const lastWeek = '2027-09-27';
  const clampDate = iso => iso < firstDate ? firstDate : iso > lastDate ? lastDate : iso;
  const months = Array.from({ length: 13 }, (_, index) => {
    const value = new Date(2026, 8 + index, 1, 12);
    return toISO(value).slice(0, 7);
  });
  const provider = module => /field study/i.test(module.deliveredBy) ? 'fsc' : 'hau';
  const shortProvider = module => provider(module) === 'fsc' ? 'Field Studies Council' : 'Harper Adams';
  const datesOf = module => [...module.deliveryDates].sort();
  const sorted = items => [...items].sort((a, b) => a.startDate.localeCompare(b.startDate) || a.title.localeCompare(b.title));
  const datesFor = items => unique(items.flatMap(module => module.deliveryDates)).sort();
  const forDate = (items, iso) => items.filter(module => module.deliveryDates.includes(iso)).sort((a, b) => a.title.localeCompare(b.title));
  const isConsecutive = dates => dates.every((value, index) => index === 0 || value === addDays(dates[index - 1], 1));
  const dateSummary = dates => {
    if (!dates.length) return 'No dates supplied';
    if (dates.length === 1) return format(dates[0]);
    const last = dates[dates.length - 1];
    if (isConsecutive(dates)) {
      if (dates[0].slice(0, 7) === last.slice(0, 7)) return `${date(dates[0]).getDate()}–${format(last)}`;
      return `${format(dates[0])} – ${format(last)}`;
    }
    return dates.map(value => format(value)).join(' · ');
  };
  const tags = module => `<span class="tag ${provider(module)}">${escapeHTML(shortProvider(module))}</span><span class="tag award">${escapeHTML(module.categoryLabel)}</span>`;

  const params = new URLSearchParams(location.search);
  const fromURL = params.get('course');
  const recognisedCourse = courses.find(course => course === fromURL || course.toLowerCase().replace(/\s+/g, '-') === fromURL);
  const savedCourse = readStorage('pgTimetableCourse');
  const state = {
    course: recognisedCourse || (courses.includes(savedCourse) ? savedCourse : courses[0]),
    view: views.includes(params.get('view')) ? params.get('view') : 'list',
    date: clampDate(validDate(params.get('date')) ? params.get('date') : today),
    search: '', award: 'all', provider: 'all',
    listScope: params.get('scope') === 'all' ? 'all' : 'upcoming'
  };

  function filtered() {
    const query = state.search.trim().toLocaleLowerCase('en-GB');
    const allowed = {
      all: ['msc', 'advanced', 'pathway', 'module'],
      msc: ['msc', 'advanced', 'pathway', 'module'],
      pgd: ['msc', 'advanced', 'module'],
      pgc: ['msc', 'module']
    }[state.award];
    return sorted(MODULES.filter(module => {
      const searchText = [module.title, module.details, module.deliveredBy, module.deliveryType,
        module.categoryLabel, module.moduleLeader, module.room,
        module.credits == null ? 'not credit-bearing' : `${module.credits} credits`].join(' ').toLocaleLowerCase('en-GB');
      return module.course === state.course && allowed.includes(module.category)
        && (state.provider === 'all' || provider(module) === state.provider)
        && (!query || searchText.includes(query));
    }));
  }

  function periodDates(module) {
    const dates = datesOf(module);
    if (state.view === 'month') return dates.filter(value => value.startsWith(state.date.slice(0, 7)));
    if (state.view === 'week') {
      const start = monday(state.date), end = addDays(start, 6);
      return dates.filter(value => value >= start && value <= end);
    }
    return dates;
  }

  function displayed(items) {
    if (state.view === 'list') return state.listScope === 'upcoming'
      ? items.filter(module => module.deliveryDates.some(value => value >= today)) : items;
    if (state.view === 'month' || state.view === 'week') return items.filter(module => periodDates(module).length);
    return items;
  }

  function syncURL() {
    try {
      const url = new URL(location.href);
      url.searchParams.set('course', state.course.toLowerCase().replace(/\s+/g, '-'));
      url.searchParams.set('view', state.view);
      if (state.view === 'month' || state.view === 'week') url.searchParams.set('date', state.date);
      else url.searchParams.delete('date');
      if (state.view === 'list' && state.listScope === 'all') url.searchParams.set('scope', 'all');
      else url.searchParams.delete('scope');
      history.replaceState(null, '', url);
    } catch { /* A downloaded copy may not allow history changes. */ }
  }

  function sessionCard(module) {
    const dates = datesOf(module), first = dates[0];
    return `<button type="button" class="session-card ${provider(module)}" data-id="${ids.get(module)}" aria-label="View ${escapeHTML(module.title)} details, ${escapeHTML(dateSummary(dates))}">
      <span class="session-date"><span class="date-day">${date(first).getDate()}</span><span class="date-month">${escapeHTML(format(first, { month: 'short', year: 'numeric' }))}</span><span class="date-count">${plural(dates.length, 'date')}</span></span>
      <span class="session-info"><span class="session-title">${escapeHTML(module.title)}</span>
        <span class="session-meta date-range">${escapeHTML(dateSummary(dates))}</span>
        <span class="session-meta">${escapeHTML(module.deliveryType)}${module.session ? ` · ${escapeHTML(module.session)}` : ''}</span>
        <span class="session-tags">${tags(module)}</span>
      </span><span class="details-link" aria-hidden="true">View details</span>
    </button>`;
  }

  function eventCard(module, iso, compact = false) {
    return `<button type="button" class="${compact ? 'month-event' : 'event-card'} ${provider(module)}" data-id="${ids.get(module)}" aria-label="View ${escapeHTML(module.title)} details, ${escapeHTML(format(iso))}, ${escapeHTML(module.deliveredBy)}, ${escapeHTML(module.categoryLabel)}">
      <span class="event-title">${escapeHTML(module.title)}</span>
      <span class="event-meta">${escapeHTML(shortProvider(module))}</span>
      <span class="event-meta">${escapeHTML(module.categoryLabel)}</span>
    </button>`;
  }

  function emptyState(items) {
    if (!items.length) return '<div class="empty-state"><h4>No matching modules</h4><p>Try a different search or reset the award and delivery filters.</p><button type="button" class="button" data-reset>Reset filters</button></div>';
    if (state.view === 'list' && state.listScope === 'upcoming') {
      return '<div class="empty-state"><h4>No more dates in this timetable</h4><p>Switch to the full academic year to see the earlier teaching blocks.</p><button type="button" class="button" data-full-year>Show full academic year</button></div>';
    }
    const after = state.view === 'week' ? addDays(monday(state.date), 6) : `${state.date.slice(0, 7)}-31`;
    const next = datesFor(items).find(value => value > after);
    return `<div class="empty-state"><h4>No dates scheduled for this ${state.view}</h4><p>Your course filters are still applied.</p>${next ? `<button type="button" class="button" data-jump="${next}">Next scheduled date · ${escapeHTML(format(next))}</button>` : '<button type="button" class="button" data-full-year>Show full academic year</button>'}</div>`;
  }

  function renderList(items) {
    const visible = displayed(items);
    if (!visible.length) return emptyState(items);
    const groups = new Map();
    visible.forEach(module => {
      const month = module.startDate.slice(0, 7);
      if (!groups.has(month)) groups.set(month, []);
      groups.get(month).push(module);
    });
    return [...groups.entries()].map(([month, modules]) => `<section class="agenda-month" aria-labelledby="agenda-${month}"><h4 id="agenda-${month}">${escapeHTML(monthLabel(month))}</h4><div class="agenda-list">${modules.map(sessionCard).join('')}</div></section>`).join('');
  }

  function renderWeek(items) {
    const start = monday(state.date);
    const hasDates = displayed(items).length > 0;
    return `${hasDates ? '' : emptyState(items)}<div class="week-grid">${Array.from({ length: 7 }, (_, index) => {
      const iso = addDays(start, index), modules = forDate(items, iso), isToday = iso === today;
      return `<section class="week-day${isToday ? ' today' : ''}" aria-labelledby="day-${iso}"><h4 class="day-heading" id="day-${iso}"><span>${escapeHTML(format(iso, { weekday: 'short' }))}</span><time datetime="${iso}">${escapeHTML(format(iso, { day: 'numeric', month: 'short' }))}</time>${isToday ? '<span class="today-label">Today</span>' : ''}</h4><div class="day-sessions">${modules.length ? modules.map(module => eventCard(module, iso)).join('') : '<p class="empty-day">No scheduled dates</p>'}</div></section>`;
    }).join('')}</div>`;
  }

  function renderMonth(items) {
    const month = state.date.slice(0, 7), first = `${month}-01`, start = monday(first);
    const nextMonth = date(first); nextMonth.setMonth(nextMonth.getMonth() + 1);
    const last = addDays(toISO(nextMonth), -1);
    const count = Math.ceil((((date(first).getDay() + 6) % 7) + date(last).getDate()) / 7) * 7;
    const cells = Array.from({ length: count }, (_, index) => {
      const iso = addDays(start, index), inMonth = iso.startsWith(month), modules = inMonth ? forDate(items, iso) : [];
      return `<div class="month-day${inMonth ? '' : ' outside'}${iso === today ? ' today' : ''}"><time class="day-number" datetime="${iso}" aria-label="${escapeHTML(format(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}">${date(iso).getDate()}${iso === today ? '<span class="sr-only">, today</span>' : ''}</time>${modules.map(module => eventCard(module, iso, true)).join('')}</div>`;
    }).join('');
    const dates = datesFor(items).filter(iso => iso.startsWith(month));
    const agenda = dates.map(iso => `<section class="month-agenda-day"><h4>${escapeHTML(format(iso, { weekday: 'long', day: 'numeric', month: 'long' }))}${iso === today ? ' · Today' : ''}</h4><div class="day-sessions">${forDate(items, iso).map(module => eventCard(module, iso)).join('')}</div></section>`).join('');
    return `${dates.length ? '' : emptyState(items)}<div class="month-calendar"><div class="month-grid">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => `<div class="month-weekday">${day}</div>`).join('')}${cells}</div></div><div class="month-agenda">${agenda}</div>`;
  }

  function renderYear(items) {
    return `<div class="year-grid">${months.map(month => {
      const matches = items.filter(module => module.deliveryDates.some(iso => iso.startsWith(month)));
      const dates = datesFor(matches).filter(iso => iso.startsWith(month));
      const titles = unique(matches.map(module => module.title));
      return `<button type="button" class="year-card${month === today.slice(0, 7) ? ' today' : ''}" data-month="${month}" aria-label="Open ${escapeHTML(monthLabel(month))}, ${plural(dates.length, 'scheduled date')}"><span class="year-month">${escapeHTML(monthLabel(month))}</span><span class="year-count">${plural(dates.length, 'scheduled date')}</span><span class="year-preview">${titles.length ? titles.slice(0, 3).map(title => `<span>${escapeHTML(title)}</span>`).join('') : '<span>No dates scheduled</span>'}${titles.length > 3 ? `<span>And ${titles.length - 3} more</span>` : ''}</span><span class="details-link">View month</span></button>`;
    }).join('')}</div>`;
  }

  function renderNext(items) {
    const next = datesFor(items).find(value => value >= today);
    if (!next) {
      el.nextSession.innerHTML = `<div class="next-copy"><p class="next-label">Looking ahead</p><h3 class="next-title">${items.length ? 'All listed dates are in the past' : 'No dates match these filters'}</h3><p>${items.length ? 'Explore the full academic year using the views below.' : 'Reset your filters to see the course timetable.'}</p></div>`;
      return;
    }
    const modules = forDate(items, next);
    el.nextSession.innerHTML = `<div class="next-date"><span class="date-day">${date(next).getDate()}</span><span class="date-month">${escapeHTML(format(next, { month: 'short', year: 'numeric' }))}</span><span class="next-weekday">${escapeHTML(format(next, { weekday: 'long' }))}</span></div>
      <div class="next-copy"><p class="next-label">${next === today ? 'Scheduled today' : 'Next scheduled date'}</p><h3 class="next-title">${escapeHTML(modules.map(module => module.title).join(' · '))}</h3><p>${escapeHTML(unique(modules.map(module => module.deliveryType)).join(' · '))}</p></div>
      <div class="next-actions">${modules.length === 1 ? `<button type="button" class="button primary" data-id="${ids.get(modules[0])}">Module details</button>` : ''}<button type="button" class="button quiet" data-jump="${next}">View this week</button></div>`;
  }

  function renderNavigation() {
    const hasPeriod = state.view === 'month' || state.view === 'week';
    el.periodNav.hidden = !hasPeriod;
    el.dateJumpWrap.hidden = !hasPeriod;
    el.listScopeWrap.hidden = state.view !== 'list';
    el.dateJump.min = firstDate;
    el.dateJump.max = lastDate;
    el.dateJump.value = state.date;
    el.listScope.value = state.listScope;
    if (state.view === 'week') {
      const start = monday(state.date), end = addDays(start, 6);
      el.navLabel.textContent = `${format(start, { day: 'numeric', month: 'short' })} – ${format(end)}`;
      el.prevBtn.disabled = start <= firstWeek;
      el.nextBtn.disabled = start >= lastWeek;
      el.prevBtn.setAttribute('aria-label', 'Previous week');
      el.nextBtn.setAttribute('aria-label', 'Next week');
      el.todayBtn.textContent = 'This week';
    } else if (state.view === 'month') {
      el.navLabel.textContent = monthLabel(state.date.slice(0, 7));
      el.prevBtn.disabled = state.date.slice(0, 7) <= months[0];
      el.nextBtn.disabled = state.date.slice(0, 7) >= months[months.length - 1];
      el.prevBtn.setAttribute('aria-label', 'Previous month');
      el.nextBtn.setAttribute('aria-label', 'Next month');
      el.todayBtn.textContent = 'This month';
    } else {
      el.navLabel.textContent = state.view === 'year' ? 'Academic year 2026–27'
        : state.listScope === 'upcoming' ? 'Upcoming teaching and events' : 'Full academic year';
    }
  }

  function render() {
    const items = filtered(), visible = displayed(items);
    el.courseTitle.textContent = state.course;
    el.courseSubtitle.textContent = courseDescriptions[state.course];
    el.courseTabs.querySelectorAll('[data-course]').forEach(button => {
      const active = button.dataset.course === state.course;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    el.viewControls.querySelectorAll('[data-view]').forEach(button => {
      const active = button.dataset.view === state.view;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    renderNavigation();
    renderNext(items);
    el.timetable.innerHTML = ({ list: renderList, week: renderWeek, month: renderMonth, year: renderYear })[state.view](items);
    const dates = unique(visible.flatMap(module => periodDates(module))).length;
    const titleCount = unique(visible.map(module => module.title)).length;
    el.resultSummary.textContent = `${titleCount} ${titleCount === 1 ? 'module or event' : 'modules or events'} · ${plural(visible.length, 'scheduled block')} · ${plural(dates, 'listed date')}${state.view === 'list' && state.listScope === 'upcoming' ? ' in upcoming blocks' : ''}`;
    el.liveStatus.textContent = `${state.course}. ${el.navLabel.textContent}. ${el.resultSummary.textContent}.`;
    el.resetFilters.disabled = !state.search && state.award === 'all' && state.provider === 'all';
    const activeFilters = Number(Boolean(state.search.trim())) + Number(state.award !== 'all') + Number(state.provider !== 'all');
    $('filterLabel').textContent = `Search and filter timetable${activeFilters ? ` · ${activeFilters} active` : ''}`;
    syncURL();
  }

  let lastFocus = null;
  function openModule(id) {
    const module = byId.get(id);
    if (!module) return;
    lastFocus = document.activeElement;
    el.dialogTitle.textContent = module.title;
    const detail = (label, content) => `<div class="detail-item"><dt class="detail-label">${escapeHTML(label)}</dt><dd class="detail-value">${escapeHTML(content)}</dd></div>`;
    el.dialogContent.innerHTML = `<p class="dialog-meta">${escapeHTML(module.course)}</p><div class="session-tags">${tags(module)}</div>
      <h3>Scheduled dates</h3><ul class="date-list">${datesOf(module).map(iso => `<li><time datetime="${iso}">${escapeHTML(format(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}</time></li>`).join('')}</ul>
      <dl class="detail-grid">${detail('Award', module.categoryLabel)}${detail('Delivery', module.deliveryType)}${detail('Provider', module.deliveredBy)}${detail('Credits', module.credits == null ? 'Not credit-bearing' : `${module.credits} credits`)}${module.moduleLeader ? detail('Module leader', module.moduleLeader) : ''}${module.room ? detail('Room', module.room) : ''}</dl>
      ${module.details ? `<section class="schedule-notes"><h3>Schedule notes</h3><p>${escapeHTML(module.details)}</p></section>` : ''}`;
    el.moduleDialog.setAttribute('aria-labelledby', 'dialogTitle');
    if (typeof el.moduleDialog.showModal === 'function') el.moduleDialog.showModal();
    else el.moduleDialog.setAttribute('open', '');
    el.closeDialog.focus();
  }

  function closeModule() {
    if (typeof el.moduleDialog.close === 'function') el.moduleDialog.close();
    else { el.moduleDialog.removeAttribute('open'); if (lastFocus?.isConnected) lastFocus.focus(); }
  }
  el.closeDialog.addEventListener('click', closeModule);
  el.moduleDialog.addEventListener('close', () => { if (lastFocus?.isConnected) lastFocus.focus(); });
  el.moduleDialog.addEventListener('click', event => {
    if (event.target !== el.moduleDialog) return;
    const rect = el.moduleDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeModule();
  });

  function resetFilters() {
    state.search = ''; state.award = 'all'; state.provider = 'all';
    el.searchInput.value = ''; el.awardFilter.value = 'all'; el.providerFilter.value = 'all';
    render();
  }
  function jumpTo(iso) {
    state.date = clampDate(iso); state.view = 'week'; render();
    el.navLabel.focus({ preventScroll: true });
    el.navLabel.scrollIntoView({ block: 'nearest' });
  }
  function action(event) {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.id) openModule(button.dataset.id);
    else if (button.dataset.jump) jumpTo(button.dataset.jump);
    else if (button.dataset.month) {
      state.date = `${button.dataset.month}-01`; state.view = 'month'; render();
      el.navLabel.focus({ preventScroll: true });
      el.navLabel.scrollIntoView({ block: 'nearest' });
    } else if (button.hasAttribute('data-reset')) {
      resetFilters(); $('filterDisclosure').open = true; el.searchInput.focus();
    } else if (button.hasAttribute('data-full-year')) {
      state.view = 'list'; state.listScope = 'all'; render(); el.navLabel.focus();
    }
  }
  el.timetable.addEventListener('click', action);
  el.nextSession.addEventListener('click', action);
  el.courseTabs.addEventListener('click', event => {
    const button = event.target.closest('[data-course]');
    if (!button || !courses.includes(button.dataset.course)) return;
    state.course = button.dataset.course; writeStorage('pgTimetableCourse', state.course); render();
  });
  el.viewControls.addEventListener('click', event => {
    const button = event.target.closest('[data-view]');
    if (!button || !views.includes(button.dataset.view)) return;
    state.view = button.dataset.view; render();
  });
  el.searchInput.addEventListener('input', () => { state.search = el.searchInput.value; render(); });
  el.awardFilter.addEventListener('change', () => { state.award = el.awardFilter.value; render(); });
  el.providerFilter.addEventListener('change', () => { state.provider = el.providerFilter.value; render(); });
  el.resetFilters.addEventListener('click', resetFilters);
  el.listScope.addEventListener('change', () => { state.listScope = el.listScope.value; render(); });
  el.dateJump.addEventListener('change', () => {
    if (!validDate(el.dateJump.value)) return;
    state.date = clampDate(el.dateJump.value); render();
  });
  function movePeriod(amount) {
    if (state.view === 'week') state.date = clampDate(addDays(monday(state.date), amount * 7));
    else if (state.view === 'month') {
      const index = months.indexOf(state.date.slice(0, 7));
      state.date = `${months[Math.min(months.length - 1, Math.max(0, index + amount))]}-01`;
    }
    render();
  }
  el.prevBtn.addEventListener('click', () => movePeriod(-1));
  el.nextBtn.addEventListener('click', () => movePeriod(1));
  el.todayBtn.addEventListener('click', () => { state.date = clampDate(today); render(); });

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    el.themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    el.themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    el.themeLabel.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  }
  const storedTheme = readStorage('pgTimetableTheme');
  const prefersDark = typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(['dark', 'light'].includes(storedTheme) ? storedTheme : prefersDark ? 'dark' : 'light');
  el.themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme); writeStorage('pgTimetableTheme', theme);
  });

  function preparePrint() {
    const items = displayed(filtered());
    const filters = [state.award === 'all' ? 'All awards' : state.award === 'msc' ? 'MSc' : state.award === 'pgd' ? 'PgD' : 'PgC',
      state.provider === 'all' ? 'All providers' : state.provider === 'hau' ? 'Harper Adams' : 'Field Studies Council'];
    if (state.search.trim()) filters.push(`Search: ${state.search.trim()}`);
    el.printArea.innerHTML = `<h1>Applied Ecology postgraduate timetable</h1><h2>${escapeHTML(state.course)}</h2><p>${escapeHTML(el.navLabel.textContent)} · ${escapeHTML(filters.join(' · '))}</p><p>Dates copied from the existing timetable; check the current timetable and module information for confirmation.</p>
      ${items.length ? `<table class="print-table"><thead><tr><th scope="col">Module or event</th><th scope="col">Scheduled dates${state.view === 'week' || state.view === 'month' ? ' in this view' : ''}</th><th scope="col">Delivery and award</th><th scope="col">Schedule notes</th></tr></thead><tbody>${items.map(module => `<tr><td><strong>${escapeHTML(module.title)}</strong>${module.credits == null ? '' : `<br>${module.credits} credits`}</td><td>${periodDates(module).map(iso => escapeHTML(format(iso, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }))).join('<br>')}</td><td>${escapeHTML(module.deliveredBy)}<br>${escapeHTML(module.deliveryType)}<br>${escapeHTML(module.categoryLabel)}</td><td>${escapeHTML(module.details || '—')}</td></tr>`).join('')}</tbody></table>` : '<p>No matching scheduled dates in this view.</p>'}`;
  }
  el.printBtn.addEventListener('click', () => { preparePrint(); window.print(); });
  window.addEventListener('beforeprint', preparePrint);
  el.navLabel.setAttribute('tabindex', '-1');
  const smallScreen = matchMedia('(max-width: 560px)');
  const setFilterDisclosure = () => { $('filterDisclosure').open = !smallScreen.matches; };
  setFilterDisclosure();
  smallScreen.addEventListener('change', setFilterDisclosure);
  render();
})();
