# Applied Ecology postgraduate timetable

Standalone 2026–27 timetable for Entomology, Integrated Pest Management and Biological Recording at Harper Adams University. The visual treatment follows Entohub, while this repository retains its own GitHub Pages site, navigation, data and assets.

## Files

- `index.html`: semantic page structure and controls.
- `styles.css`: responsive layout, Entohub colours, local Montserrat fonts, light/dark themes and print styles.
- `app.js`: course, award and provider filters; list, week, month and year views; module details and printing.
- `data.js`: the 52 original schedule records, retained without changes pending comparison with the latest master timetable.
- `assets/`: local fonts, their OFL licence and the existing Harper Adams logo used by Entohub. No runtime asset dependency on the Entohub portal.

No build step or backend is required. The root files can be served directly by GitHub Pages. For local development, serve the repository with a static HTTP server and open `index.html`.

## Current review status

This is a design draft. The visible preview notice should remain until the latest master timetable has been checked. Dates, credits, award labels, providers and source notes have been copied unchanged from the previous website. The design must not be treated as evidence that those values are correct.

Known source discrepancies needing the current timetable:

- IPM Global Challenges has Monday dates but Wednesday morning session notes.
- Two Pest Biology blocks contain five dates despite notes specifying Wednesday–Friday or Wednesday–Thursday.
- March EDA lists four dates but notes describe three days and a half day; attendance times must not be inferred.
- HAU GIS lists 19, 20, 22 and 23 April. Its notes distinguish in-person and Teams support; 21 April is deliberately not scheduled.
- Environmental Change and Ecological Monitoring has one date and no duration notes.
- FSC QGIS has separate opening, closing and webinar milestones; these are labelled scheduled dates, not teaching days.

The interface preserves source notes and exact explicit date arrays. The supplied credit values and award applicability also need checking against the current timetable/programme information.

## Behaviour

The default is the selected course's upcoming list. The course choice and light/dark theme are stored locally in the visitor's browser when storage is available. URL parameters support `course`, `view`, `date` and full-year list `scope=all`.

Award filtering retains optional modules and explains that rule beside the filters. The year summary opens a selected month; narrow screens show readable day-by-day month entries. Module details use a keyboard-operable native dialog. Printing includes the current course, filters, period, explicit dates and original notes.

The calendar includes weekends and the week beginning 31 August 2026. Date calculations use explicit components, and the current date is determined in Europe/London.

## Assets and attribution

Montserrat is distributed under the SIL Open Font License; see `assets/OFL.txt`. The Harper Adams University logo is reused from the existing university Entohub project for this university teaching timetable. It is not covered by the font licence.
