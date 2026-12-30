// Any image that hasn't been uploaded yet shows as a blank canvas.
document.querySelectorAll('.frame img').forEach((img) => {
  const blank = () => img.parentElement.classList.add('blank');
  if (img.complete && !img.naturalWidth) blank();
  img.addEventListener('error', blank);
});

// Home: pointing at (or tabbing to) a painting's title shows it in place of the portrait.
if (document.body.classList.contains('home') && matchMedia('(hover: hover)').matches) {
  const stage = document.querySelector('.stage');
  document.querySelectorAll('.works a').forEach((link) => {
    const img = new Image();
    img.className = 'preview';
    img.alt = '';
    img.src = 'images/' + link.hash.slice(1) + '.jpg';
    const show = () => { if (img.naturalWidth) stage.append(img); };
    const hide = () => img.remove();
    link.addEventListener('mouseenter', show);
    link.addEventListener('mouseleave', hide);
    link.addEventListener('focus', show);
    link.addEventListener('blur', hide);
  });
}

// Painting page: the index marks whichever painting is on screen.
if (document.body.classList.contains('painting')) {
  const works = [...document.querySelectorAll('.work')];
  const links = [...document.querySelectorAll('.works a')];
  const mark = () => {
    const middle = innerHeight / 2;
    const gap = (work) => {
      const box = work.getBoundingClientRect();
      return Math.max(box.top - middle, middle - box.bottom, 0);
    };
    const current = works.reduce((a, b) => (gap(b) < gap(a) ? b : a));
    links.forEach((link) => {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  addEventListener('load', mark);
  mark();
}
