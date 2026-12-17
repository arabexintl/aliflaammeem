/*
  Students area data. Edit here only.

  Course → batches → subjects → classes.
  Each class:
    id      unique, used in file names (e.g. "qn-hadees-01")
    no      order number (only for sorting; the list shows 1, 2, 3… by position)
    aliases old ids that should still open this class (kept so shared links keep working)
    label   optional text shown instead of "ക്ലാസ് <no>" (e.g. "ഹദീസ് 2")
    title   class topic
    date    "YYYY-MM-DD" (optional)
    youtube video link; shown as a player inside the page (falls back to the subject's playlist)
    notes   true when students/notes/<id>.html exists
    pdf     true when students/pdf/<id>.pdf exists (otherwise the browser's print-to-PDF is used)
    quiz    true when students/quiz/<id>.json exists
*/
window.STUDENT_DATA = {
  courses: [
    {
      id: "al-qalam",
      name: "അൽഖലം ഇസ്‌ലാമിക് കോഴ്സ്",
      logo: "../assets/al-qalam-logo.png",
      batches: [
        {
          id: "night",
          name: "രാത്രി ബാച്ച്",
          subjects: [
            {
              id: "qn-hadees", name: "ഹദീസ്", ar: "الحديث", ustad: "സലാഹുദ്ദീൻ അൽ ഹികമി",
              playlist: "https://www.youtube.com/playlist?list=PLVIlzz8YdPoA",
              classes: [
                {
                  id: "qn-hadees-intro", no: 0, label: "ആമുഖം",
                  title: "ഇമാം നവവി (റഹി)യും റിയാളുസ്സ്വാലിഹീനും",
                  youtube: "https://youtu.be/USog4zh9NS4",
                  notes: true, pdf: true, quiz: true
                },
                {
                  id: "qn-hadees-ayat", no: 1, label: "ആയത്തുകൾ",
                  title: "അറിവിന്റെ മഹത്വം: നാല് ആയത്തുകൾ",
                  youtube: "https://youtu.be/77hfVpvUeEc",
                  notes: true, pdf: true, quiz: true
                },
                {
                  id: "qn-hadees-1376", no: 2, label: "ഹദീസ് 1",
                  title: "അറിവ്: നന്മയുടെ അടയാളം",
                  youtube: "https://youtu.be/-mil3_HuTFY",
                  notes: true, pdf: true, quiz: true
                },
                {
                  id: "qn-hadees-1377", no: 3, label: "ഹദീസ് 2", aliases: ["qn-hadees-01"],
                  title: "അസൂയ അനുവദനീയമായ രണ്ട് കാര്യങ്ങൾ",
                  youtube: "https://youtu.be/p1ZjE0z7eG4",
                  notes: true, pdf: true, quiz: true
                }
              ]
            },
            {
              id: "qn-aqeedah", name: "അഖീദ", ar: "العقيدة", ustad: "സലാഹുദ്ദീൻ അൽ ഹികമി",
              playlist: "https://www.youtube.com/playlist?list=PLYjC1sqUbCdI",
              classes: []
            }
          ]
        },
        {
          id: "morning",
          name: "രാവിലെ ബാച്ച്",
          subjects: [
            {
              id: "qm-fiqh", name: "ഫിഖ്ഹ്", ar: "الفقه", ustad: "അർഷദ് അൽ ഹികമി",
              playlist: "https://www.youtube.com/playlist?list=PLQvQ1OQSEWLk",
              classes: []
            },
            {
              id: "qm-aqeedah", name: "അഖീദ", ar: "العقيدة", ustad: "ആസിഫ് അൽ ഹികമി",
              playlist: "https://www.youtube.com/playlist?list=PLKclZucxhAZU",
              classes: []
            },
            {
              id: "qm-thafseer", name: "തഫ്സീർ", ar: "التفسير", ustad: "ഷാഫി അൽ ഹികമി",
              playlist: "https://www.youtube.com/playlist?list=PLVbyqu7RcChs",
              classes: []
            }
          ]
        }
      ]
    }
  ]
};
