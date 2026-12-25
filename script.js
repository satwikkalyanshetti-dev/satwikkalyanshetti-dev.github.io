
/* =========================================
   SATWIK KALYANS HETTI - PORTFOLIO SCRIPT
========================================= */


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {

  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");

    const isOpen = nav.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
      nav.classList.remove("active");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });

  });

}


/* DARK AND LIGHT THEME */

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeToggle.textContent = isLight ? "☾" : "☼";

    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark theme" : "Switch to light theme"
    );

  });

}


/* AUTOMATIC COPYRIGHT YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* GITHUB PROFILE LINKS */

const GITHUB_USERNAME = "satwikkalyanshetti-dev";

const githubUrl = `https://github.com/${GITHUB_USERNAME}`;

const githubHero = document.getElementById("githubHero");
const githubContact = document.getElementById("githubContact");

if (githubHero) {
  githubHero.href = githubUrl;
}

if (githubContact) {
  githubContact.href = githubUrl;
}


/* DOWNLOAD RESUME OR BIODATA AS PDF */

function downloadPagePDF() {
  window.print();
}


/* CLOSE MOBILE MENU WHEN CLICKING OUTSIDE */

document.addEventListener("click", (event) => {

  if (
    nav &&
    menuToggle &&
    !nav.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {

    nav.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");

  }

});
