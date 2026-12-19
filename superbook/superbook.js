document.getElementById('copyright').textContent = `© ${new Date().getFullYear()} Beckett Clarke`;

// The feed lists ZIP sizes, while the download links serve the disk image.
fetch('https://slop.beckettclarke.ca/superbook/updates/updates.json', { cache: 'no-store' })
  .then(response => response.ok ? response.json() : null)
  .then(feed => {
    const latest = Array.isArray(feed) ? feed[0] : feed;
    if (latest?.version) {
      document.getElementById('version').textContent = 'Version ' + latest.version + ' · ';
    }
  })
  .catch(() => {}); // The requirements are still useful if the feed is offline.

document.querySelectorAll('[data-download]').forEach(link => {
  link.addEventListener('click', () => window.posthog?.capture('superbook_download', { platform: link.dataset.download }));
});

const picker = document.querySelector('.picker');
const buttons = picker.querySelectorAll('button');
buttons.forEach(button => {
  button.addEventListener('click', () => {
    for (const option of buttons) {
      const active = option === button;
      option.setAttribute('aria-pressed', String(active));
      document.getElementById(option.getAttribute('aria-controls')).hidden = !active;
    }
  });
});
picker.hidden = false;

const header = document.querySelector('.nav');
const toggle = header.querySelector('.nav__toggle');
const closeMenu = () => toggle.setAttribute('aria-expanded', 'false');
toggle.hidden = false;
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) closeMenu();
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) closeMenu();
});
header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});
