// Shared full-screen photo viewer (the <dialog id="project-gallery"> markup lives in each page).
// Usage: LEMGallery.init({ projectId: { title, location, dir, photos: [{ file, alt }] } })
// Any element with data-gallery-project="id" data-gallery-open="photoIndex" opens it.
window.LEMGallery = window.LEMGallery || {};
window.LEMGallery.init = function initProjectGallery(projects) {
  const dialog = document.getElementById('project-gallery');
  if (!dialog) return;

  const track = document.getElementById('project-gallery-track');
  const thumbs = document.getElementById('project-gallery-thumbs');
  const prevBtn = document.getElementById('project-gallery-prev');
  const nextBtn = document.getElementById('project-gallery-next');
  const current = document.getElementById('project-gallery-current');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let photos = [];
  let loadedProject = null;
  let index = 0;
  let scrollTarget = null; // set while a button-driven smooth scroll is on its way

  document.querySelectorAll('[data-gallery-count]').forEach((el) => {
    el.textContent = projects[el.dataset.galleryCount].photos.length;
  });
  document.querySelectorAll('[data-gallery-more]').forEach((el) => {
    el.textContent = projects[el.dataset.galleryMore].photos.length - 3;
  });

  function loadProject(id) {
    if (id === loadedProject) return;
    loadedProject = id;
    const project = projects[id];
    photos = project.photos;
    document.getElementById('project-gallery-title').textContent = project.title;
    document.getElementById('project-gallery-location').textContent = project.location;
    document.getElementById('project-gallery-total').textContent = photos.length;
    track.replaceChildren();
    thumbs.replaceChildren();

    photos.forEach((photo, i) => {
      const slide = document.createElement('div');
      slide.className = 'project-gallery-slide';
      const img = document.createElement('img');
      img.src = project.dir + photo.file;
      img.alt = photo.alt;
      img.loading = 'lazy';
      slide.appendChild(img);
      track.appendChild(slide);

      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.className = 'project-gallery-thumb on-dark';
      thumb.setAttribute('aria-label', 'Go to photo ' + (i + 1));
      const thumbImg = document.createElement('img');
      thumbImg.src = project.dir + 'thumbs/' + photo.file;
      thumbImg.alt = '';
      thumbImg.loading = 'lazy';
      thumb.appendChild(thumbImg);
      thumb.addEventListener('click', () => goTo(i));
      thumbs.appendChild(thumb);
    });
  }

  function render() {
    current.textContent = index + 1;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === photos.length - 1;
    [...thumbs.children].forEach((thumb, i) => {
      if (i === index) thumb.setAttribute('aria-current', 'true');
      else thumb.removeAttribute('aria-current');
    });
    const active = thumbs.children[index];
    thumbs.scrollTo({
      left: active.offsetLeft - (thumbs.clientWidth - active.offsetWidth) / 2,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }

  function goTo(i, instant) {
    index = Math.max(0, Math.min(photos.length - 1, i));
    scrollTarget = instant ? null : index;
    track.scrollTo({
      left: index * track.clientWidth,
      behavior: instant || reduceMotion ? 'auto' : 'smooth',
    });
    render();
  }

  // Keeps the counter and thumbnails in step when someone swipes or scrolls the photos.
  track.addEventListener('scroll', () => {
    const atPhoto = Math.round(track.scrollLeft / track.clientWidth);
    if (scrollTarget !== null) {
      if (atPhoto === scrollTarget) scrollTarget = null;
      return;
    }
    if (atPhoto !== index) {
      index = atPhoto;
      render();
    }
  }, { passive: true });
  ['pointerdown', 'touchstart', 'wheel'].forEach((type) => {
    track.addEventListener(type, () => { scrollTarget = null; }, { passive: true });
  });

  prevBtn.addEventListener('click', () => goTo(index - 1));
  nextBtn.addEventListener('click', () => goTo(index + 1));
  document.getElementById('project-gallery-close').addEventListener('click', () => dialog.close());

  document.querySelectorAll('[data-gallery-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      loadProject(btn.dataset.galleryProject);
      dialog.showModal();
      document.documentElement.classList.add('gallery-open');
      goTo(Number(btn.dataset.galleryOpen), true);
    });
  });

  dialog.addEventListener('close', () => document.documentElement.classList.remove('gallery-open'));
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(index + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
  // Clicking the dark space around a photo closes the viewer.
  track.addEventListener('click', (e) => {
    if (e.target.classList.contains('project-gallery-slide')) dialog.close();
  });
  window.addEventListener('resize', () => {
    if (dialog.open) goTo(index, true);
  });
};
