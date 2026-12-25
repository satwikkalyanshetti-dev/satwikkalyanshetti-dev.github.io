const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('light') ? '☾' : '☼';
});

document.getElementById('year').textContent = new Date().getFullYear();

// PERSONALISE THESE LINKS before publishing:
const GITHUB_USERNAME = 'YOUR_GITHUB_USERNAME';
const AGRICOLLECT_REPO_URL = 'https://github.com/YOUR_GITHUB_USERNAME/AgriCollect';
const githubUrl = GITHUB_USERNAME === 'YOUR_GITHUB_USERNAME'
  ? 'https://github.com/' : `https://github.com/${GITHUB_USERNAME}`;
document.getElementById('githubHero').href = githubUrl;
document.getElementById('githubContact').href = githubUrl;
document.getElementById('agriLink').href = AGRICOLLECT_REPO_URL;


// Export the current Biodata or Resume page to PDF using the browser print dialog.
// In the dialog, choose "Save as PDF" as the destination.
function downloadPagePDF() {
  window.print();
}
