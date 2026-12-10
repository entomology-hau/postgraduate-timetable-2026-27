// Relevant course data from the supplied workbook; date corrections are recorded per entry.
const TIMETABLE_META = {
  "academicYear": "2026–27",
  "sourceWorkbook": "HH x2 all courses 2026-27.xlsx",
  "sourceSheet": "2026-27",
  "sourceColumns": {
    "J": "Entomology",
    "K": "Integrated Pest Management",
    "L": "Biological Recording — Harper Adams",
    "M": "Biological Recording — Field Studies Council"
  },
  "sourceSha256": "20a819343a5cc68363df6d50c6ce03b4b0cc25aaf68f9eaa6acf6742a84f753b",
  "checkedOn": "2026-12-10",
  "deliveryRule": "Confirmed by course manager on 10 December 2026: Harper Adams on campus unless specified online; Field Studies Council in person or online as stated.",
  "reviewStatus": "Master workbook reconciled with course-manager date corrections",
  "note": "54 dated entries from 53 relevant workbook cells. GIS is split by delivery mode. The course manager confirmed Monday-Friday attendance for all 15 formerly week-only blocks; the other 39 explicitly dated entries keep their supplied dates. Qualification symbols and legend colours are translated into text; optional status does not establish individual award eligibility. Online course opening/closing dates are milestones. Study and holiday weeks are separate context."
};
const MODULES = [
  {
    "course": "Entomology",
    "title": "Induction",
    "schedulePrecision": "dates",
    "weekStart": "2026-09-21",
    "startDate": "2026-09-21",
    "endDate": "2026-09-21",
    "deliveryDates": [
      "2026-09-21"
    ],
    "displayDate": "21 September",
    "details": "Monday; September starters only.",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "msc",
    "categoryLabel": "PgC + PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "J11",
      "blockDateCell": "A11",
      "workbookWeekStart": "2026-09-21",
      "originalText": "● INDUCTION (All)\n(Monday. September starts only)",
      "qualification": {
        "basis": "Symbol ● matches the qualification legend",
        "legendCells": "J1 / L1"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Entomology",
    "title": "Skills in Applied Ecology",
    "schedulePrecision": "dates",
    "weekStart": "2026-09-21",
    "startDate": "2026-09-22",
    "endDate": "2026-09-25",
    "deliveryDates": [
      "2026-09-22",
      "2026-09-23",
      "2026-09-24",
      "2026-09-25"
    ],
    "displayDate": "22–25 September",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "msc",
    "categoryLabel": "PgC + PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "J12",
      "blockDateCell": "A11",
      "workbookWeekStart": "2026-09-21",
      "originalText": "Skills in Applied Ecology \n(Tuesday to Friday)",
      "qualification": {
        "basis": "Red fill #A20000 matches all-awards legend; symbol absent",
        "legendCells": "J1 / L1"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Entomology",
    "title": "Fundamentals of Entomology",
    "schedulePrecision": "dates",
    "weekStart": "2026-10-05",
    "startDate": "2026-10-05",
    "endDate": "2026-10-09",
    "deliveryDates": [
      "2026-10-05",
      "2026-10-06",
      "2026-10-07",
      "2026-10-08",
      "2026-10-09"
    ],
    "displayDate": "5–9 October",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "msc",
    "categoryLabel": "PgC + PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "J14",
      "blockDateCell": "A14",
      "workbookWeekStart": "2026-10-05",
      "originalText": "● Fundamentals of Entomology",
      "qualification": {
        "basis": "Symbol ● matches the qualification legend",
        "legendCells": "J1 / L1"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Entomology",
    "title": "Experimental Design & Analysis",
    "schedulePrecision": "dates",
    "weekStart": "2026-10-26",
    "startDate": "2026-10-26",
    "endDate": "2026-10-27",
    "deliveryDates": [
      "2026-10-26",
      "2026-10-27"
    ],
    "displayDate": "26–27 October",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "pathway",
    "categoryLabel": "MSc only",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "J19",
      "blockDateCell": "A19",
      "workbookWeekStart": "2026-10-26",
      "originalText": "■ Experimental Design & Analysis\n(Monday & Tuesday )",
      "qualification": {
        "basis": "Symbol ■ matches the qualification legend",
        "legendCells": "J3:J4 / L3:L4"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Entomology",
    "title": "Biological Control",
    "schedulePrecision": "dates",
    "weekStart": "2026-11-16",
    "startDate": "2026-11-16",
    "endDate": "2026-11-20",
    "deliveryDates": [
      "2026-11-16",
      "2026-11-17",
      "2026-11-18",
      "2026-11-19",
      "2026-11-20"
    ],
    "displayDate": "16–20 November",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "advanced",
    "categoryLabel": "PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "J32",
      "blockDateCell": "A32",
      "workbookWeekStart": "2027-01-04",
      "originalText": "♦ Biological Control",
      "qualification": {
        "basis": "Symbol ♦ matches the qualification legend",
        "legendCells": "J2 / L2"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "dateAdjustment": "Course-manager correction, 10 December 2026: Biological Control and Insect Systematics & Diversity exchanged teaching weeks.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Entomology",
    "title": "Insect Systematics & Diversity",
    "schedulePrecision": "dates",
    "weekStart": "2027-01-04",
    "startDate": "2027-01-04",
    "endDate": "2027-01-08",
    "deliveryDates": [
      "2027-01-04",
      "2027-01-05",
      "2027-01-06",
      "2027-01-07",
      "2027-01-08"
    ],
    "displayDate": "4–8 January",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "advanced",
    "categoryLabel": "PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "J24",
      "blockDateCell": "A24",
      "workbookWeekStart": "2026-11-16",
      "originalText": "♦  Insect Systematics & Diversity",
      "qualification": {
        "basis": "Symbol ♦ matches the qualification legend",
        "legendCells": "J2 / L2"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "dateAdjustment": "Course-manager correction, 10 December 2026: Biological Control and Insect Systematics & Diversity exchanged teaching weeks.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Entomology",
    "title": "Human Insect Interactions",
    "schedulePrecision": "dates",
    "weekStart": "2027-01-25",
    "startDate": "2027-01-25",
    "endDate": "2027-01-29",
    "deliveryDates": [
      "2027-01-25",
      "2027-01-26",
      "2027-01-27",
      "2027-01-28",
      "2027-01-29"
    ],
    "displayDate": "25–29 January",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "advanced",
    "categoryLabel": "PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "J36",
      "blockDateCell": "A36",
      "workbookWeekStart": "2027-01-25",
      "originalText": "♦ Human Insect Interactions",
      "qualification": {
        "basis": "Symbol ♦ matches the qualification legend",
        "legendCells": "J2 / L2"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Entomology",
    "title": "Insect Biology",
    "schedulePrecision": "dates",
    "weekStart": "2027-02-22",
    "startDate": "2027-02-22",
    "endDate": "2027-02-26",
    "deliveryDates": [
      "2027-02-22",
      "2027-02-23",
      "2027-02-24",
      "2027-02-25",
      "2027-02-26"
    ],
    "displayDate": "22–26 February",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "advanced",
    "categoryLabel": "PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "J41",
      "blockDateCell": "A41",
      "workbookWeekStart": "2027-02-22",
      "originalText": "♦Insect Biology",
      "qualification": {
        "basis": "Symbol ♦ matches the qualification legend",
        "legendCells": "J2 / L2"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Entomology",
    "title": "Experimental Design & Analysis",
    "schedulePrecision": "dates",
    "weekStart": "2027-03-08",
    "startDate": "2027-03-08",
    "endDate": "2027-03-11",
    "deliveryDates": [
      "2027-03-08",
      "2027-03-09",
      "2027-03-10",
      "2027-03-11"
    ],
    "displayDate": "8–11 March",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "pathway",
    "categoryLabel": "MSc only",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "J43",
      "blockDateCell": "A43",
      "workbookWeekStart": "2027-03-08",
      "originalText": "■ Experimental Design & Analysis \n(Monday - Thursday)",
      "qualification": {
        "basis": "Symbol ■ matches the qualification legend",
        "legendCells": "J3:J4 / L3:L4"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Entomology",
    "title": "Insect Ecology & Conservation",
    "schedulePrecision": "dates",
    "weekStart": "2027-04-12",
    "startDate": "2027-04-12",
    "endDate": "2027-04-16",
    "deliveryDates": [
      "2027-04-12",
      "2027-04-13",
      "2027-04-14",
      "2027-04-15",
      "2027-04-16"
    ],
    "displayDate": "12–16 April",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "advanced",
    "categoryLabel": "PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "J50",
      "blockDateCell": "A50",
      "workbookWeekStart": "2027-04-12",
      "originalText": "♦ Insect Ecology & Conservation",
      "qualification": {
        "basis": "Symbol ♦ matches the qualification legend",
        "legendCells": "J2 / L2"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Induction",
    "schedulePrecision": "dates",
    "weekStart": "2026-09-21",
    "startDate": "2026-09-21",
    "endDate": "2026-09-21",
    "deliveryDates": [
      "2026-09-21"
    ],
    "displayDate": "21 September",
    "details": "Monday; September starters only.",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "msc",
    "categoryLabel": "PgC + PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K11",
      "blockDateCell": "A11",
      "workbookWeekStart": "2026-09-21",
      "originalText": "● INDUCTION (All)\n(Monday. September starts only)",
      "qualification": {
        "basis": "Symbol ● matches the qualification legend",
        "legendCells": "J1 / L1"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Skills in Applied Ecology",
    "schedulePrecision": "dates",
    "weekStart": "2026-09-21",
    "startDate": "2026-09-22",
    "endDate": "2026-09-25",
    "deliveryDates": [
      "2026-09-22",
      "2026-09-23",
      "2026-09-24",
      "2026-09-25"
    ],
    "displayDate": "22–25 September",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "msc",
    "categoryLabel": "PgC + PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K12",
      "blockDateCell": "A11",
      "workbookWeekStart": "2026-09-21",
      "originalText": "Skills in Applied Ecology \n(Tuesday to Friday)",
      "qualification": {
        "basis": "Red fill #A20000 matches all-awards legend; symbol absent",
        "legendCells": "J1 / L1"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Pest Biology",
    "schedulePrecision": "dates",
    "weekStart": "2026-10-05",
    "startDate": "2026-10-07",
    "endDate": "2026-10-09",
    "deliveryDates": [
      "2026-10-07",
      "2026-10-08",
      "2026-10-09"
    ],
    "displayDate": "7–9 October",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "msc",
    "categoryLabel": "PgC + PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K15",
      "blockDateCell": "A14",
      "workbookWeekStart": "2026-10-05",
      "originalText": "● Pest Biology\n(Wednesday to Friday)",
      "qualification": {
        "basis": "Symbol ● matches the qualification legend",
        "legendCells": "J1 / L1"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Forest & Woodland Management",
    "schedulePrecision": "dates",
    "weekStart": "2026-10-19",
    "startDate": "2026-10-19",
    "endDate": "2026-10-23",
    "deliveryDates": [
      "2026-10-19",
      "2026-10-20",
      "2026-10-21",
      "2026-10-22",
      "2026-10-23"
    ],
    "displayDate": "19–23 October",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K18",
      "blockDateCell": "A18",
      "workbookWeekStart": "2026-10-19",
      "originalText": "Forest & Woodland Management",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Experimental Design & Analysis",
    "schedulePrecision": "dates",
    "weekStart": "2026-10-26",
    "startDate": "2026-10-26",
    "endDate": "2026-10-27",
    "deliveryDates": [
      "2026-10-26",
      "2026-10-27"
    ],
    "displayDate": "26–27 October",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "pathway",
    "categoryLabel": "MSc only",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K19",
      "blockDateCell": "A19",
      "workbookWeekStart": "2026-10-26",
      "originalText": "■ Experimental Design & Analysis\n(Monday & Tueday)",
      "qualification": {
        "basis": "Symbol ■ matches the qualification legend",
        "legendCells": "J3:J4 / L3:L4"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Pest Biology",
    "schedulePrecision": "dates",
    "weekStart": "2026-10-26",
    "startDate": "2026-10-28",
    "endDate": "2026-10-29",
    "deliveryDates": [
      "2026-10-28",
      "2026-10-29"
    ],
    "displayDate": "28–29 October",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "msc",
    "categoryLabel": "PgC + PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K20",
      "blockDateCell": "A19",
      "workbookWeekStart": "2026-10-26",
      "originalText": "● Pest Biology\n(Wednesday & Thursday)",
      "qualification": {
        "basis": "Symbol ● matches the qualification legend",
        "legendCells": "J1 / L1"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Global Challenges for Sustainable Futures",
    "schedulePrecision": "dates",
    "weekStart": "2026-11-09",
    "startDate": "2026-11-11",
    "endDate": "2026-11-11",
    "deliveryDates": [
      "2026-11-11"
    ],
    "displayDate": "11 November",
    "details": "Online only, Wednesday 09:00–12:00.",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "online",
    "deliveryType": "Online",
    "category": "advanced",
    "categoryLabel": "PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K22",
      "blockDateCell": "A22",
      "workbookWeekStart": "2026-11-09",
      "originalText": "♦ Global Challenges for Sustainable Futures \n(ONLINE ONLY - Wednesday 9am - 12 noon)",
      "qualification": {
        "basis": "Symbol ♦ matches the qualification legend",
        "legendCells": "J2 / L2"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026)."
    },
    "eventLabel": "Online teaching · 09:00–12:00"
  },
  {
    "course": "Integrated Pest Management",
    "title": "Biological Control",
    "schedulePrecision": "dates",
    "weekStart": "2026-11-16",
    "startDate": "2026-11-16",
    "endDate": "2026-11-20",
    "deliveryDates": [
      "2026-11-16",
      "2026-11-17",
      "2026-11-18",
      "2026-11-19",
      "2026-11-20"
    ],
    "displayDate": "16–20 November",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "advanced",
    "categoryLabel": "PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K32",
      "blockDateCell": "A32",
      "workbookWeekStart": "2027-01-04",
      "originalText": "♦  Biological Control",
      "qualification": {
        "basis": "Symbol ♦ matches the qualification legend",
        "legendCells": "J2 / L2"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "dateAdjustment": "Course-manager correction, 10 December 2026: Biological Control and Insect Systematics & Diversity exchanged teaching weeks. Shared module aligned across Entomology and IPM.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Global Challenges for Sustainable Futures",
    "schedulePrecision": "dates",
    "weekStart": "2026-11-30",
    "startDate": "2026-12-03",
    "endDate": "2026-12-03",
    "deliveryDates": [
      "2026-12-03"
    ],
    "displayDate": "3 December",
    "details": "Thursday only.",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "advanced",
    "categoryLabel": "PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K26",
      "blockDateCell": "A26",
      "workbookWeekStart": "2026-11-30",
      "originalText": "♦ Global Challenges for Sustainable Futures \n(Thursday only)",
      "qualification": {
        "basis": "Symbol ♦ matches the qualification legend",
        "legendCells": "J2 / L2"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Plant Protection Products",
    "schedulePrecision": "dates",
    "weekStart": "2027-01-04",
    "startDate": "2027-01-04",
    "endDate": "2027-01-08",
    "deliveryDates": [
      "2027-01-04",
      "2027-01-05",
      "2027-01-06",
      "2027-01-07",
      "2027-01-08"
    ],
    "displayDate": "4–8 January",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "advanced",
    "categoryLabel": "PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K24",
      "blockDateCell": "A24",
      "workbookWeekStart": "2026-11-16",
      "originalText": "♦ Plant Protection Products",
      "qualification": {
        "basis": "Symbol ♦ matches the qualification legend",
        "legendCells": "J2 / L2"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "dateAdjustment": "Course manager approved publication with no change to the existing draft: retain the week of 4 January 2027. Confirmed 10 December 2026.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Human Insect Interactions",
    "schedulePrecision": "dates",
    "weekStart": "2027-01-25",
    "startDate": "2027-01-25",
    "endDate": "2027-01-29",
    "deliveryDates": [
      "2027-01-25",
      "2027-01-26",
      "2027-01-27",
      "2027-01-28",
      "2027-01-29"
    ],
    "displayDate": "25–29 January",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K36",
      "blockDateCell": "A36",
      "workbookWeekStart": "2027-01-25",
      "originalText": "Human Insect Interactions",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Crop Management Principles (first block)",
    "schedulePrecision": "dates",
    "weekStart": "2027-02-22",
    "startDate": "2027-02-22",
    "endDate": "2027-02-26",
    "deliveryDates": [
      "2027-02-22",
      "2027-02-23",
      "2027-02-24",
      "2027-02-25",
      "2027-02-26"
    ],
    "displayDate": "22–26 February",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "advanced",
    "categoryLabel": "PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K41",
      "blockDateCell": "A41",
      "workbookWeekStart": "2027-02-22",
      "originalText": "♦ Crop Management - Principles (1st)",
      "qualification": {
        "basis": "Symbol ♦ matches the qualification legend",
        "legendCells": "J2 / L2"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Experimental Design & Analysis",
    "schedulePrecision": "dates",
    "weekStart": "2027-03-08",
    "startDate": "2027-03-08",
    "endDate": "2027-03-11",
    "deliveryDates": [
      "2027-03-08",
      "2027-03-09",
      "2027-03-10",
      "2027-03-11"
    ],
    "displayDate": "8–11 March",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "pathway",
    "categoryLabel": "MSc only",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K43",
      "blockDateCell": "A43",
      "workbookWeekStart": "2027-03-08",
      "originalText": "■ Experimental Design & Analysis \n(Monday - Thursday)",
      "qualification": {
        "basis": "Symbol ■ matches the qualification legend",
        "legendCells": "J3:J4 / L3:L4"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Crop Management Practices (second block)",
    "schedulePrecision": "dates",
    "weekStart": "2027-04-12",
    "startDate": "2027-04-12",
    "endDate": "2027-04-16",
    "deliveryDates": [
      "2027-04-12",
      "2027-04-13",
      "2027-04-14",
      "2027-04-15",
      "2027-04-16"
    ],
    "displayDate": "12–16 April",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "advanced",
    "categoryLabel": "PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K50",
      "blockDateCell": "A50",
      "workbookWeekStart": "2027-04-12",
      "originalText": "♦Crop Management - Practices  (2nd)",
      "qualification": {
        "basis": "Symbol ♦ matches the qualification legend",
        "legendCells": "J2 / L2"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Regenerative Approaches for Contemporary Farming Systems",
    "schedulePrecision": "dates",
    "weekStart": "2027-05-10",
    "startDate": "2027-05-14",
    "endDate": "2027-05-14",
    "deliveryDates": [
      "2027-05-14"
    ],
    "displayDate": "14 May",
    "details": "Friday only.",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K54",
      "blockDateCell": "A54",
      "workbookWeekStart": "2027-05-10",
      "originalText": "Regenerative Approaches for Contemporary Farming Systems \n(Friday only)",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Integrated Pest Management",
    "title": "Regenerative Approaches for Contemporary Farming Systems",
    "schedulePrecision": "dates",
    "weekStart": "2027-05-31",
    "startDate": "2027-06-01",
    "endDate": "2027-06-04",
    "deliveryDates": [
      "2027-06-01",
      "2027-06-02",
      "2027-06-03",
      "2027-06-04"
    ],
    "displayDate": "1–4 June",
    "details": "Tuesday–Friday.",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "K57",
      "blockDateCell": "A57",
      "workbookWeekStart": "2027-05-31",
      "originalText": "Regenerative Approaches for Contemporary Farming Systems \n(Tuesday - Friday only)",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Biological Recording",
    "title": "Broadleaf Trees: Summer Identification, Ecology and Surveying",
    "schedulePrecision": "dates",
    "weekStart": "2026-08-31",
    "startDate": "2026-09-04",
    "endDate": "2026-09-06",
    "deliveryDates": [
      "2026-09-04",
      "2026-09-05",
      "2026-09-06"
    ],
    "displayDate": "4–6 September",
    "details": "Preston Montford",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "field",
    "deliveryType": "In person",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M8",
      "blockDateCell": "A8",
      "workbookWeekStart": "2026-08-31",
      "originalText": "Broadleaf Trees - Summer Identification, Ecology and Surveying\n 4th to 6th September",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    }
  },
  {
    "course": "Biological Recording",
    "title": "Terrestrial Mammals: Ecology, Conservation and Surveying",
    "schedulePrecision": "dates",
    "weekStart": "2026-09-07",
    "startDate": "2026-09-11",
    "endDate": "2026-09-13",
    "deliveryDates": [
      "2026-09-11",
      "2026-09-12",
      "2026-09-13"
    ],
    "displayDate": "11–13 September",
    "details": "Preston Montford",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "field",
    "deliveryType": "In person",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M9",
      "blockDateCell": "A9",
      "workbookWeekStart": "2026-09-07",
      "originalText": "Terrestrial Mammals - Ecology, Conservation and Surveying\n 11th to 13th September",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    }
  },
  {
    "course": "Biological Recording",
    "title": "Freshwater Invertebrates: Ecology, Conservation and Identification",
    "schedulePrecision": "dates",
    "weekStart": "2026-09-14",
    "startDate": "2026-09-18",
    "endDate": "2026-09-20",
    "deliveryDates": [
      "2026-09-18",
      "2026-09-19",
      "2026-09-20"
    ],
    "displayDate": "18–20 September",
    "details": "Preston Montford",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "field",
    "deliveryType": "In person",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M10",
      "blockDateCell": "A10",
      "workbookWeekStart": "2026-09-14",
      "originalText": "Freshwater Invertebrates - Ecology, Conservation and Identification\n 18th to 20th September",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    }
  },
  {
    "course": "Biological Recording",
    "title": "Induction",
    "schedulePrecision": "dates",
    "weekStart": "2026-09-21",
    "startDate": "2026-09-21",
    "endDate": "2026-09-21",
    "deliveryDates": [
      "2026-09-21"
    ],
    "displayDate": "21 September",
    "details": "Monday; September starters only.",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "msc",
    "categoryLabel": "PgC + PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "L11",
      "blockDateCell": "A11",
      "workbookWeekStart": "2026-09-21",
      "originalText": "● INDUCTION (All)\n(Monday. September starts only)",
      "qualification": {
        "basis": "Symbol ● matches the qualification legend",
        "legendCells": "J1 / L1"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Biological Recording",
    "title": "Biological Recording and Surveying",
    "schedulePrecision": "dates",
    "weekStart": "2026-09-21",
    "startDate": "2026-09-22",
    "endDate": "2026-09-25",
    "deliveryDates": [
      "2026-09-22",
      "2026-09-23",
      "2026-09-24",
      "2026-09-25"
    ],
    "displayDate": "22–25 September",
    "details": "Afternoon teaching is shared with Skills in Applied Ecology.",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "msc",
    "categoryLabel": "PgC + PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "L12",
      "blockDateCell": "A11",
      "workbookWeekStart": "2026-09-21",
      "originalText": "● Biological Recording and Surveying \n(Tuesday to Friday)",
      "qualification": {
        "basis": "Symbol ● matches the qualification legend",
        "legendCells": "J1 / L1"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "comment": "shared teaching with Skills in Applied Eco for afternoons only",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Biological Recording",
    "title": "Fungi: Ecology and Identification",
    "schedulePrecision": "dates",
    "weekStart": "2026-09-28",
    "startDate": "2026-10-02",
    "endDate": "2026-10-04",
    "deliveryDates": [
      "2026-10-02",
      "2026-10-03",
      "2026-10-04"
    ],
    "displayDate": "2–4 October",
    "details": "Preston Montford",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "field",
    "deliveryType": "In person",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M13",
      "blockDateCell": "A13",
      "workbookWeekStart": "2026-09-28",
      "originalText": "Fungi - Ecology and Identification\n2nd to 4th October",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    }
  },
  {
    "course": "Biological Recording",
    "title": "Fundamentals of Entomology",
    "schedulePrecision": "dates",
    "weekStart": "2026-10-05",
    "startDate": "2026-10-05",
    "endDate": "2026-10-09",
    "deliveryDates": [
      "2026-10-05",
      "2026-10-06",
      "2026-10-07",
      "2026-10-08",
      "2026-10-09"
    ],
    "displayDate": "5–9 October",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "L14",
      "blockDateCell": "A14",
      "workbookWeekStart": "2026-10-05",
      "originalText": "Fundamentals of Entomology",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Biological Recording",
    "title": "Experimental Design & Analysis",
    "schedulePrecision": "dates",
    "weekStart": "2026-10-26",
    "startDate": "2026-10-26",
    "endDate": "2026-10-27",
    "deliveryDates": [
      "2026-10-26",
      "2026-10-27"
    ],
    "displayDate": "26–27 October",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "pathway",
    "categoryLabel": "MSc only",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "L19",
      "blockDateCell": "A19",
      "workbookWeekStart": "2026-10-26",
      "originalText": "■ Experimental Design & Analysis\n(Monday & Tuesday )",
      "qualification": {
        "basis": "Symbol ■ matches the qualification legend",
        "legendCells": "J3:J4 / L3:L4"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Biological Recording",
    "title": "Human Insect Interactions",
    "schedulePrecision": "dates",
    "weekStart": "2027-01-25",
    "startDate": "2027-01-25",
    "endDate": "2027-01-29",
    "deliveryDates": [
      "2027-01-25",
      "2027-01-26",
      "2027-01-27",
      "2027-01-28",
      "2027-01-29"
    ],
    "displayDate": "25–29 January",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "L36",
      "blockDateCell": "A36",
      "workbookWeekStart": "2027-01-25",
      "originalText": "Human Insect Interactions",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Biological Recording",
    "title": "Broadleaf and Conifer Trees: Winter Identification and Ecology",
    "schedulePrecision": "dates",
    "weekStart": "2027-02-01",
    "startDate": "2027-02-05",
    "endDate": "2027-02-07",
    "deliveryDates": [
      "2027-02-05",
      "2027-02-06",
      "2027-02-07"
    ],
    "displayDate": "5–7 February",
    "details": "Preston Montford",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "field",
    "deliveryType": "In person",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M37",
      "blockDateCell": "A37",
      "workbookWeekStart": "2027-02-01",
      "originalText": "Broadleaf and Conifer Trees: Winter identification and Ecology\n5th to 7th February",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    }
  },
  {
    "course": "Biological Recording",
    "title": "Discovering Geographical Information Systems using QGIS",
    "schedulePrecision": "dates",
    "weekStart": "2027-02-08",
    "startDate": "2027-02-12",
    "endDate": "2027-02-12",
    "deliveryDates": [
      "2027-02-12"
    ],
    "displayDate": "12 February",
    "details": "Online course opens. Course milestone; no teaching session or time is specified for this date.",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "online",
    "deliveryType": "Online",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M38",
      "blockDateCell": "A38",
      "workbookWeekStart": "2027-02-08",
      "originalText": "Discovering Geographical Information Systems using  QGIS \nLaunched ONLINE ONLY - Friday 12th February",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    },
    "eventLabel": "Online course opens",
    "eventKind": "milestone"
  },
  {
    "course": "Biological Recording",
    "title": "Discovering Geographical Information Systems using QGIS",
    "schedulePrecision": "dates",
    "weekStart": "2027-02-15",
    "startDate": "2027-02-19",
    "endDate": "2027-02-19",
    "deliveryDates": [
      "2027-02-19"
    ],
    "displayDate": "19 February",
    "details": "Webinar · 17:30–18:30.",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "online",
    "deliveryType": "Online",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M40",
      "blockDateCell": "A40",
      "workbookWeekStart": "2027-02-15",
      "originalText": "Discovering Geographical Information Systems using  QGIS \nONLINE WEBINAR - Friday 19th February - 5.30PM - 6.30PM ONLY",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    },
    "eventLabel": "Webinar · 17:30–18:30"
  },
  {
    "course": "Biological Recording",
    "title": "Discovering Geographical Information Systems using QGIS",
    "schedulePrecision": "dates",
    "weekStart": "2027-02-22",
    "startDate": "2027-02-26",
    "endDate": "2027-02-26",
    "deliveryDates": [
      "2027-02-26"
    ],
    "displayDate": "26 February",
    "details": "Webinar · 17:30–18:30.",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "online",
    "deliveryType": "Online",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M41",
      "blockDateCell": "A41",
      "workbookWeekStart": "2027-02-22",
      "originalText": "Discovering Geographical Information Systems using  QGIS \nONLINE WEBINAR - Friday 26th February - 5.30PM - 6.30PM ONLY",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    },
    "eventLabel": "Webinar · 17:30–18:30"
  },
  {
    "course": "Biological Recording",
    "title": "Discovering Geographical Information Systems using QGIS",
    "schedulePrecision": "dates",
    "weekStart": "2027-03-01",
    "startDate": "2027-03-05",
    "endDate": "2027-03-05",
    "deliveryDates": [
      "2027-03-05"
    ],
    "displayDate": "5 March",
    "details": "Webinar · 17:30–18:30.",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "online",
    "deliveryType": "Online",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M42",
      "blockDateCell": "A42",
      "workbookWeekStart": "2027-03-01",
      "originalText": "Discovering Geographical Information Systems using  QGIS \nONLINE WEBINAR - Friday 5th March - 5.30PM - 6.30PM ONLY",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    },
    "eventLabel": "Webinar · 17:30–18:30"
  },
  {
    "course": "Biological Recording",
    "title": "Experimental Design & Analysis",
    "schedulePrecision": "dates",
    "weekStart": "2027-03-08",
    "startDate": "2027-03-08",
    "endDate": "2027-03-11",
    "deliveryDates": [
      "2027-03-08",
      "2027-03-09",
      "2027-03-10",
      "2027-03-11"
    ],
    "displayDate": "8–11 March",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "pathway",
    "categoryLabel": "MSc only",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "L43",
      "blockDateCell": "A43",
      "workbookWeekStart": "2027-03-08",
      "originalText": "■ Experimental Design & Analysis \n(Monday - Thursday)",
      "qualification": {
        "basis": "Symbol ■ matches the qualification legend",
        "legendCells": "J3:J4 / L3:L4"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Biological Recording",
    "title": "Discovering Geographical Information Systems using QGIS",
    "schedulePrecision": "dates",
    "weekStart": "2027-03-08",
    "startDate": "2027-03-12",
    "endDate": "2027-03-12",
    "deliveryDates": [
      "2027-03-12"
    ],
    "displayDate": "12 March",
    "details": "Webinar · 17:30–18:30.",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "online",
    "deliveryType": "Online",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M43",
      "blockDateCell": "A43",
      "workbookWeekStart": "2027-03-08",
      "originalText": "Discovering Geographical Information Systems using  QGIS \nONLINE WEBINAR - Friday 12th March - 5.30PM - 6.30PM ONLY",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    },
    "eventLabel": "Webinar · 17:30–18:30"
  },
  {
    "course": "Biological Recording",
    "title": "Discovering Geographical Information Systems using QGIS",
    "schedulePrecision": "dates",
    "weekStart": "2027-03-22",
    "startDate": "2027-03-26",
    "endDate": "2027-03-26",
    "deliveryDates": [
      "2027-03-26"
    ],
    "displayDate": "26 March",
    "details": "Online course closes. Course milestone; no teaching session or time is specified for this date.",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "online",
    "deliveryType": "Online",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M47",
      "blockDateCell": "A47",
      "workbookWeekStart": "2027-03-22",
      "originalText": "Discovering Geographical Information Systems using  QGIS \nONLINE CLOSED -  Friday 26th March",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    },
    "eventLabel": "Online course closes",
    "eventKind": "milestone"
  },
  {
    "course": "Biological Recording",
    "title": "Lichens: Ecology and Identification",
    "schedulePrecision": "dates",
    "weekStart": "2027-04-05",
    "startDate": "2027-04-09",
    "endDate": "2027-04-11",
    "deliveryDates": [
      "2027-04-09",
      "2027-04-10",
      "2027-04-11"
    ],
    "displayDate": "9–11 April",
    "details": "Preston Montford",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "field",
    "deliveryType": "In person",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M49",
      "blockDateCell": "A49",
      "workbookWeekStart": "2027-04-05",
      "originalText": "Lichens: Ecology and Identification\n9th to 11th April",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    }
  },
  {
    "course": "Biological Recording",
    "title": "Geographical Information Systems",
    "schedulePrecision": "dates",
    "weekStart": "2027-04-19",
    "startDate": "2027-04-19",
    "endDate": "2027-04-20",
    "deliveryDates": [
      "2027-04-19",
      "2027-04-20"
    ],
    "displayDate": "19–20 April",
    "details": "Monday and Tuesday on campus. Separate Teams support is scheduled for Thursday and Friday, 09:00–12:00.",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "L51",
      "blockDateCell": "A51",
      "workbookWeekStart": "2027-04-19",
      "originalText": "GIS - Geographical Information Systems\n(Monday & Tuesday on campus)\n(Thursday & Friday 9-12 TEAMS support)",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell"
    },
    "eventLabel": "On-campus teaching"
  },
  {
    "course": "Biological Recording",
    "title": "Geographical Information Systems",
    "schedulePrecision": "dates",
    "weekStart": "2027-04-19",
    "startDate": "2027-04-22",
    "endDate": "2027-04-23",
    "deliveryDates": [
      "2027-04-22",
      "2027-04-23"
    ],
    "displayDate": "22–23 April",
    "details": "Thursday and Friday, 09:00–12:00, Teams support. The on-campus teaching is on Monday and Tuesday.",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "online",
    "deliveryType": "Online",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "L51",
      "blockDateCell": "A51",
      "workbookWeekStart": "2027-04-19",
      "originalText": "GIS - Geographical Information Systems\n(Monday & Tuesday on campus)\n(Thursday & Friday 9-12 TEAMS support)",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell"
    },
    "eventLabel": "Teams support · 09:00–12:00"
  },
  {
    "course": "Biological Recording",
    "title": "Amphibians and Reptiles: Ecology, Conservation and Surveying",
    "schedulePrecision": "dates",
    "weekStart": "2027-04-19",
    "startDate": "2027-04-23",
    "endDate": "2027-04-25",
    "deliveryDates": [
      "2027-04-23",
      "2027-04-24",
      "2027-04-25"
    ],
    "displayDate": "23–25 April",
    "details": "Preston Montford",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "field",
    "deliveryType": "In person",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M51",
      "blockDateCell": "A51",
      "workbookWeekStart": "2027-04-19",
      "originalText": "Amphibians and Reptiles - Ecology, Conservation & Surveying\n 23rd to 25th April",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    }
  },
  {
    "course": "Biological Recording",
    "title": "Botanical Skills",
    "schedulePrecision": "dates",
    "weekStart": "2027-05-03",
    "startDate": "2027-05-07",
    "endDate": "2027-05-09",
    "deliveryDates": [
      "2027-05-07",
      "2027-05-08",
      "2027-05-09"
    ],
    "displayDate": "7–9 May",
    "details": "Preston Montford",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "field",
    "deliveryType": "In person",
    "category": "msc",
    "categoryLabel": "PgC + PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M53",
      "blockDateCell": "A53",
      "workbookWeekStart": "2027-05-03",
      "originalText": "● Botanical Skills\n7th to 9th May",
      "qualification": {
        "basis": "Symbol ● matches the qualification legend",
        "legendCells": "J1 / L1"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    }
  },
  {
    "course": "Biological Recording",
    "title": "Environmental Change and Ecological Monitoring",
    "schedulePrecision": "dates",
    "weekStart": "2027-05-10",
    "startDate": "2027-05-10",
    "endDate": "2027-05-14",
    "deliveryDates": [
      "2027-05-10",
      "2027-05-11",
      "2027-05-12",
      "2027-05-13",
      "2027-05-14"
    ],
    "displayDate": "10–14 May",
    "details": "",
    "deliveredBy": "Harper Adams University",
    "deliveryMode": "campus",
    "deliveryType": "On campus",
    "category": "advanced",
    "categoryLabel": "PgD + MSc",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "L54",
      "blockDateCell": "A54",
      "workbookWeekStart": "2027-05-10",
      "originalText": "♦ Environmental Change and Ecological Monitoring",
      "qualification": {
        "basis": "Symbol ♦ matches the qualification legend",
        "legendCells": "J2 / L2"
      },
      "dateBasis": "Course-manager confirmation, 10 December 2026: week blocks run Monday-Friday unless specific days are supplied.",
      "originalSchedulePrecision": "week",
      "providerBasis": "Course-manager confirmed default: Harper Adams University delivers non-FSC modules (10 December 2026).",
      "deliveryBasis": "Course-manager confirmed default: Harper Adams teaching is on campus unless explicitly stated otherwise (10 December 2026)."
    }
  },
  {
    "course": "Biological Recording",
    "title": "Ferns: Ecology and Identification",
    "schedulePrecision": "dates",
    "weekStart": "2027-05-17",
    "startDate": "2027-05-21",
    "endDate": "2027-05-23",
    "deliveryDates": [
      "2027-05-21",
      "2027-05-22",
      "2027-05-23"
    ],
    "displayDate": "21–23 May",
    "details": "Rhyd-y-creuau",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "field",
    "deliveryType": "In person",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M55",
      "blockDateCell": "A55",
      "workbookWeekStart": "2027-05-17",
      "originalText": "Ferns - Ecology & Identification \n21st to 23rd May\nat Rhyd-y-creuau",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    }
  },
  {
    "course": "Biological Recording",
    "title": "Pollinators: Ecology, Identification and Surveying",
    "schedulePrecision": "dates",
    "weekStart": "2027-05-24",
    "startDate": "2027-05-28",
    "endDate": "2027-05-30",
    "deliveryDates": [
      "2027-05-28",
      "2027-05-29",
      "2027-05-30"
    ],
    "displayDate": "28–30 May",
    "details": "Preston Montford",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "field",
    "deliveryType": "In person",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M56",
      "blockDateCell": "A56",
      "workbookWeekStart": "2027-05-24",
      "originalText": "Pollinators:Ecology, Identification and Surveying\n28th to 30th May",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    }
  },
  {
    "course": "Biological Recording",
    "title": "Bats: Ecology, Conservation and Surveying",
    "schedulePrecision": "dates",
    "weekStart": "2027-05-31",
    "startDate": "2027-06-04",
    "endDate": "2027-06-06",
    "deliveryDates": [
      "2027-06-04",
      "2027-06-05",
      "2027-06-06"
    ],
    "displayDate": "4–6 June",
    "details": "Preston Montford",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "field",
    "deliveryType": "In person",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M57",
      "blockDateCell": "A57",
      "workbookWeekStart": "2027-05-31",
      "originalText": "Bats  - Ecology, Conservation & Surveying\n4th to 6th June",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    }
  },
  {
    "course": "Biological Recording",
    "title": "Grasses, Sedges and Rushes: Ecology and Identification",
    "schedulePrecision": "dates",
    "weekStart": "2027-06-07",
    "startDate": "2027-06-11",
    "endDate": "2027-06-13",
    "deliveryDates": [
      "2027-06-11",
      "2027-06-12",
      "2027-06-13"
    ],
    "displayDate": "11–13 June",
    "details": "Preston Montford",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "field",
    "deliveryType": "In person",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M58",
      "blockDateCell": "A58",
      "workbookWeekStart": "2027-06-07",
      "originalText": "Grasses, Sedges and Rushes: Ecology and Identification\n11th to 13th June",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    }
  },
  {
    "course": "Biological Recording",
    "title": "Habitat Surveying",
    "schedulePrecision": "dates",
    "weekStart": "2027-06-21",
    "startDate": "2027-06-25",
    "endDate": "2027-06-27",
    "deliveryDates": [
      "2027-06-25",
      "2027-06-26",
      "2027-06-27"
    ],
    "displayDate": "25–27 June",
    "details": "Preston Montford",
    "deliveredBy": "Field Studies Council",
    "deliveryMode": "field",
    "deliveryType": "In person",
    "category": "module",
    "categoryLabel": "Optional module",
    "credits": null,
    "session": "",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cell": "M60",
      "blockDateCell": "A60",
      "workbookWeekStart": "2027-06-21",
      "originalText": "Habitat Surveying\n25th to 27th June",
      "qualification": {
        "basis": "Grey fill #808080 matches Option legend; award-specific choice rules not supplied",
        "legendCells": "L5"
      },
      "dateBasis": "Explicit days or dates in source cell",
      "deliveryHeaderCell": "M7"
    }
  }
];
const ACADEMIC_PERIODS = [
  {
    "courses": [
      "Entomology",
      "Integrated Pest Management"
    ],
    "weekStart": "2026-12-14",
    "label": "Independent study",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cells": [
        "J29",
        "K29"
      ],
      "blockDateCell": "A29"
    }
  },
  {
    "courses": [
      "Entomology",
      "Integrated Pest Management"
    ],
    "weekStart": "2026-12-21",
    "label": "Holiday",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cells": [
        "J30",
        "K30"
      ],
      "blockDateCell": "A30"
    }
  },
  {
    "courses": [
      "Entomology",
      "Integrated Pest Management"
    ],
    "weekStart": "2026-12-28",
    "label": "Independent study",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cells": [
        "J31",
        "K31"
      ],
      "blockDateCell": "A31"
    }
  },
  {
    "courses": [
      "Entomology",
      "Integrated Pest Management",
      "Biological Recording"
    ],
    "weekStart": "2027-03-22",
    "label": "Independent study",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cells": [
        "J47",
        "K47",
        "L47"
      ],
      "blockDateCell": "A47"
    }
  },
  {
    "courses": [
      "Entomology",
      "Integrated Pest Management",
      "Biological Recording"
    ],
    "weekStart": "2027-03-29",
    "label": "Independent study",
    "source": {
      "workbook": "HH x2 all courses 2026-27.xlsx",
      "sheet": "2026-27",
      "cells": [
        "J48",
        "K48",
        "L48",
        "M48"
      ],
      "blockDateCell": "A48"
    }
  }
];
