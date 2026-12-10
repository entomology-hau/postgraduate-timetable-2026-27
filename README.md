# Applied Ecology postgraduate timetable

Standalone 2026–27 timetable for Entomology, Integrated Pest Management and Biological Recording at Harper Adams University. The visual treatment follows Entohub, while this repository retains its own GitHub Pages address, navigation, data and assets.

## Files

- `index.html`: semantic page structure, controls and a complete no-JavaScript timetable.
- `styles.css`: responsive layout, Entohub colours, local Montserrat fonts, light/dark themes and print styles.
- `app.js`: course, qualification and delivery filters; list, week, month and year views; module details and printing.
- `data.js`: the 57 entries from the existing provisional draft, with source wording and date precision retained.
- `assets/`: local fonts, their OFL licence and the Harper Adams logo used by Entohub. Runtime assets do not depend on the portal.

No build step or backend is required. Serve the root files directly with GitHub Pages or a static HTTP server. The ignored `dist/` and `.openai/` directories are for temporary local preview only.

## Source and review status

This consolidates the earlier timetable draft at commit `a51d43c9c9053d5ce1353a462b7f801c55324567`. That draft cites [Harper Adams' provisional 2026/27 timetable PDF](https://www.harper-adams.ac.uk/documents/postgraduate/260910-Timetable-2026-27942558.pdf). Its 57 entries are retained: 10 Entomology, 19 Integrated Pest Management and 28 Biological Recording.

The PDF could not be fetched during this consolidation. The schedule is carried forward from the existing draft and has not been independently revalidated against a current master timetable. Keep the provisional notice until the user's latest timetable has been checked.

The previous main-branch snapshot contained older dates and blanket credit values. Those values have not been mixed into the newer draft. The original version remains in repository history.

### Date precision

- 42 entries supply a date or explicit date range. Their individual dates are represented in `deliveryDates`.
- 15 entries give a teaching week only. These use `schedulePrecision: "week"`, an empty `deliveryDates` array and week bounds for filtering.
- A week bound ending on Sunday is not an attendance date.
- Week-only blocks appear once above the week/month timetable. They are labelled with exact days to be confirmed, and are excluded from explicit-date counts.
- Five entries do not specify qualification eligibility. They remain visible under every qualification filter, with their missing label stated.
- Credits are not supplied by the earlier draft and are omitted. Delivery modes and providers are shown only to the extent supplied by that draft.

The data include the earlier draft's revised module names and teaching blocks, the Wednesday Global Challenges online sessions, the separate Pest Biology blocks, and separate campus/online GIS entries. QGIS launch and webinar entries remain separate. Reconcile any omitted milestones, exact teaching days, eligibility, session times and rooms with the current master.

## Behaviour

The default is the selected course's upcoming list. The course choice and light/dark theme are stored locally when browser storage is available. URLs support course, view, date and full-year list scope.

Qualification filters retain optional modules and entries with unspecified eligibility; the interface explains that rule. Delivery filters distinguish campus, online, Field Studies Council and unspecified delivery.

Year cards open a month. Narrow screens show readable day entries instead of a compressed month grid, with filters collapsed initially. Module details use a keyboard-operable native dialog. Printing includes the current course, filters, period, date precision and source notes.

The calendar includes weekends and the week beginning 31 August 2026. Date calculations use explicit components, and the current date is determined in Europe/London. The complete provisional timetable remains readable without JavaScript.

## Assets and attribution

Montserrat is distributed under the SIL Open Font License; see `assets/OFL.txt`. The Harper Adams University logo is reused from the existing university Entohub project for this university teaching timetable. It is not covered by the font licence.
