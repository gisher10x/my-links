// MOCK DATA: this file holds made-up links for development only.
// In a real application, getLinks() will fetch the links from a server
// that reads them from a database. The rest of the code must read links
// only through getLinks().

export const mockLinks = [
  { title: "MDN Web Docs", url: "https://developer.mozilla.org/", category: "לימוד", description: "התיעוד המקיף ביותר ל-HTML, CSS ו-JavaScript." },
  { title: "JavaScript.info", url: "https://javascript.info/", category: "לימוד", description: "מדריך מודרני ללימוד JavaScript מהיסוד." },
  { title: "freeCodeCamp", url: "https://www.freecodecamp.org/", category: "לימוד", description: "קורסים חינמיים ותרגול תכנות." },
  { title: "Can I use", url: "https://caniuse.com/", category: "כלים", description: "בדיקת תמיכת דפדפנים בתכונות אינטרנט." },
  { title: "Excalidraw", url: "https://excalidraw.com/", category: "כלים", description: "לוח ציור שיתופי לשרטוט דיאגרמות מהירות." },
  { title: "Regex101", url: "https://regex101.com/", category: "כלים", description: "בדיקה והסבר של ביטויים רגולריים." },
  { title: "Stack Overflow", url: "https://stackoverflow.com/", category: "קהילה", description: "שאלות ותשובות של מפתחים מכל העולם." },
  { title: "Dev.to", url: "https://dev.to/", category: "קהילה", description: "קהילת מפתחים עם מאמרים ודיונים." },
  { title: "GitHub", url: "https://github.com/", category: "קהילה", description: "אירוח קוד, שיתוף פעולה ופרויקטי קוד פתוח." },
  { title: "האתר שלי", url: "https://gisher10x.github.io/my-site/", category: "אישי", description: "כתובת ארוכה לבדיקת גלישת טקסט במסך צר." },
  { title: "הפרופיל שלי בגיטהאב", url: "https://github.com/gisher10x", category: "אישי", description: "ספרים ומאמרים שאני רוצה לקרוא." },
  { title: "המאגר של הפרויקט", url: "https://github.com/gisher10x/my-links", category: "אישי", description: "פרויקטים שבניתי עד היום." },
];

export async function getLinks() {
  return mockLinks;
}
