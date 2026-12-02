// Christmas light photos, shared by the homepage section and holiday-lights.html.
// To add a photo: put the full-size image in assets/gallery/christmas-lights/ and a
// smaller copy (about 640px wide) with the same name in its thumbs/ folder, then add a line below.
// `look` and `blurb` are the caption shown beside the photo on holiday-lights.html.
// Both pages, their photo counts and the full-screen viewer update from this list.
window.LEMGallery = window.LEMGallery || {};
window.LEMGallery.holidayLights = {
  title: 'Christmas Light Installation',
  location: 'Greater Houston, TX',
  dir: 'assets/gallery/christmas-lights/',
  photos: [
    {
      file: '01-stone-colonial-roofline.jpg', width: 1170, height: 658,
      look: 'The Full Roofline',
      blurb: 'Every edge, peak, and dormer traced in warm white, with glowing walkways that lead guests right to the front door. Classic, crisp, and impossible to miss from down the street.',
      alt: 'Two-story stone home at night with warm white lights along every roofline, dormer, and walkway',
    },
    {
      file: '02-cape-cod-wreaths.jpg', width: 2000, height: 1500,
      look: 'Dormers, Wreaths & Wrapped Trees',
      blurb: 'Lighted wreaths crowning each dormer, a garland-framed front door, and a big oak wrapped from trunk to branches. Storybook charm the whole neighborhood will slow down for.',
      alt: 'Cape Cod style home with lit roofline, lighted wreaths on three dormers, wrapped trees, and a lit front walk',
    },
    {
      file: '03-brick-home-windows.jpg', width: 1400, height: 1050,
      look: 'Windows, Arches & Garland',
      blurb: 'Bulbs outlining the roof peak, arched windows, and garage, finished with a lit garland arch over the entry. Elegant lines that make your home\'s best features shine.',
      alt: 'Brick home with warm white bulbs outlining the roof peak, arched windows, and garage, plus a lit garland arch',
    },
    {
      file: '04-stone-entry.jpg', width: 768, height: 1024,
      look: 'Stone Entry & Garden Glow',
      blurb: 'A clean roofline above a stone facade, a wreath over the arched entry, and lights edging the flower beds. Warm, welcoming, and beautifully balanced.',
      alt: 'Stone and brick home with lights along the roofline, a lit wreath above the entry, and lights edging the flower bed',
    },
    {
      file: '05-brick-home-dusk.jpg', width: 540, height: 360,
      look: 'Gables Aglow at Dusk',
      blurb: 'Every gable traced in golden light, a glowing wreath up top, and garland running the length of the drive. Pure holiday magic from the moment you pull in.',
      alt: 'Brick home at dusk with lights tracing each gable, a lit wreath, and garland lining the driveway',
    },
  ],
};
