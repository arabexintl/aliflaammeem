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
