# Alif Laam Meem · Academy for Islamic Studies

Landing page / portal for the academy: https://arabexinternational.com/aliflaammeem/

Each class series gets its own study page (notes, PDF, quiz, games), like
[islamic-quiz](https://github.com/arabexintl/islamic-quiz) for the Abu Bakr (RA) series,
and is listed here as a section (വിഭാഗം).

## Adding or updating a section
Open `index.html`, find `const COURSES = [` near the bottom, and add an entry:

```js
{
  status: "live",                // "live" = has a page, "soon" = coming
  badge: "കുട്ടികൾക്ക്",          // optional extra label
  title: "കോഴ്സിന്റെ പേര്",
  ar: "عنوان عربي",              // optional
  teacher: "ഉസ്താദിന്റെ പേര്",     // optional
  text: "ഒരു വരി വിവരണം",
  tags: ["Quiz", "കോഴ്സ് നോട്ട്", "PDF"],
  url: "https://arabexinternational.com/<repo>/",
  live: { weekday: 4, time: "20:00", where: "Zoom" }   // optional weekly class (India time, 0 = Sunday)
}
```

The WhatsApp group link is `SITE.whatsapp` just above it.

## Workflow for a new class
1. The class transcript is sent in.
2. Notes, PDF and quiz are prepared only from that transcript, in that series' own repo.
3. The series appears here as a live section.

## Files
- `index.html`: the whole page (no build step)
- `assets/`: logo mark, icons, share image (`og-v2.png`; rename to a new version when it changes so WhatsApp refreshes)
- `manifest.json`, `sw.js`: install on phone / offline

## Students area (`students/`)
Live at `/aliflaammeem/students/`. Course → batch → subject (with ustad) → classes.
Each class has the YouTube link, full notes, PDF and a quiz.

- `students/data.js` – the only list to edit: courses, batches, subjects (ustad, playlist) and classes.
- `students/notes/<class-id>.html` – the class notes (HTML fragment). Boxes: `.ayah`, `.hadith`, `.arabic` (Arabic text), `.ref` (source), `.tr` (translation), `.key` (important point), `.summary` (closing summary).
- `students/pdf/<class-id>.pdf` – optional ready-made PDF; without it the PDF button uses the browser's print/save-as-PDF.
- `students/quiz/<class-id>.json` – `[{ "q": "...", "options": ["...", "..."], "answer": 0, "explain": "..." }]` (answer = index of the correct option).

Notes are written from the class transcript without dropping content; quiz questions come only from the notes.
