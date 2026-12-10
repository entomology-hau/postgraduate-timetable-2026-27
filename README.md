# Applied Ecology postgraduate timetable

Standalone 2026–27 timetable for Entomology, Integrated Pest Management and Biological Recording at Harper Adams University. The design follows Entohub while this timetable retains its own GitHub Pages address, navigation, data and assets.

## Files

- `index.html`: semantic page structure, controls and a complete no-JavaScript timetable.
- `styles.css`: responsive layout, Entohub colours, local Montserrat fonts, light/dark themes and print styles.
- `app.js`: course, qualification and delivery filters; list, week, month and year views; details and printing.
- `data.js`: relevant entries extracted from the supplied course timetable, with source cells and date corrections recorded.
- `assets/`: local fonts, their OFL licence and the Harper Adams logo used by Entohub.

No build step or backend is required. Serve the root files with GitHub Pages or a static HTTP server. The ignored `dist/` and `.openai/` directories are temporary local preview files.

## Timetable source

Reconciled on **10 December 2026** against the supplied **HH x2 all courses 2026-27.xlsx**, worksheet **2026-27**, using only these columns:

| Column | Course content |
| --- | --- |
| J | Entomology |
| K | Integrated Pest Management |
| L | Biological Recording: Harper Adams teaching |
| M | Biological Recording: Field Studies Council courses |

Column A provides teaching-week commencement dates, including merged date cells. No other course columns are imported. The complete workbook is not included in this repository. Its SHA-256 is recorded in `TIMETABLE_META` so a later update can identify the exact source version.

The extraction contains **54 records from 53 course cells**: **10 Entomology, 16 IPM and 28 Biological Recording**. GIS cell L51 is represented by separate campus and Teams-support records. All 53 relevant teaching/milestone cells are covered. Independent-study and holiday cells are retained separately in `ACADEMIC_PERIODS`.

Each record includes its source cell, date-anchor cell, original relevant cell text, qualification basis and any date correction. Titles have consistent spacing and punctuation; module names follow the workbook.

### Biological Control and Systematics correction

The course manager specified that Biological Control and Insect Systematics & Diversity have exchanged weeks. The workbook still shows the preceding arrangement, so the following explicit overrides are applied:

| Module | Workbook | Corrected week commencing |
| --- | --- | --- |
| Biological Control — Entomology | J32 / A32: 4 January 2027 | **16 November 2026** |
| Biological Control — IPM | K32 / A32: 4 January 2027 | **16 November 2026**, aligned with the shared module |
| Insect Systematics & Diversity — Entomology | J24 / A24: 16 November 2026 | **4 January 2027** |

**Plant Protection Products remains in the week commencing 4 January 2027.** On 10 December 2026, the course manager approved publication with no change to its existing draft week. This retained week overrides workbook K24's older week commencing 16 November position. The subsequent confirmation that week blocks run Monday–Friday gives its attendance dates as **4–8 January 2027**.

### Other corrections from the preceding draft

| Change | Source evidence |
| --- | --- |
| Fundamentals of Entomology: week commencing **5 October 2026** for Entomology and Biological Recording | J14, L14 / merged A14:A16 |
| Forest & Woodland Management: **IPM**, week commencing **19 October** | K18; L18 is blank |
| Retain Global Challenges on **11 November, 09:00–12:00 online**, and **3 December** | K22 and K26 |
| Remove draft Global Challenges entries on 6 October, 21 October and 27 January | Those entries are absent from K14, K18 and K36 |
| Remove draft Pest Biology on 17–19 March | K45:K46 is blank; the two October blocks remain |
| Use **Insect Biology** for the week commencing **22 February** | J41 |
| Crop Management Principles: week commencing **22 February**, not 15 February | K41; K40 is blank |
| Restore QGIS course closure on **26 March** | M47 |
| Preserve Biological Recording and Surveying as its own September block, with shared afternoon teaching | L12 text and threaded comment |

### Qualifications

The workbook's symbols **and colours** are interpreted together, then written as text for accessibility:

| Source key | Displayed label |
| --- | --- |
| Red `#A20000`, ●; J1/L1 | PgC + PgD + MSc |
| Blue `#004E9A`, ♦; J2/L2 | PgD + MSc |
| Green `#005E00`, ■; J3:J4/L3:L4 | MSc only |
| Grey `#808080`; L5 | Optional module |

J12/K12 Skills in Applied Ecology use the all-awards red even though their text omits ●. Grey unmarked cells—including IPM Forest & Woodland Management, Human Insect Interactions and both Regenerative Approaches blocks—are options. All FSC entries except the red/● Botanical Skills block are grey options. The QGIS milestones and webinars inherit the classification of that module; they are not six separate module choices.

Optional status does not establish which awards may choose a module. Options remain visible under all qualification filters, and the interface asks students to check their course's module choices. No credit values are invented.

### Confirmed teaching days and calendar context

- **All 54 records now have scheduled dates.** The workbook explicitly dates 39 entries, including **two online-course milestones**, QGIS opening on 12 February and closing on 26 March.
- On 10 December 2026, the course manager confirmed that week blocks run **Monday–Friday unless specific days are supplied**. All **15 formerly week-only blocks** now contain exactly five Monday–Friday dates, with Friday as the final date.
- Every explicit exception stays unchanged: the first EDA block is **26–27 October**, the March EDA block is **8–11 March**, and FSC courses retain their specified weekend dates. This confirmation does not add attendance to study/holiday weeks or online-course milestones.
- Source metadata retains the original week precision and records the course manager's confirmation. No active timetable entries are marked with unconfirmed days.
- QGIS webinars are 19/26 February and 5/12 March, **17:30–18:30**. Opening/closing milestones have no invented session times.
- March EDA is explicitly Monday–Thursday, **8–11 March**, for all three courses.
- GIS campus teaching is **19–20 April**; Teams support is **22–23 April, 09:00–12:00**. Wednesday is not included.
- FSC in-person locations come from M7: Preston Montford unless the cell specifies Rhyd-y-creuau (Ferns, M55).
- December study/holiday weeks apply to Entomology/IPM only; the corresponding Biological Recording cells are blank. March study weeks apply to all three courses. They sit outside teaching counts and next-session logic, and do not hide the QGIS closure.

### Delivery and provider defaults

On 10 December 2026, the course manager confirmed the default: all Harper Adams teaching is on campus unless explicitly stated otherwise. The 32 previously unspecified entries are now Harper Adams campus sessions; the already-online Global Challenges entry also has Harper Adams as its provider. All Field Studies Council in-person and online entries retain their supplied delivery modes. All 54 records now have a provider and mode: 33 Harper Adams on campus, 2 Harper Adams online, 13 FSC in person and 6 FSC online. Teaching dates, qualifications and other module information remain unchanged. Provider colours are green for Harper Adams and orange for FSC, with text labels and theme-specific palettes. The delivery filter includes each provider/mode combination and an all-online option.

## Behaviour

The default is the selected course's upcoming list. Course choice and light/dark theme are stored locally when storage is available. URLs support course, view, date and full-year list scope.

Year view uses traditional Monday–Sunday month calendars, showing every scheduled date and selectable module entry. Two months appear side by side on larger screens; smaller screens show one month at a time while retaining the calendar grid. Concise module codes on phones have a full-title key beneath each month, and every event has a complete accessible label. Month headings open the larger month view. All course, qualification and delivery filters apply to the calendars and their keys.

The separate month view keeps its readable day-by-day phone layout, with filters collapsed initially. Details use a keyboard-operable native dialog. Printing includes the current course, filters, period and relevant notes.

The calendar includes weekends and the week beginning 31 August 2026. Dates use explicit components, and the current date uses Europe/London. The complete timetable remains readable without JavaScript. Source notices, the interactive data and the static fallback must be updated together when the master changes.

Publication was approved on 10 December 2026. Use the live university timetable and module information for session times, rooms and later changes.

## Assets and attribution

Montserrat is distributed under the SIL Open Font License; see `assets/OFL.txt`. The Harper Adams University logo is reused from the existing university Entohub project for this university teaching timetable. It is not covered by the font licence.
