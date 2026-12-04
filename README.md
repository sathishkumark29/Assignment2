# ARUNACHALA — Practical Programs Website (Connected + Live Output)

This is the final connected project: the **Arunachala-themed question website**
(from `web_theme.zip`) wired up to the **actual completed program solutions**
(from `ARUNACHALA_WEB_TECHNOLOGY_COMPLETE.zip`), so every question can show its
real output directly in the browser.

## What this package contains

- The original question website — **design, layout and wording are untouched.**
  Every question's title, explanation, expected-output list and checklist are
  exactly as supplied.
- A **"See Output"** button and a live embedded preview added to every question
  page, plus a small **Output** icon next to every question in the section
  listing pages (HTML / CSS / JavaScript index pages).
- The actual completed programs, kept in their own `solutions/` folder — the
  website never shows this raw code to the visitor; it only opens the
  **rendered result** of that code.

## Counts

| Section    | Question pages | Matched solutions | 
|------------|-----------------|--------------------|
| HTML       | 15              | 15                 |
| CSS        | 270             | 270                |
| JavaScript | 270             | 270 (of 272 supplied — the 2 extra solved programs beyond the site's question list are kept in `solutions/javascript/` but have no page to link from) |
| **Total**  | **555**         | **555**            |

## Folder structure

```
arunachala-practical-connected/
├── index.html                 ← Home page (unchanged design)
├── html/                      ← 15 HTML question pages
├── css/                       ← 270 CSS question pages
├── javascript/                ← 270 JavaScript question pages
├── assets/                    ← Theme's own images/audio/css/js (unchanged)
├── solutions/                 ← The ACTUAL completed programs (not shown as
│   ├── html/                    code on the site — only opened as output)
│   ├── css/
│   ├── javascript/
│   └── assets/                ← Media used by the HTML solutions (temple
│                                 photo, girivalam photo, audio, video)
└── README.md                  ← This file (single project-wide README)
```

## How "See Output" works

Every question page (e.g. `css/css-007-....html`) already had an
"Output / Demonstration Area" panel that was empty (a scaffold placeholder).
That panel now contains:

1. A live embedded preview (`<iframe>`) of the real solution, loaded from
   `solutions/<section>/Q0XX.html`.
2. A **"▶ See Output"** button that opens the same real output in a new
   browser tab.

The section index pages (`html/index.html`, `css/index.html`,
`javascript/index.html`) also got a small **▶ Output** icon next to each
question's existing "Open" link, so the output can be checked without going
into the question page first.

Numbering is matched automatically: `css-007-...html` (question site) links to
`solutions/css/Q007.html` (actual solution), and the same pattern is used for
`html-0XX` → `solutions/html/Q0XX.html` and `js-0XX` → `solutions/javascript/Q0XX.html`.

## Opening the site

Open `index.html` in Chrome or Edge and browse normally — Home → section →
question, or straight into a question from the section list. No server or
build step is needed; everything is plain HTML/CSS/JS and works from the
file system.

## Notes

- The design, colors, fonts, question wording, explanations and checklists
  from the original theme package are **not modified** — only the previously
  empty output area and a small output icon were added.
- The "Starter code for this output" panel that was already on each question
  page is left as-is (unchanged, for reference); the live preview above it is
  what actually shows the real, completed output.
- `solutions/` is a working part of the site (the iframes and buttons load
  from it) — keep it in place alongside the question folders.
