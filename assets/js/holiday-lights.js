// holiday-lights.html wiring: photo rows, full-screen viewer, booking form, share buttons.
(function initHolidayLooks() {
  const project = window.LEMGallery && window.LEMGallery.holidayLights;
  const list = document.getElementById('holiday-looks');
  if (!project || !list) return;

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const count = project.photos.length;

  // Each photo gets its own row: the whole photo (never cropped or stretched past its real
  // size) on one side, its name, description and a "Request This Look" button on the other.
  project.photos.forEach((photo, i) => {
    const flip = i % 2 === 1;
    const row = el('article', 'look-row grid lg:grid-cols-12 bg-white rounded-2xl overflow-hidden shadow-brand-md border border-slategray/10');

    const frame = el('button', 'look-frame on-dark group lg:col-span-7' + (flip ? ' lg:order-2' : ''));
    frame.type = 'button';
    frame.dataset.galleryProject = 'holiday';
    frame.dataset.galleryOpen = String(i);
    frame.setAttribute('aria-label', 'View full size: ' + (photo.look || photo.alt));
    const img = el('img');
    img.src = project.dir + photo.file;
    img.alt = photo.alt;
    if (photo.width) { img.width = photo.width; img.height = photo.height; }
    img.loading = i < 2 ? 'eager' : 'lazy';
    frame.appendChild(img);
    const zoom = el('span', 'look-zoom');
    zoom.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
    zoom.appendChild(document.createTextNode('View full size'));
    frame.appendChild(zoom);

    const body = el('div', 'lg:col-span-5 p-6 sm:p-10 flex flex-col justify-center' + (flip ? ' lg:order-1' : ''));
    const num = String(i + 1).padStart(2, '0') + ' / ' + String(count).padStart(2, '0');
    body.appendChild(el('span', 'text-accent font-semibold text-sm uppercase tracking-[0.18em]', 'Look ' + num));
    body.appendChild(el('h3', 'font-display text-3xl sm:text-4xl text-obsidian tracking-wide mt-2', photo.look || 'Holiday Lighting'));
    if (photo.blurb) body.appendChild(el('p', 'text-slategray text-lg leading-relaxed mt-3', photo.blurb));
    const ask = el('a', 'request-look mt-6 self-start inline-flex items-center gap-2 bg-patriot hover:bg-patriot-light active:bg-patriot-dark text-white font-semibold px-6 py-3.5 rounded-md shadow-brand-sm transition-colors');
    ask.href = '#book';
    ask.dataset.look = photo.look || ('Photo ' + (i + 1));
    ask.innerHTML = 'Request This Look <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg>';
    body.appendChild(ask);

    row.append(frame, body);
    list.appendChild(row);
  });

  window.LEMGallery.init({ holiday: project });
})();

(function initBookingForm() {
  const form = document.getElementById('form-holiday');
  if (!form) return;

  const radios = form.querySelectorAll('input[name="request_type"]');
  const dateLabel = form.querySelector('[data-date-label]');
  const dateInput = document.getElementById('hl-date');

  function syncDateLabel() {
    const checked = form.querySelector('input[name="request_type"]:checked');
    const isInstall = checked && checked.value === 'Install date';
    dateLabel.textContent = isInstall ? 'Preferred Install Date' : 'Preferred Consultation Date';
  }
  function selectType(value) {
    radios.forEach((r) => { r.checked = r.value === value; });
    syncDateLabel();
  }
  radios.forEach((r) => r.addEventListener('change', syncDateLabel));
  // "Request This Look" buttons: remember the look, show it above the form, send it with the lead.
  const lookInput = document.getElementById('hl-look');
  const lookNote = document.getElementById('hl-look-note');
  const lookName = document.getElementById('hl-look-name');
  function setLook(look) {
    lookInput.value = look;
    lookName.textContent = look;
    lookNote.classList.toggle('hidden', !look);
  }
  document.querySelectorAll('[data-look]').forEach((link) => {
    link.addEventListener('click', () => setLook(link.dataset.look));
  });
  document.getElementById('hl-look-clear').addEventListener('click', () => setLook(''));

  // form.reset() after a successful send puts the default choice back; keep the label in step.
  // (Hidden fields don't reset on their own, so clear the picked look here too.)
  form.addEventListener('reset', () => setTimeout(() => { syncDateLabel(); setLook(''); }, 0));

  // Buttons like "Book an Install Date" pre-pick the matching option.
  document.querySelectorAll('[data-request-type]').forEach((link) => {
    link.addEventListener('click', () => selectType(link.dataset.requestType));
  });
  // A shared link can do the same: holiday-lights.html?type=install#book
  const type = new URLSearchParams(window.location.search).get('type');
  if (type === 'install') selectType('Install date');
  if (type === 'consultation') selectType('Free consultation');

  // No dates in the past (local time, not UTC).
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  dateInput.min = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());

  // Records which link brought the visitor (e.g. a Facebook post), so it shows in the lead email.
  const pageLink = document.getElementById('hl-page-link');
  if (pageLink) pageLink.value = window.location.href;

  syncDateLabel();
  window.LEMForms.handleFormSubmit(form);
})();

(function initShare() {
  // Share the clean page address, without the visitor's own tracking bits or #section.
  const url = window.location.origin + window.location.pathname;
  const title = 'Christmas Light Installation in Houston | LEM Roofing Co.';
  const shareBtn = document.getElementById('share-page');
  const status = document.getElementById('share-status');
  const fb = document.getElementById('share-facebook');

  if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
  if (!shareBtn) return;

  shareBtn.addEventListener('click', async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: 'Holiday lights by LEM Roofing Co.', url });
      } catch (e) {
        // Closing the share sheet isn't an error worth showing.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = 'Link copied. Paste it anywhere to share.';
    } catch (e) {
      status.textContent = 'Copy this link to share: ' + url;
    }
    setTimeout(() => { status.textContent = ''; }, 6000);
  });
})();
