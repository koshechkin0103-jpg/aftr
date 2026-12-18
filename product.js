(function(){
  'use strict';

  const gallery = document.querySelector('.product-gallery');
  const stage = gallery.querySelector('[data-gallery-stage]');
  const photos = [...gallery.querySelectorAll('[data-gallery-photo]')];
  const tabs = [...gallery.querySelectorAll('[data-gallery-tab]')];
  const counter = gallery.querySelector('[data-gallery-count]');
  const status = gallery.querySelector('[data-gallery-status]');
  let active = 0;
  let swipe;

  function showPhoto(index){
    active = (index + photos.length) % photos.length;
    photos.forEach((photo, i) => { photo.hidden = i !== active; });
    tabs.forEach((tab, i) => tab.setAttribute('aria-current', String(i === active)));
    counter.textContent = `${String(active + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;
    status.textContent = `Photo ${active + 1} of ${photos.length}: ${tabs[active].textContent.trim()}`;
  }

  gallery.querySelector('[data-gallery-prev]').addEventListener('click', () => showPhoto(active - 1));
  gallery.querySelector('[data-gallery-next]').addEventListener('click', () => showPhoto(active + 1));
  tabs.forEach((tab, i) => tab.addEventListener('click', () => showPhoto(i)));
  gallery.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showPhoto(active + (event.key === 'ArrowRight' ? 1 : -1));
  });
  stage.addEventListener('touchstart', event => { swipe = event.touches.length === 1 ? event.touches[0] : null; }, {passive:true});
  stage.addEventListener('touchcancel', () => { swipe = null; }, {passive:true});
  stage.addEventListener('touchend', event => {
    if (!swipe) return;
    const touch = [...event.changedTouches].find(item => item.identifier === swipe.identifier);
    if (touch){
      const x = touch.clientX - swipe.clientX;
      const y = touch.clientY - swipe.clientY;
      if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.35) showPhoto(active + (x < 0 ? 1 : -1));
    }
    swipe = null;
  }, {passive:true});

  const form = document.querySelector('[data-product-form]');
  const quantity = form.querySelector('[data-product-quantity]');
  const steps = [...form.querySelectorAll('[data-quantity-step]')];
  const guide = document.querySelector('[data-size-dialog]');
  let count = 1;

  form.querySelector('[data-size-guide]').addEventListener('click', () => guide.showModal());
  steps.forEach(step => step.addEventListener('click', () => {
    count = Math.min(20, Math.max(1, count + Number(step.dataset.quantityStep)));
    quantity.value = count;
    steps[0].disabled = count === 1;
    steps[1].disabled = count === 20;
  }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    window.AFTRBag.add([{
      key:'crew', name:'Heavy Knit Crew', price:180, size:form.elements.size.value, qty:count,
      img:'assets/shop-look/last-train/heavy-knit-crew.webp'
    }]);
    window.AFTRBag.open();
  });

  const track = document.querySelector('[data-related-track]');
  const previous = document.querySelector('[data-related-prev]');
  const next = document.querySelector('[data-related-next]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function updateControls(){
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }
  function scrollRelated(direction){
    const cards = track.children;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    track.scrollBy({left:step * direction, behavior:reduced.matches ? 'auto' : 'smooth'});
  }

  previous.addEventListener('click', () => scrollRelated(-1));
  next.addEventListener('click', () => scrollRelated(1));
  track.addEventListener('scroll', updateControls, {passive:true});
  window.addEventListener('resize', updateControls);
  updateControls();
})();
