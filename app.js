for (const link of document.querySelectorAll('[data-contact]')) {
  const value = portfolioContacts[link.dataset.contact];
  if (!value) continue;

  const url = URL.canParse(value) && new URL(value);
  if (!url || url.protocol !== 'https:') continue;

  link.href = url.href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.removeAttribute('aria-disabled');
}

const ticker = document.querySelector('[data-ticker]');
const toggle = ticker.querySelector('.ticker-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
ticker.dataset.animated = '';

function syncTicker() {
  toggle.hidden = reducedMotion.matches;
}

toggle.addEventListener('click', () => {
  const paused = ticker.classList.toggle('is-paused');
  toggle.setAttribute('aria-label', paused ? 'Resume scrolling text' : 'Pause scrolling text');
});
reducedMotion.addEventListener('change', syncTicker);
syncTicker();

const gallery = document.querySelector('.gallery');
const preview = document.getElementById('project-preview');
const previewImage = preview.querySelector('.preview-image');

gallery.addEventListener('click', event => {
  const project = event.target.closest('.project');
  if (!project) return;

  const image = project.querySelector('img');
  document.getElementById('preview-title').textContent = project.querySelector('.project-title').textContent;
  previewImage.src = image.src;
  previewImage.alt = image.alt;
  previewImage.hidden = false;
  preview.showModal();
});

preview.querySelector('.close').addEventListener('click', () => preview.close());
preview.addEventListener('click', event => {
  if (event.target === preview) preview.close();
});
