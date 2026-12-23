(function(){
'use strict';

var root = document.documentElement;
var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
var loader = document.querySelector('.aftr-loader');

if (loader && root.classList.contains('aftr-loading')){
  var images = Array.from(loader.querySelectorAll('img[data-src]'));
  var cards = Array.from(loader.querySelectorAll('.aftr-loader__card'));
  var counter = loader.querySelector('.aftr-loader__counter');
  var FIRST_CARD = 600, CARD_STEP = 190, HOLD = 520;
  var MIN_TIME = FIRST_CARD + CARD_STEP * (cards.length - 1) + HOLD, MAX_TIME = 2700;
  var brandAt = 0, progress = 0, finishing = 0, placed = 0, lastPlaced = 0;
  images.forEach(function(img){ img.src = img.dataset.src; });
  cards.forEach(function(card, index){ card.style.setProperty('--out-order', cards.length - 1 - index); });

  // The logo opens only in its own typefaces, never in a fallback.
  function openBrand(){
    if (brandAt) return;
    brandAt = performance.now();
    loader.classList.add('is-branded');
  }
  if (document.fonts && document.fonts.load){
    Promise.all([document.fonts.load('100px Anton', 'ATR'), document.fonts.load('100px "Pinyon Script"', 'f')])
      .then(openBrand, openBrand);
  } else openBrand();
  setTimeout(openBrand, 2200);

  // Scrolling waits for the logo to land; hiding overflow here would shift the hero.
  function holdScroll(event){
    if (event.type !== 'keydown' || /^(Arrow|Page|Home|End| )/.test(event.key)) event.preventDefault();
  }
  var scrollEvents = ['wheel', 'touchmove', 'keydown'];

  function exitLoader(){
    loader.classList.add('is-leaving');           // photos lift off the logo
    setTimeout(function(){
      if (scrollY > 4) loader.classList.add('is-scrolled');   // reload mid-page: no hero to land in
      root.classList.add('aftr-landing');
      root.classList.remove('aftr-loading');
      scrollEvents.forEach(function(type){ addEventListener(type, holdScroll, { passive:false }); });
      loader.style.display = 'block';
      loader.style.setProperty('--land-x', (root.clientWidth - loader.offsetWidth) / 2 + 'px');
      loader.classList.add('is-exiting');         // logo travels, film opens
      document.dispatchEvent(new Event('aftr:loader-exit'));
      setTimeout(function(){                      // swap for the identical hero logo
        root.classList.add('aftr-landed');
        root.classList.remove('aftr-landing');
        scrollEvents.forEach(function(type){ removeEventListener(type, holdScroll, { passive:false }); });
        loader.remove();
      }, 1200);
    }, 380);
  }

  function tickLoader(now){
    if (!root.classList.contains('aftr-loading')) return;
    var sinceBrand = brandAt ? now - brandAt : 0;
    var hero = window.__aftr && window.__aftr.clip;
    var heroReady = hero && (hero.drawnIndex >= 0 || hero.reverted);

    // One photo at a time, and only once it can be drawn whole.
    if (placed < cards.length && sinceBrand >= FIRST_CARD + placed * CARD_STEP &&
        now - lastPlaced >= CARD_STEP * .8 && images[placed].complete){
      cards[placed++].classList.add('is-visible');
      lastPlaced = now;
    }
    var ready = heroReady && placed === cards.length && now - lastPlaced >= HOLD;
    if (!finishing && (ready || sinceBrand >= MAX_TIME)) finishing = now;

    var target = finishing ? 100 : Math.min(94, Math.round(sinceBrand / MIN_TIME * 94));
    progress += (target - progress) * .22;
    if (target === 100 && progress > 99.35) progress = 100;
    counter.textContent = String(Math.floor(progress)).padStart(3,'0');
    loader.style.setProperty('--load-progress', progress / 100);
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
