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
  const provider = module => /field stud(?:y|ies)/i.test(module.deliveredBy) ? 'fsc'
    : /harper adams/i.test(module.deliveredBy) ? 'hau' : 'other';
  const shortProvider = module => provider(module) === 'fsc' ? 'Field Studies Council'
    : provider(module) === 'hau' ? 'Harper Adams' : module.deliveredBy || 'Provider not specified';
  const deliveryLabels = { all: 'All delivery types', campus: 'Harper Adams – On campus', 'hau-online': 'Harper Adams – Online', field: 'FSC – In person', 'fsc-online': 'FSC – Online', online: 'All online sessions' };
  const matchesDelivery = (module, filter) => filter === 'all' || (filter === 'hau-online' ? module.deliveryMode === 'online' && provider(module) === 'hau' : filter === 'fsc-online' ? module.deliveryMode === 'online' && provider(module) === 'fsc' : module.deliveryMode === filter);
  const deliveryDescription = module => `${shortProvider(module)} · ${module.deliveryType}`;
  const isWeekOnly = module => module.schedulePrecision === 'week';
  const isMilestone = module => module.eventKind === 'milestone';
  const weekOf = module => module.weekStart || module.startDate;
  const datesOf = module => isWeekOnly(module) ? [] : [...module.deliveryDates].sort();
  const sorted = items => [...items].sort((a, b) => a.startDate.localeCompare(b.startDate) || a.title.localeCompare(b.title));
  const datesFor = items => unique(items.flatMap(datesOf)).sort();
  const forDate = (items, iso) => items.filter(module => datesOf(module).includes(iso)).sort((a, b) => a.title.localeCompare(b.title));
  const monthEnd = month => {
    const value = date(`${month}-01`); value.setMonth(value.getMonth() + 1);
    return addDays(toISO(value), -1);
  };
  const overlaps = (module, start, end) => isWeekOnly(module)
    ? weekOf(module) <= end && module.endDate >= start
    : datesOf(module).some(iso => iso >= start && iso <= end);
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
  const tags = module => `${provider(module) === 'other' ? '' : `<span class="tag ${provider(module)}">${escapeHTML(shortProvider(module))}</span>`}<span class="tag award">${escapeHTML(module.categoryLabel)}</span>`;
  const eventText = module => module.eventLabel || (isMilestone(module) ? 'Course milestone' : '');
  const eventMarkup = module => eventText(module)
    ? `<span class="event-label${isMilestone(module) ? ' milestone-label' : ''}">${escapeHTML(eventText(module))}</span>` : '';
  const reviewMarkup = module => module.reviewNote
    ? `<span class="source-review"><strong>Date check:</strong> ${escapeHTML(module.reviewNote)}</span>` : '';
  const scheduleSummary = module => isWeekOnly(module)
    ? `Week commencing ${format(weekOf(module))} — exact days to be confirmed`
    : dateSummary(datesOf(module));
  const futureCandidates = (items, from) => items.flatMap(module => {
    if (isWeekOnly(module)) return module.endDate >= from
      ? [{ module, date: weekOf(module), sortDate: weekOf(module) < from ? from : weekOf(module), weekOnly: true }] : [];
    const next = datesOf(module).find(iso => iso >= from);
    return next ? [{ module, date: next, sortDate: next, weekOnly: false }] : [];
  }).sort((a, b) => a.sortDate.localeCompare(b.sortDate) || Number(a.weekOnly) - Number(b.weekOnly) || a.module.title.localeCompare(b.module.title));

  // Display abbreviations stay consistent between months and filter changes.
  const yearLabelKey = module => `${module.title}|${eventText(module)}`;
  const yearLabels = (() => {
    const names = {
      'Induction': ['IND', 'Induction'],
      'Skills in Applied Ecology': ['SAE', 'Skills'],
      'Fundamentals of Entomology': ['ENT', 'Fund.'],
      'Experimental Design & Analysis': ['EDA', 'EDA'],
      'Biological Control': ['BCO', 'Bio control'],
      'Insect Systematics & Diversity': ['SYS', 'System.'],
      'Human Insect Interactions': ['HII', 'Human–insect'],
      'Insect Biology': ['IB', 'Insect biology'],
      'Insect Ecology & Conservation': ['IEC', 'Insect ecology'],
      'Pest Biology': ['PEB', 'Pest biology'],
      'Plant Protection Products': ['PPP', 'PPP'],
      'Forest & Woodland Management': ['FWM', 'Forest'],
      'Global Challenges for Sustainable Futures': ['GCF', 'Global'],
      'Crop Management Principles (first block)': ['CP1', 'Crop princ.'],
      'Crop Management Practices (second block)': ['CP2', 'Crop prac.'],
      'Regenerative Approaches for Contemporary Farming Systems': ['REG', 'Regen.'],
      'Biological Recording and Surveying': ['BRS', 'BRS'],
      'Broadleaf Trees: Summer Identification, Ecology and Surveying': ['TSM', 'Summer trees'],
      'Broadleaf and Conifer Trees: Winter Identification and Ecology': ['TWI', 'Winter trees'],
      'Terrestrial Mammals: Ecology, Conservation and Surveying': ['MAM', 'Mammals'],
      'Freshwater Invertebrates: Ecology, Conservation and Identification': ['FWI', 'Freshw.'],
      'Fungi: Ecology and Identification': ['FUN', 'Fungi'],
      'Discovering Geographical Information Systems using QGIS': ['QG', 'QGIS'],
      'Lichens: Ecology and Identification': ['LIC', 'Lichens'],
      'Geographical Information Systems': ['GIS', 'GIS'],
      'Amphibians and Reptiles: Ecology, Conservation and Surveying': ['AMP', 'Amphibs'],
      'Botanical Skills': ['BOT', 'Botany'],
      'Environmental Change and Ecological Monitoring': ['ECM', 'Env. change'],
      'Ferns: Ecology and Identification': ['FER', 'Ferns'],
      'Pollinators: Ecology, Identification and Surveying': ['POL', 'Pollinators'],
      'Bats: Ecology, Conservation and Surveying': ['BAT', 'Bats'],
      'Grasses, Sedges and Rushes: Ecology and Identification': ['GRS', 'Grasses'],
      'Habitat Surveying': ['HAB', 'Habitats']
    };
    const labels = new Map(), used = new Set();
    const examples = new Map(MODULES.map(module => [yearLabelKey(module), module]));
    [...examples.entries()].sort(([a], [b]) => a.localeCompare(b)).forEach(([key, module]) => {
      const initials = module.title.split(/[^A-Za-z]+/).filter(word => word && !/^(and|the|in|for|of|using)$/i.test(word)).slice(0, 3).map(word => word[0]).join('').toUpperCase();
      let [base, name] = names[module.title] || [initials || 'MOD', module.title.split(':')[0]];
      if (/\bQGIS\b/i.test(module.title)) {
        if (/\bopens\b/i.test(eventText(module))) [base, name] = ['QO', 'QGIS opens'];
        else if (/\bcloses\b/i.test(eventText(module))) [base, name] = ['QC', 'QGIS closes'];
        else if (/\bwebinar\b/i.test(eventText(module))) [base, name] = ['QW', 'QGIS webinar'];
      } else if (module.title === 'Geographical Information Systems') {
        if (/teams/i.test(eventText(module))) [base, name] = ['GT', 'GIS Teams'];
        else if (/campus/i.test(eventText(module))) [base, name] = ['GC', 'GIS campus'];
      } else if (module.title === 'Global Challenges for Sustainable Futures' && /online/i.test(eventText(module))) {
        [base, name] = ['GCO', 'Global online'];
      }
      let code = base, suffix = 2;
      while (used.has(code)) code = `${base.slice(0, Math.max(1, 3 - String(suffix).length))}${suffix++}`;
      used.add(code);
      labels.set(key, { code, name });
    });
    return labels;
  })();

  const params = new URLSearchParams(location.search);
  const courseFrom = value => value === 'ipm' ? 'Integrated Pest Management' : courses.find(course => course === value || course.toLowerCase().replace(/\s+/g, '-') === value);
  const recognisedCourse = courseFrom(location.hash.slice(1)) || courseFrom(params.get('course'));
  const savedCourse = readStorage('pgTimetableCourse');
  const state = {
    course: recognisedCourse || (courses.includes(savedCourse) ? savedCourse : courses[0]),
    view: views.includes(params.get('view')) ? params.get('view') : 'list',
    date: clampDate(validDate(params.get('date')) ? params.get('date') : today),
    search: '', award: 'all', delivery: 'all',
    listScope: params.get('scope') === 'all' ? 'all' : 'upcoming'
  };

  function filtered() {
    const query = state.search.trim().toLocaleLowerCase('en-GB');
    const allowed = {
      all: ['msc', 'advanced', 'pathway', 'module', 'unspecified'],
      msc: ['msc', 'advanced', 'pathway', 'module', 'unspecified'],
      pgd: ['msc', 'advanced', 'module', 'unspecified'],
      pgc: ['msc', 'module', 'unspecified']
    }[state.award];
    return sorted(MODULES.filter(module => {
      const searchText = [module.title, module.details, module.deliveredBy, shortProvider(module), provider(module) === 'fsc' ? 'FSC' : provider(module) === 'hau' ? 'HAU' : '', module.deliveryType,
        module.categoryLabel, module.moduleLeader, module.room, module.displayDate, eventText(module), module.reviewNote,
        module.credits == null ? '' : `${module.credits} credits`].join(' ').toLocaleLowerCase('en-GB');
      return module.course === state.course && allowed.includes(module.category)
        && matchesDelivery(module, state.delivery)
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
      ? items.filter(module => isWeekOnly(module) ? module.endDate >= today : datesOf(module).some(value => value >= today)) : items;
    if (state.view === 'month') return items.filter(module => overlaps(module, `${state.date.slice(0, 7)}-01`, monthEnd(state.date.slice(0, 7))));
    if (state.view === 'week') return items.filter(module => overlaps(module, monday(state.date), addDays(monday(state.date), 6)));
    return items;
  }

  function coursePeriods(inCurrentScope = false) {
    const periods = typeof ACADEMIC_PERIODS === 'undefined' ? [] : ACADEMIC_PERIODS;
    return periods.filter(period => {
      if (!period.courses.includes(state.course) || !validDate(period.weekStart)) return false;
      if (!inCurrentScope) return true;
      const end = addDays(period.weekStart, 6);
      if (state.view === 'list' && state.listScope === 'upcoming') return end >= today;
      if (state.view === 'week') return period.weekStart <= addDays(monday(state.date), 6) && end >= monday(state.date);
      if (state.view === 'month') return period.weekStart <= monthEnd(state.date.slice(0, 7)) && end >= `${state.date.slice(0, 7)}-01`;
      return true;
    }).sort((a, b) => a.weekStart.localeCompare(b.weekStart));
  }

  function renderStudyPeriods() {
    const section = $('studyPeriods'), content = $('studyPeriodsContent');
    if (!section || !content) return;
    const periods = coursePeriods();
    section.hidden = !periods.length;
    content.innerHTML = periods.length ? `<p class="study-period-note">Calendar notes for ${escapeHTML(state.course)}. Other dated course entries, including online milestones, still apply during these weeks.</p><ul class="study-period-list">${periods.map(period => `<li><strong>${escapeHTML(period.label)}</strong><span>Week commencing <time datetime="${period.weekStart}">${escapeHTML(format(period.weekStart))}</time></span></li>`).join('')}</ul>` : '';
  }

  function syncURL(push = false) {
    try {
      const url = new URL(location.href);
      if (courseFrom(url.hash.slice(1))) url.hash = '';
      url.searchParams.set('course', state.course.toLowerCase().replace(/\s+/g, '-'));
      url.searchParams.set('view', state.view);
      if (state.view === 'month' || state.view === 'week') url.searchParams.set('date', state.date);
      else url.searchParams.delete('date');
      if (state.view === 'list' && state.listScope === 'all') url.searchParams.set('scope', 'all');
      else url.searchParams.delete('scope');
      if (push && url.href !== location.href) history.pushState(null, '', url);
      else history.replaceState(null, '', url);
    } catch { /* A downloaded copy may not allow history changes. */ }
  }

  function sessionCard(module) {
    const dates = datesOf(module), weekOnly = isWeekOnly(module), first = weekOnly ? weekOf(module) : dates[0];
    return `<button type="button" class="session-card ${provider(module)}${weekOnly ? ' week-block' : ''}" data-id="${ids.get(module)}" aria-label="View ${escapeHTML(module.title)} details, ${escapeHTML(scheduleSummary(module))}${eventText(module) ? `, ${escapeHTML(eventText(module))}` : ''}${module.reviewNote ? ', date needs checking' : ''}">
      <span class="session-date">${weekOnly ? '<span class="week-label">Week of</span>' : ''}<span class="date-day">${date(first).getDate()}</span><span class="date-month">${escapeHTML(format(first, { month: 'short', year: 'numeric' }))}</span><span class="date-count">${weekOnly ? 'Days TBC' : plural(dates.length, 'date')}</span></span>
      <span class="session-info"><span class="session-title">${escapeHTML(module.title)}</span>
        ${eventMarkup(module)}
        <span class="session-meta date-range">${escapeHTML(scheduleSummary(module))}</span>
        <span class="session-meta">${escapeHTML(module.deliveryType)}${module.session ? ` · ${escapeHTML(module.session)}` : ''}</span>
        ${reviewMarkup(module)}
        <span class="session-tags">${tags(module)}</span>
      </span><span class="details-link" aria-hidden="true">View details</span>
    </button>`;
  }

  function weekBlocks(items) {
    const blocks = items.filter(isWeekOnly);
    if (!blocks.length) return '';
    return `<section class="week-blocks"><h4>Teaching weeks · exact days to be confirmed</h4><p class="precision-note">These entries identify a teaching week. Individual attendance dates have not been supplied.</p><div class="agenda-list">${blocks.map(sessionCard).join('')}</div></section>`;
  }

  function eventCard(module, iso, compact = false) {
    const providerLabel = provider(module) === 'other' ? '' : `${module.deliveredBy}, `;
    return `<button type="button" class="${compact ? 'month-event' : 'event-card'} ${provider(module)}" data-id="${ids.get(module)}" aria-label="View ${escapeHTML(module.title)} details, ${escapeHTML(format(iso))}, ${escapeHTML(providerLabel)}${escapeHTML(module.categoryLabel)}${eventText(module) ? `, ${escapeHTML(eventText(module))}` : ''}${module.reviewNote ? ', date needs checking' : ''}">
      <span class="event-title">${escapeHTML(module.title)}</span>
      ${eventMarkup(module)}
      <span class="event-meta">${escapeHTML(deliveryDescription(module))}</span>
      <span class="event-meta">${escapeHTML(module.categoryLabel)}</span>
      ${reviewMarkup(module)}
    </button>`;
  }

  function emptyState(items) {
    if (!items.length) return '<div class="empty-state"><h4>No matching modules</h4><p>Try a different search or reset the award and delivery filters.</p><button type="button" class="button" data-reset>Reset filters</button></div>';
    if (state.view === 'list' && state.listScope === 'upcoming') {
      return '<div class="empty-state"><h4>No more dates in this timetable</h4><p>Switch to the full academic year to see the earlier teaching blocks.</p><button type="button" class="button" data-full-year>Show full academic year</button></div>';
    }
    const after = state.view === 'week' ? addDays(monday(state.date), 6) : monthEnd(state.date.slice(0, 7));
    const next = futureCandidates(items, addDays(after, 1))[0];
    return `<div class="empty-state"><h4>No dates or teaching weeks listed for this ${state.view}</h4><p>Your course filters are still applied.</p>${next ? `<button type="button" class="button" data-jump="${next.date}">${next.weekOnly ? 'Next teaching week commencing' : 'Next scheduled date'} · ${escapeHTML(format(next.date))}</button>` : '<button type="button" class="button" data-full-year>Show full academic year</button>'}</div>`;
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
    const visible = displayed(items), blocks = visible.filter(isWeekOnly), exact = visible.filter(module => !isWeekOnly(module));
    const heading = `${visible.length ? '' : emptyState(items)}${weekBlocks(blocks)}`;
    if (blocks.length && !exact.length) return heading;
    return `${heading}<div class="week-grid">${Array.from({ length: 7 }, (_, index) => {
      const iso = addDays(start, index), modules = forDate(items, iso), isToday = iso === today;
      return `<section class="week-day${isToday ? ' today' : ''}" aria-labelledby="day-${iso}"><h4 class="day-heading" id="day-${iso}"><span>${escapeHTML(format(iso, { weekday: 'short' }))}</span><time datetime="${iso}">${escapeHTML(format(iso, { day: 'numeric', month: 'short' }))}</time>${isToday ? '<span class="today-label">Today</span>' : ''}</h4><div class="day-sessions">${modules.length ? modules.map(module => eventCard(module, iso)).join('') : `<p class="empty-day">${blocks.length ? 'No exact date supplied for this day' : 'No scheduled dates'}</p>`}</div></section>`;
    }).join('')}</div>`;
  }

  function renderMonth(items) {
    const month = state.date.slice(0, 7), first = `${month}-01`, start = monday(first);
    const blocks = displayed(items).filter(isWeekOnly);
    const nextMonth = date(first); nextMonth.setMonth(nextMonth.getMonth() + 1);
    const last = addDays(toISO(nextMonth), -1);
    const count = Math.ceil((((date(first).getDay() + 6) % 7) + date(last).getDate()) / 7) * 7;
    const cells = Array.from({ length: count }, (_, index) => {
      const iso = addDays(start, index), inMonth = iso.startsWith(month), modules = inMonth ? forDate(items, iso) : [];
      return `<div class="month-day${inMonth ? '' : ' outside'}${iso === today ? ' today' : ''}"><time class="day-number" datetime="${iso}" aria-label="${escapeHTML(format(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}">${date(iso).getDate()}${iso === today ? '<span class="sr-only">, today</span>' : ''}</time>${modules.map(module => eventCard(module, iso, true)).join('')}</div>`;
    }).join('');
    const dates = datesFor(items).filter(iso => iso.startsWith(month));
    const agenda = dates.map(iso => `<section class="month-agenda-day"><h4>${escapeHTML(format(iso, { weekday: 'long', day: 'numeric', month: 'long' }))}${iso === today ? ' · Today' : ''}</h4><div class="day-sessions">${forDate(items, iso).map(module => eventCard(module, iso)).join('')}</div></section>`).join('');
    const heading = `${dates.length || blocks.length ? '' : emptyState(items)}${weekBlocks(blocks)}`;
    if (blocks.length && !dates.length) return heading;
    return `${heading}<div class="month-calendar"><div class="month-grid">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => `<div class="month-weekday">${day}</div>`).join('')}${cells}</div></div><div class="month-agenda">${agenda}</div>`;
  }

  function renderYear(items) {
    const weekdays = [['Mon', 'Monday'], ['Tue', 'Tuesday'], ['Wed', 'Wednesday'], ['Thu', 'Thursday'], ['Fri', 'Friday'], ['Sat', 'Saturday'], ['Sun', 'Sunday']];
    return `<div class="year-grid">${months.map(month => {
      const first = `${month}-01`, last = monthEnd(month), gridStart = monday(first);
      const matches = items.filter(module => overlaps(module, first, last));
      const blocks = matches.filter(isWeekOnly);
      const gridDays = Math.ceil((((date(first).getDay() + 6) % 7) + date(last).getDate()) / 7) * 7;
      const rows = [];
      for (let offset = 0; offset < gridDays; offset += 7) {
        const cells = [];
        for (let day = 0; day < 7; day++) {
          const iso = addDays(gridStart, offset + day);
          if (!iso.startsWith(month)) { cells.push('<td class="year-day outside"></td>'); continue; }
          const modules = forDate(matches, iso), isToday = iso === today;
          const events = modules.map(module => {
            const label = yearLabels.get(yearLabelKey(module));
            const fullLabel = `${module.title}${eventText(module) ? ` — ${eventText(module)}` : ''}, ${format(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, ${deliveryDescription(module)}, ${module.categoryLabel}${module.reviewNote ? ', date needs checking' : ''}`;
            return `<button type="button" class="year-event ${provider(module)}${isMilestone(module) ? ' milestone' : ''}${module.reviewNote ? ' needs-review' : ''}" data-id="${ids.get(module)}" aria-label="View ${escapeHTML(fullLabel)}" title="${escapeHTML(fullLabel)}"><span class="year-event-code" aria-hidden="true">${escapeHTML(label.code)}</span><span class="year-event-name" aria-hidden="true">${escapeHTML(label.name)}</span></button>`;
          }).join('');
          cells.push(`<td class="year-day${isToday ? ' today' : ''}${modules.length ? ' has-events' : ''}"><time class="year-day-number" datetime="${iso}"${isToday ? ' aria-current="date"' : ''}>${date(iso).getDate()}${isToday ? '<span class="sr-only">, today</span>' : ''}</time><div class="year-day-events">${events}</div></td>`);
        }
        rows.push(`<tr>${cells.join('')}</tr>`);
      }
      const entries = new Map(matches.map(module => [yearLabelKey(module), module]));
      const key = entries.size ? `<div class="year-key-wrap"><p class="year-key-label" id="year-key-${month}">Month key</p><ul class="year-key" aria-labelledby="year-key-${month}">${[...entries.values()].map(module => {
        const label = yearLabels.get(yearLabelKey(module));
        return `<li><span class="year-key-code ${provider(module)}">${escapeHTML(label.code)}</span><span class="year-key-text">${escapeHTML(module.title)}<span class="year-key-event">${escapeHTML(deliveryDescription(module))}</span>${eventText(module) ? `<span class="year-key-event">${escapeHTML(eventText(module))}</span>` : ''}${reviewMarkup(module)}</span></li>`;
      }).join('')}</ul></div>` : '<p class="year-empty">No scheduled entries</p>';
      const undated = blocks.length ? `<div class="year-week-notes">${blocks.map(module => `<p><button type="button" class="text-button" data-id="${ids.get(module)}">${escapeHTML(module.title)}</button><span>${escapeHTML(scheduleSummary(module))}</span></p>`).join('')}</div>` : '';
      return `<section class="year-month-card" aria-labelledby="year-caption-${month}"><table class="year-calendar"><caption id="year-caption-${month}"><button type="button" class="year-month-button" data-month="${month}" aria-label="Open ${escapeHTML(monthLabel(month))} in month view">${escapeHTML(monthLabel(month))}<span class="year-open-label" aria-hidden="true">View month</span></button></caption><thead><tr>${weekdays.map(([short, full]) => `<th scope="col" class="year-weekday"><abbr title="${full}">${short}</abbr></th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>${key}${undated}</section>`;
    }).join('')}</div>`;
  }

  function renderNext(items) {
    const candidates = futureCandidates(items, today), next = candidates[0];
    if (!next) {
      el.nextSession.innerHTML = `<div class="next-copy"><p class="next-label">Looking ahead</p><h3 class="next-title">${items.length ? 'No upcoming dates or teaching weeks' : 'No entries match these filters'}</h3><p>${items.length ? 'Explore the full academic year using the views below.' : 'Reset your filters to see the course timetable.'}</p></div>`;
      return;
    }
    const modules = next.weekOnly ? candidates.filter(candidate => candidate.weekOnly && candidate.date === next.date).map(candidate => candidate.module) : forDate(items, next.date);
    const milestonesOnly = modules.every(isMilestone);
    const label = next.weekOnly ? (next.date <= today ? 'Teaching this week' : 'Next teaching week')
      : milestonesOnly ? (next.date === today ? 'Course milestone today' : 'Next course milestone')
      : next.date === today ? 'Scheduled today' : 'Next scheduled date';
    const notes = modules.filter(module => eventText(module) || module.reviewNote).map(module => `<div class="next-entry-notes">${modules.length > 1 ? `<strong class="next-entry-title">${escapeHTML(module.title)}</strong>` : ''}${eventMarkup(module)}${reviewMarkup(module)}</div>`).join('');
    el.nextSession.innerHTML = `<div class="next-date">${next.weekOnly ? '<span class="week-label">Week commencing</span>' : ''}<span class="date-day">${date(next.date).getDate()}</span><span class="date-month">${escapeHTML(format(next.date, { month: 'short', year: 'numeric' }))}</span>${next.weekOnly ? '' : `<span class="next-weekday">${escapeHTML(format(next.date, { weekday: 'long' }))}</span>`}</div>
      <div class="next-copy"><p class="next-label">${label}</p><h3 class="next-title">${escapeHTML(modules.map(module => module.title).join(' · '))}</h3>${next.weekOnly ? '<p class="precision-note">Exact days to be confirmed.</p>' : ''}${notes}<p>${escapeHTML(unique(modules.map(deliveryDescription)).join(' / '))}</p></div>
      <div class="next-actions">${modules.length === 1 ? `<button type="button" class="button primary" data-id="${ids.get(modules[0])}">Module details</button>` : ''}<button type="button" class="button quiet" data-jump="${next.date}">View this week</button></div>`;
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
    renderStudyPeriods();
    el.timetable.innerHTML = ({ list: renderList, week: renderWeek, month: renderMonth, year: renderYear })[state.view](items);
    const dates = unique(visible.flatMap(module => periodDates(module))).length;
    const weekCount = visible.filter(isWeekOnly).length;
    const titleCount = unique(visible.map(module => module.title)).length;
    el.resultSummary.textContent = `${titleCount} ${titleCount === 1 ? 'module or event' : 'modules or events'} · ${plural(dates, 'exact date')}${weekCount ? ` · ${plural(weekCount, 'block')} with days TBC` : ''}${state.view === 'list' && state.listScope === 'upcoming' ? ' in upcoming entries' : ''}`;
    el.liveStatus.textContent = `${state.course}. ${el.navLabel.textContent}. ${el.resultSummary.textContent}.`;
    el.resetFilters.disabled = !state.search && state.award === 'all' && state.delivery === 'all';
    const activeFilters = Number(Boolean(state.search.trim())) + Number(state.award !== 'all') + Number(state.delivery !== 'all');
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
    el.dialogContent.innerHTML = `<p class="dialog-meta">${escapeHTML(module.course)}</p><div class="session-tags">${tags(module)}</div>${eventMarkup(module)}${reviewMarkup(module)}
      ${isWeekOnly(module) ? `<h3>Teaching week</h3><p class="precision-note">${escapeHTML(scheduleSummary(module))}</p>` : `<h3>${isMilestone(module) ? 'Milestone date' : 'Scheduled dates'}</h3><ul class="date-list">${datesOf(module).map(iso => `<li><time datetime="${iso}">${escapeHTML(format(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}</time></li>`).join('')}</ul>`}
      ${module.displayDate ? `<p class="source-date-label">Timetable label: ${escapeHTML(module.displayDate)}</p>` : ''}
      <dl class="detail-grid">${detail('Award', module.categoryLabel)}${detail('Delivery', module.deliveryType)}${provider(module) === 'other' ? '' : detail('Provider', module.deliveredBy)}${module.credits == null ? '' : detail('Credits', `${module.credits} credits`)}${module.moduleLeader ? detail('Module leader', module.moduleLeader) : ''}${module.room ? detail('Room', module.room) : ''}</dl>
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
    state.search = ''; state.award = 'all'; state.delivery = 'all';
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
    state.course = button.dataset.course; writeStorage('pgTimetableCourse', state.course); syncURL(true); render();
  });
  el.viewControls.addEventListener('click', event => {
    const button = event.target.closest('[data-view]');
    if (!button || !views.includes(button.dataset.view)) return;
    state.view = button.dataset.view; render();
  });
  el.searchInput.addEventListener('input', () => { state.search = el.searchInput.value; render(); });
  el.awardFilter.addEventListener('change', () => { state.award = el.awardFilter.value; render(); });
  el.providerFilter.addEventListener('change', () => { state.delivery = el.providerFilter.value; render(); });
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
    const periods = coursePeriods(true);
    const filters = [state.award === 'all' ? 'All awards' : state.award === 'msc' ? 'MSc' : state.award === 'pgd' ? 'PgD' : 'PgC',
      deliveryLabels[state.delivery]];
    if (state.search.trim()) filters.push(`Search: ${state.search.trim()}`);
    const rows = items.map(module => `<tr><td><strong>${escapeHTML(module.title)}</strong>${eventMarkup(module)}${module.credits == null ? '' : `<br>${module.credits} credits`}</td><td>${isWeekOnly(module) ? escapeHTML(scheduleSummary(module)) : periodDates(module).map(iso => escapeHTML(format(iso, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }))).join('<br>')}${module.displayDate ? `<br>Timetable label: ${escapeHTML(module.displayDate)}` : ''}</td><td>${provider(module) === 'other' ? '' : `${escapeHTML(module.deliveredBy)}<br>`}${escapeHTML(module.deliveryType)}<br>${escapeHTML(module.categoryLabel)}</td><td class="print-notes">${reviewMarkup(module)}${escapeHTML(module.details || '—')}</td></tr>`).join('');
    const periodTable = periods.length ? `<h2>Study and holiday weeks</h2><p>Course calendar notes for this view; module filters do not change these periods. Other dated course entries, including online milestones, still apply.</p><table class="print-periods"><thead><tr><th scope="col">Week commencing</th><th scope="col">Calendar note</th></tr></thead><tbody>${periods.map(period => `<tr><td>${escapeHTML(format(period.weekStart))}</td><td>${escapeHTML(period.label)}</td></tr>`).join('')}</tbody></table>` : '';
    el.printArea.innerHTML = `<h1>Applied Ecology postgraduate timetable</h1><h2>${escapeHTML(state.course)}</h2><p>${escapeHTML(el.navLabel.textContent)} · ${escapeHTML(filters.join(' · '))}</p><p>Scheduled dates follow the course timetable and confirmed teaching arrangements. Online course opening and closing dates are milestones. Check module information for session times and rooms.</p>
      ${items.length ? `<table class="print-table"><thead><tr><th scope="col">Module or event</th><th scope="col">Scheduled dates${state.view === 'week' || state.view === 'month' ? ' in this view' : ''}</th><th scope="col">Delivery and award</th><th scope="col">Schedule notes</th></tr></thead><tbody>${rows}</tbody></table>` : '<p>No matching scheduled dates in this view.</p>'}${periodTable}`;
  }
  el.printBtn.addEventListener('click', () => { preparePrint(); window.print(); });
  window.addEventListener('beforeprint', preparePrint);
  window.addEventListener('popstate', () => {
    const query = new URLSearchParams(location.search);
    state.course = courseFrom(location.hash.slice(1)) || courseFrom(query.get('course')) || courses[0];
    state.view = views.includes(query.get('view')) ? query.get('view') : 'list';
    state.date = clampDate(validDate(query.get('date')) ? query.get('date') : today);
    state.listScope = query.get('scope') === 'all' ? 'all' : 'upcoming';
    render();
  });
  el.navLabel.setAttribute('tabindex', '-1');
  const smallScreen = matchMedia('(max-width: 560px)');
  const setFilterDisclosure = () => { $('filterDisclosure').open = !smallScreen.matches; };
  setFilterDisclosure();
  smallScreen.addEventListener('change', setFilterDisclosure);
  render();
})();
