'use strict';

// Keep local previews out of the lab's GA4 property.
if (location.hostname === 'curvedtouch.hcitech.org') {
  const measurementId = 'G-L11CDKTS4E';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { page_title: document.title });
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.appendChild(tag);
}

const reader = document.querySelector('.reader');
const bar = reader.querySelector('.pdfbar');
const sheet = reader.querySelector('.sheet');
const paperCanvas = sheet.querySelector('canvas');
const current = reader.querySelector('#page');
const prev = reader.querySelector('#prev');
const next = reader.querySelector('#next');
const zoom = reader.querySelector('#zoom');
const statusLine = reader.querySelector('#pdf-status');
let pdf, pageNumber = 1, loading = false;

async function renderPage(requested) {
  if (loading) return;
  loading = true;
  prev.disabled = next.disabled = current.disabled = true;
  statusLine.textContent = 'Loading page ' + requested + '…';
  try {
    if (!pdf) {
      const lib = await import('./pdf.min.mjs');
      lib.GlobalWorkerOptions.workerSrc = new URL('static/js/pdf.worker.min.mjs', document.baseURI).href;
      pdf = await lib.getDocument({ url: document.querySelector('.reader p a').href, useWasm: false }).promise;
      current.max = pdf.numPages;
      reader.querySelector('#count').textContent = 'of ' + pdf.numPages;
    }
    const n = Math.max(1, Math.min(pdf.numPages, Math.round(requested) || 1));
    const page = await pdf.getPage(n);
    const width = Math.min(2340, Math.max(1500, reader.clientWidth * 2.4));
    const viewport = page.getViewport({scale: width / page.getViewport({scale: 1}).width});
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    await page.render({canvas, canvasContext: canvas.getContext('2d'), viewport}).promise;
    paperCanvas.width = canvas.width;
    paperCanvas.height = canvas.height;
    paperCanvas.getContext('2d').drawImage(canvas, 0, 0);
    paperCanvas.setAttribute('aria-label', 'CurvedTouch paper, page ' + n + ' of ' + pdf.numPages);
    pageNumber = n;
    sheet.hidden = bar.hidden = false;
    sheet.scrollTo(0, 0);
    statusLine.textContent = '';
    page.cleanup();
  } catch (error) {
    console.error('Paper preview unavailable', error);
    statusLine.textContent = 'Use the PDF link above to read the full paper.';
  } finally {
    current.value = pageNumber;
    prev.disabled = pageNumber <= 1;
    next.disabled = !pdf || pageNumber >= pdf.numPages;
    loading = current.disabled = false;
  }
}
reader.addEventListener('toggle', () => {
  if (reader.open && sheet.hidden) renderPage(1);
});
prev.addEventListener('click', () => renderPage(pageNumber - 1));
next.addEventListener('click', () => renderPage(pageNumber + 1));
current.addEventListener('change', () => renderPage(current.valueAsNumber || pageNumber));
current.addEventListener('keydown', e => { if (e.key === 'Enter') current.blur(); });
zoom.addEventListener('click', () => {
  const large = sheet.classList.toggle('enlarged');
  zoom.setAttribute('aria-pressed', String(large));
  zoom.setAttribute('aria-label', large ? 'Fit page width' : 'Enlarge page');
  zoom.textContent = large ? '1×' : '2×';
});

const copy = document.querySelector('#copy-bib');
let copied;
copy.addEventListener('click', async () => {
  const bib = document.querySelector('#bib');
  const message = copy.querySelector('span');
  clearTimeout(copied);
  try {
    await navigator.clipboard.writeText(bib.textContent);
    message.textContent = 'Copied';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(bib);
    selection.removeAllRanges();
    selection.addRange(range);
    message.textContent = 'Selected · Press ' + (/Mac/.test(navigator.platform) ? '⌘C' : 'Ctrl+C');
  }
  copied = setTimeout(() => { message.textContent = 'Copy BibTeX'; }, 3000);
});

const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
function updateNav() {
  let current = sections.findLastIndex(s => s.getBoundingClientRect().top <= 135);
  if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) current = links.length - 1;
  links.forEach((link, i) => {
    if (current === i) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNav, {passive: true});
window.addEventListener('resize', updateNav);
updateNav();
