(function () {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const downloadBtn = document.getElementById('downloadResume');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', async () => {
      try {
        // Placeholder: open print dialog to save as PDF
        window.print();
      } catch (e) {
        console.error('Resume download failed', e);
      }
    });
  }

  // Optionally set external links if provided later via resume.json
  fetch('resume.json')
    .then(r => r.json())
    .then(data => {
      const gh = document.getElementById('githubLink');
      const li = document.getElementById('linkedInLink');
      if (data.github && gh) { gh.href = data.github; }
      if (data.linkedin && li) { li.href = data.linkedin; }
    })
    .catch(() => {});
})();
