(function(){
'use strict';

var root = document.documentElement;
var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
var loader = document.querySelector('.aftr-loader');

if (loader && root.classList.contains('aftr-loading')){
  var images = Array.from(loader.querySelectorAll('img[data-src]'));
  var cards = Array.from(loader.querySelectorAll('.aftr-loader__card'));
  var counter = loader.querySelector('.aftr-loader__counter');
  var start = performance.now(), progress = 0, finishing = 0;
  images.forEach(function(img){ img.src = img.dataset.src; });

  function exitLoader(){
    loader.classList.add('is-exiting');
    root.classList.remove('aftr-loading');
    document.dispatchEvent(new Event('aftr:loader-exit'));
    setTimeout(function(){ loader.remove(); }, 780);
  }

  function tickLoader(now){
    if (!root.classList.contains('aftr-loading')) return;
    var elapsed = now - start;
    var hero = window.__aftr && window.__aftr.clip;
    var heroReady = hero && (hero.drawnIndex >= 0 || hero.reverted);
    var ready = heroReady && images.every(function(img){ return img.complete; });
    if (!finishing && ((elapsed >= 1450 && ready) || elapsed >= 2850)) finishing = now;

    var target = finishing ? 100 : Math.min(94, Math.round(elapsed / 1450 * 92));
    progress += (target - progress) * .22;
    if (target === 100 && progress > 99.35) progress = 100;
    counter.textContent = String(Math.floor(progress)).padStart(3,'0');
    loader.style.setProperty('--load-progress', progress / 100);
    cards.forEach(function(card,index){
      if (progress >= index * 15 + 4) card.classList.add('is-visible');
    });
    if (finishing && progress === 100 && now - finishing >= 180){
      exitLoader();
      return;
    }
    requestAnimationFrame(tickLoader);
  }
  requestAnimationFrame(tickLoader);
}

if (reduced || !('IntersectionObserver' in window)) return;

var observed = new Set();
var revealTargets = new Map();
var observer = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if (!entry.isIntersecting) return;
    var elements = revealTargets.get(entry.target) || [];
    elements.forEach(reveal);
    observer.unobserve(entry.target);
    revealTargets.delete(entry.target);
  });
}, { threshold: .12, rootMargin: '0px 0px 2% 0px' });

function reveal(el){
  el.classList.add('motion-revealed');
  observed.delete(el);
}

function register(el,kind,delay){
  if (!el || observed.has(el) || el.classList.contains('motion-revealed')) return;
  el.style.setProperty('--motion-delay', delay + 'ms');
  if (kind === 'heading') splitHeading(el);
  else el.classList.add(kind === 'image' ? 'motion-image' : 'motion-item');
  observed.add(el);
  // Observe the unclipped parent so the collapsed image mask still enters.
  var target = kind === 'image' ? el.parentElement : el;
  var elements = revealTargets.get(target) || [];
  elements.push(el);
  revealTargets.set(target,elements);
  observer.observe(target);
}

function splitHeading(el){
  el.setAttribute('aria-label',el.getAttribute('aria-label') || el.innerText.replace(/\s+/g,' ').trim());
  var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  var nodes = [], node, index = 0;
  while ((node = walker.nextNode())) nodes.push(node);
  nodes.forEach(function(textNode){
    var frag = document.createDocumentFragment();
    textNode.textContent.split(/(\s+)/).forEach(function(word){
      if (!word) return;
      if (/^\s+$/.test(word)){
        frag.appendChild(document.createTextNode(word));
        return;
      }
      var mask = document.createElement('span');
      mask.className = 'motion-word';
      mask.setAttribute('aria-hidden','true');
      Array.from(word).forEach(function(char){
        var letter = document.createElement('span');
        letter.className = 'motion-letter';
        letter.textContent = char;
        letter.style.setProperty('--letter-delay', Math.min(index++,20) * 22 + 'ms');
        mask.appendChild(letter);
      });
      frag.appendChild(mask);
    });
    textNode.replaceWith(frag);
  });
}

function registerAll(selector,kind,base){
  document.querySelectorAll(selector).forEach(function(el,index){
    register(el,kind,base + (index % (innerWidth < 768 ? 2 : 4)) * 65);
  });
}

// The runway, folded hero, and 3D chapter scene retain their scroll timelines.
registerAll('.rw__title, .her__title, .drop__title, .collection-heading h1, .collection-heading h2, #product-title, .product-related h2','heading',0);
registerAll('.rw__sub, .her__eyebrow, .her__lead, .her__btn, .drop__eyebrow, .drop__lead, .drop__form, .drop__note, .foot__tag, .foot__col, .collection-heading p, .product-kicker, .product-description, .product-footer__tagline, .product-footer__note','text',35);
registerAll('.her-card__frame, .collection-product__photo, .collection-look__frame, .product-related__track img, .product-photo:not([hidden]) img','image',0);
registerAll('.her-card__cat, .her-card__row, .collection-product__meta, .collection-look__name, .product-related__track a > span, .product-related__track a > small','text',90);

// A keyboard user must always see the focused card and its content.
document.addEventListener('focusin',function(event){
  var card = event.target.closest('.her-card, .collection-product, .collection-look, .product-related__track li');
  if (!card) return;
  card.querySelectorAll('.motion-item, .motion-image').forEach(reveal);
});
})();
