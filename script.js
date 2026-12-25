
// Mobile Navigation
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });
}

// Dark and Light Theme
const themeToggle = document.getElementById('themeToggle');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');

    themeToggle.textContent =
      document.body.classList.contains('light') ? '☾' : '☼';
  });
}

// Automatic Copyright Year
const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Satwik Kalyanshetti GitHub Profile
const GITHUB_USERNAME = 'satwikkalyanshetti-dev';

const githubUrl = `https://github.com/${GITHUB_USERNAME}`;

const githubHero = document.getElementById('githubHero');
const githubContact = document.getElementById('githubContact');

if (githubHero) {
  githubHero.href = githubUrl;
}

if (githubContact) {
  githubContact.href = githubUrl;
}

// Download Resume or Biodata as PDF
function downloadPagePDF() {
  window.print();
}
