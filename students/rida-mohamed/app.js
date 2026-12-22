// =========================================================
// app.js - interactive features for resume.html and portfolio.html
// Pattern from Week 11: find -> listen -> change
// =========================================================

// ---------- find ----------
const themeButton = document.querySelector(".themeBtn");
const sectionHeadings = document.querySelectorAll(".sectionToggle");
const toTopButton = document.querySelector(".toTopBtn");
const yearSpan = document.querySelector("#year");


// ---------- 1. Dark mode toggle ----------
// listen for a click, then change: add/remove the "dark" class on <body>.
// The CSS swaps the color variables when body has the "dark" class.
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }
});


// ---------- 2. Collapsible sections ----------
// Clicking a section heading (or pressing Enter on it) hides/shows that card's content.
sectionHeadings.forEach(function (heading) {
    heading.addEventListener("click", function () {
        heading.parentElement.classList.toggle("collapsed");
    });

    heading.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            heading.parentElement.classList.toggle("collapsed");
        }
    });
});


// ---------- 3. Back-to-top button ----------
// Show the button only after the visitor scrolls 400px down the page.
window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        toTopButton.classList.add("show");
    } else {
        toTopButton.classList.remove("show");
    }
});


// ---------- 4. Current year in the footer ----------
// Uses the Date object so the copyright year never goes out of date.
yearSpan.textContent = new Date().getFullYear();
