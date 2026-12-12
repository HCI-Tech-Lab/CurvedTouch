'use strict';

// Keep local previews out of the lab's GA4 property.
if (location.hostname === 'curve.hcitech.org') {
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

const model = document.querySelector('#dome');
const ctx = model.getContext('2d');
const output = document.querySelector('#projected');
const halfSwipe = 30, base = 45, scale = 4.46;
const cx = 286, sinB = 0.43, cosB = Math.sqrt(1 - sinB * sinB);
const angle = -.31, sinA = Math.sin(angle), cosA = Math.cos(angle);
const capCache = new Map();

// Orthographic view. Intersect the viewing ray with the visible part of the
// sphere. Generate the grid on the surface so it follows each cap exactly.
function cap(radius, cy) {
  if (capCache.has(radius)) return capCache.get(radius);
  const img = ctx.createImageData(model.width, model.height);
  const offset = radius ? Math.sqrt(radius ** 2 - base ** 2) : 0;
  const step = radius ? Math.asin(base / radius) / (radius === 45 ? 11 : 9) : 5;
  const grid = v => Math.abs(v - Math.round(v));
  for (let sy = 0; sy < img.height; sy++) {
    const y = ((sy + .5) / 2 - cy) / scale - offset * cosB;
    for (let sx = 158; sx < 980; sx++) {
      const x = ((sx + .5) / 2 - cx) / scale;
      let depth = y / sinB, z = 0, light = .71 - y / 95 - x / 210;
      if (radius) {
        const delta = radius * radius - x * x - y * y;
        if (delta < 0) continue;
        const front = Math.sqrt(delta);
        z = -y * cosB + front * sinB;
        if (z < offset) continue;
        depth = y * sinB + front * cosB;
        light = (.80 * z - .43 * x - .18 * depth) / radius;
      } else if (x * x + depth * depth > base * base) continue;
      const u = x * .8660254 + depth * .5;
      const v = depth * .8660254 - x * .5;
      const lat = radius ? Math.asin(u / radius) : u;
      const lon = radius ? Math.asin(v / radius) : v;
      const mesh = Math.min(grid(lat / step), grid(lon / step));
      const stroke = Math.max(0, Math.min(1, (0.034 - mesh) * 60));
      const t = Math.max(0, Math.min(1, (light + .46) / 1.42));
      const specular = Math.pow(t, 8);
      const edge = radius ? Math.pow((x*x+y*y)/(radius*radius), 12) : 0;
      const white = .66 * stroke + .35 * edge;
      const i = (sy * img.width + sx) * 4;
      img.data[i] = (9 + 49 * t + 133 * specular) * (1-white) + 220 * white;
      img.data[i+1] = (38 + 121 * t + 73 * specular) * (1-white) + 245 * white;
      img.data[i+2] = (142 + 116 * Math.sqrt(t)) * (1-white) + 255 * white;
      img.data[i+3] = 246;
    }
  }
  const surface = document.createElement('canvas');
  surface.width = img.width;
  surface.height = img.height;
  surface.getContext('2d').putImageData(img, 0, 0);
  capCache.set(radius, surface);
  return surface;
}

function line(points, color, width, dash = []) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.stroke();
}
function dot([x,y], r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI);
  ctx.fillStyle = color;
  ctx.fill();
}
function draw(radius) {
  const offset = radius ? Math.sqrt(radius ** 2 - base ** 2) : 0;
  const cy = 178 + (radius - offset) * 1.36;
  const project = (x, z) => [cx + scale * x * cosA, cy + scale * (x * sinA * sinB - z * cosB)];
  // A 60 mm swipe centered on the cap's apex. Its horizontal projection
  // is the chord 2R sin(30/R), with the flat limit equal to 60 mm.
  const extent = radius ? radius * Math.sin(halfSwipe / radius) : halfSwipe;
  const planar = [project(-extent, 0), project(extent, 0)];
  const arc = Array.from({length: 101}, (_, i) => {
    const length = halfSwipe * (i / 50 - 1);
    return radius ? project(radius * Math.sin(length / radius), radius * Math.cos(length / radius) - offset) : project(length, 0);
  });
  output.textContent = (2 * extent).toFixed(1);
  model.setAttribute('aria-label', 'A 60 mm swipe on ' + (radius ? 'a cap of radius ' + radius + ' mm' : 'a flat disc') + ' projects to ' + output.textContent + ' mm.');
  if (!ctx) return;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, 580, 360);
  ctx.lineJoin = ctx.lineCap = 'round';

  ctx.save();
  ctx.shadowColor = '#2157b962';
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 21;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 5, scale * base, scale * base * sinB, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#123cab';
  ctx.fill();
  ctx.restore();
  ctx.drawImage(cap(radius, cy), 0, 0, 580, 360);
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.ellipse(cx, cy, scale * base, scale * base * sinB, 0, 0, Math.PI);
  ctx.strokeStyle = '#b9deff';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  if (radius) {
    for (const i of [0,1]) line([arc[100*i], planar[i]], '#ffffffbf', 1.6, [4,5]);
    line(planar, '#edf6ff', 6);
    line(planar, '#06246b', 3.4);
    for (const pt of planar) {
      dot(pt, 5.8, '#f3faff');
      dot(pt, 3.7, '#06246b');
    }
  }
  line(arc, '#ffffffff', 8);
  line(arc, '#ff6428', 4.6);
  dot(arc[0], 7, '#fff');
  dot(arc[0], 4.6, '#ff6428');
  const end = arc[100];
  dot(end, 22, '#ff813b30');
  dot(end, 15, '#ff813b66');
  dot(end, 10.5, '#fff');
  dot(end, 7.2, '#ff6428');

  // Connect each measurement to its path, with a light keyline over the mesh.
  const arcLabel = [[114,58], [144,58], arc[21]];
  const flatLabel = [[486,297], [454,297], planar[1]];
  for (const points of [arcLabel, flatLabel]) {
    line(points, '#ffffffce', 2.8);
    line(points, '#314c7b', 1.15);
  }
  dot(arc[21], 4, '#fff');
  dot(arc[21], 2.8, '#f95317');
  dot(planar[1], 4, '#fff');
  dot(planar[1], 2.6, radius ? '#082d76' : '#f95317');
}
const controls = document.querySelector('fieldset');
controls.addEventListener('change', e => draw(Number(e.target.value)));
draw(Number(controls.querySelector('input:checked').value));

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
