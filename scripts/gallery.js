/* ================================================================
   CTEC 471 course site - scripts/gallery.js
   Draws one card per student from the list in scripts/students.js.

   The pattern is the one from Week 11: find, then change. There is no
   "listen" step, because the cards are drawn once, when the page loads.

   Every piece of student text is written with textContent, never as
   HTML, so nothing a student types can turn into tags on the page.
   ================================================================ */

// FIND the three places on the page this script writes into.
const gallery = document.querySelector(".gallery");
const countLine = document.querySelector(".count");
const exampleNotice = document.querySelector(".exampleNotice");

// "Ada Lovelace" becomes "AL": the first letter of the first and last word.
function makeInitials(name) {
  const words = name.trim().split(" ");
  const first = words[0].charAt(0);
  let last = "";
  if (words.length > 1) {
    last = words[words.length - 1].charAt(0);
  }
  return (first + last).toUpperCase();
}

// A link is accepted only if it is a web address that starts with https://
// or a path inside this site (no colon, and no slash in front).
function isSafeLink(url) {
  if (url.startsWith("https://")) {
    return true;
  }
  if (url.includes(":") || url.startsWith("/")) {
    return false;
  }
  return url.length > 0;
}

// Make one element, give it a class and some text, and hand it back.
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.classList.add(className);
  }
  if (text) {
    element.textContent = text;
  }
  return element;
}

let exampleCount = 0;

// CHANGE: build one card for each student in the list and put it in the gallery.
students.forEach(function (student) {
  const card = makeElement("article", "studentCard", "");

  if (student.example) {
    exampleCount++;
    card.appendChild(makeElement("span", "exampleLabel", "EXAMPLE"));
  }

  // the badge, the name and the project title
  card.appendChild(makeElement("div", "initials", makeInitials(student.name)));
  card.appendChild(makeElement("h2", "", student.name));
  card.appendChild(makeElement("p", "project", student.project));

  // the three parts of the description
  card.appendChild(makeElement("h3", "", "The project"));
  card.appendChild(makeElement("p", "", student.description));

  // "What I learned" is the student's own words. It is left out of the
  // card when the student did not write one (an empty string is false).
  if (student.learned) {
    card.appendChild(makeElement("h3", "", "What I learned"));
    card.appendChild(makeElement("p", "", student.learned));
  }

  card.appendChild(makeElement("h3", "", "Built with"));
  const usedList = makeElement("ul", "usedList", "");
  student.used.forEach(function (item) {
    usedList.appendChild(makeElement("li", "", item));
  });
  card.appendChild(usedList);

  // the button that opens the student's site, or a note when there is no link yet
  if (isSafeLink(student.url)) {
    const link = makeElement("a", "openLink", "Open the site");
    link.href = student.url;
    card.appendChild(link);
  }
  else {
    card.appendChild(makeElement("span", "noLink", "Link coming soon"));
  }

  gallery.appendChild(card);
});

// The line above the cards: how many projects are shown.
const realCount = students.length - exampleCount;
if (realCount === 1) {
  countLine.textContent = "1 project";
}
else if (realCount > 1) {
  countLine.textContent = `${realCount} projects`;
}

// While the list holds only examples, say so.
if (students.length > 0 && realCount === 0) {
  exampleNotice.hidden = false;
}
