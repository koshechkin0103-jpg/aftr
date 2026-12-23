/* AFTR — blocks 01 + 02 scroll engine.
   One rAF loop reads scroll progress and writes CSS custom properties
   (plus video time). Every animation is a pure function of scroll, so
   scrolling back replays everything in reverse.

   Scroll map (p = 0…1 over the runway):
     0.00 → 0.14  logo + tagline exit (exit-3d: grow, sink, blur)
     0.00 → 0.06  bottom labels fade
     0.00 → 0.55  video scrubs frame-locked to scroll
     0.30 → 0.55  video folds into the window of block 02, shade fades
     0.50 → 0.60  heading rises in
     0.55 → 0.70  margin notes rise in (staggered)
     0.60 → 0.84  statement types in word by word
     0.55 → 1.00  video holds its last frame inside the window
*/
(function(){
'use strict';

var TITLE_OUT = [0.00, 0.14];
var LABEL_OUT = [0.00, 0.06];
var SCRUB_END = 0.55;
var FOLD      = [0.30, 0.55];
var SHOW_M    = 0.46;            // manifesto layer composites from here
var HEAD_IN   = [0.50, 0.60];
var DROP_IN   = [0.53, 0.63];
var NOTES_IN  = [0.55, 0.65];
var NOTE_STEP = 0.05;
var WORDS     = [0.60, 0.84];
var WORD_DUR  = 0.07;

var LERP_TAU = 8, SNAP = 0.002;

var root     = document.documentElement;
var runway   = document.getElementById('runway');
var stage    = document.getElementById('stage');
var V        = document.getElementById('v');
var C        = document.getElementById('c');
var title    = document.getElementById('heroTitle');
var labels   = [document.getElementById('heroDrop'), document.getElementById('heroScroll')];
var man      = document.getElementById('manifesto');
var slot     = document.getElementById('slot');
var head     = document.getElementById('mHead');
var drop     = document.getElementById('mDrop');
var notes    = [].slice.call(document.querySelectorAll('[data-note]'));
var stmt     = document.getElementById('mStatement');
var reduced  = matchMedia('(prefers-reduced-motion: reduce)').matches;

function clamp01(x){ return x < 0 ? 0 : x > 1 ? 1 : x; }
function seg(p, r){ return clamp01((p - r[0]) / (r[1] - r[0])); }
function expoOut(t){ return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); }
function inOut(t){ return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function r3(x){ return Math.round(x * 1000) / 1000; }

/* ── live local clock ─────────────────────────────────────────── */
(function(){
  var el = document.getElementById('clock');
  var fmt = new Intl.DateTimeFormat('en-US', { hour:'2-digit', minute:'2-digit', hour12:true });
  function paint(){ el.textContent = '[ ' + fmt.format(new Date()) + ' ]'; el.setAttribute('datetime', new Date().toISOString()); }
  paint();
  setTimeout(function(){ paint(); setInterval(paint, 60000); }, 60000 - Date.now() % 60000);
})();

/* ── entrance ─────────────────────────────────────────────────── */
var shown = false;
function showPage(){
  if (shown || root.classList.contains('aftr-loading')) return; shown = true;
  requestAnimationFrame(function(){
    root.classList.add('is-ready');
    setTimeout(function(){ root.classList.add('is-settled'); }, 1800);
  });
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(showPage);
setTimeout(showPage, 2500);
document.addEventListener('aftr:loader-exit', showPage);

/* ── statement: split into words, keep the hand-set <br>s ─────── */
var words = [];
(function split(el){
  var nodes = [].slice.call(el.childNodes);
  el.textContent = '';
  nodes.forEach(function(n){
    if (n.nodeType === 3){
      n.textContent.split(/(\s+)/).forEach(function(part){
        if (!part) return;
        if (/^\s+$/.test(part)){ el.appendChild(document.createTextNode(' ')); return; }
        var s = document.createElement('span'); s.className = 'word'; s.textContent = part;
        el.appendChild(s); words.push(s);
      });
    } else {
      el.appendChild(n);
      if (n.nodeType === 1 && n.childNodes.length) split(n);   // e.g. the script line
    }
  });
})(stmt);

/* Scroll-scrub frames are encoded offline and fetched in small packs.
   Only nearby frames are decoded to bitmaps. The native video is a fallback. */
var mobile = innerWidth < 768;
var phoneShape = matchMedia('(max-width: 767px) and (max-aspect-ratio: 3/4)');
var PHONE_RATIO = 1236 / 1620;
var maxCatchupRate = 96;
var variant, cacheLimit, manifestUrl, avif;
var bankId = 0;                  // a new frame set makes late answers for the old one void

/* phone   1236×1620 centre crop: same pixel count as 1080p, all of it on screen
   desktop 1920×1080
   wide    2560×1440, only where the screen can show it and the machine is strong */
function pickVariant(){
  if (phoneShape.matches) return 'phone';
  var shown = Math.max(innerWidth, innerHeight * 16 / 9) * (devicePixelRatio || 1);
  var strong = (navigator.hardwareConcurrency || 4) >= 8 && (navigator.deviceMemory || 8) >= 8;
  return !mobile && avif && strong && shown > 2100 ? 'wide' : 'desktop';
}
var clip = {
  dur:0, current:0, target:0, bank:[], lru:new Map(), drawnIndex:-1,
  ready:false, reverted:false, manifest:null, packs:new Map(),
  fetching:new Set(), decoding:new Set(), frameBudget:2
};
var ctx = C.getContext('2d', { alpha:false });

V.addEventListener('loadedmetadata', function(){
  clip.dur = V.duration || clip.dur;
});

function dropFrames(){
  bankId++;
  clip.ready = false;
  clip.lru.forEach(function(bitmap){ bitmap.close(); });
  clip.lru.clear();
  clip.packs.clear();
  clip.fetching.clear();
  clip.decoding.clear();
  clip.drawnIndex = -1;
  C.classList.remove('is-live');
}

function revert(){
  if (clip.reverted) return;
  clip.reverted = true;
  dropFrames();
  stage.classList.remove('is-phone');      // the fallback video is the full 16:9 frame
  V.poster = V.dataset.poster;
  if (last) measure();                     // may run before the geometry below is set up
  V.preload = 'auto';
  V.src = mobile ? V.dataset.srcMobile : V.dataset.srcDesktop;
  V.pause();
}

function checkedFetch(url){
  return fetch(url).then(function(response){
    if (!response.ok) throw new Error('Hero media HTTP ' + response.status);
    return response;
  });
}

function requestPack(index){
  if (index < 0 || index >= clip.manifest.chunks.length ||
      clip.packs.has(index) || clip.fetching.has(index) || clip.fetching.size >= 2) return;
  clip.fetching.add(index);
  var id = bankId;
  var url = new URL(clip.manifest.chunks[index], manifestUrl);
  url.search = manifestUrl.search;
  checkedFetch(url)
    .then(function(response){ return response.arrayBuffer(); })
    .then(function(buffer){ if (id === bankId) clip.packs.set(index, buffer); })
    .catch(function(){ if (id === bankId) revert(); })
    .finally(function(){ if (id === bankId) clip.fetching.delete(index); });
}

function prefetch(index, direction){
  var pack = clip.bank[index][0];
  requestPack(pack);
  // Load in order of proximity to the scroll position, two requests at a time.
  for (var distance = 1; distance < clip.manifest.chunks.length && clip.fetching.size < 2; distance++){
    requestPack(pack + direction * distance);
    requestPack(pack - direction * distance);
  }
}

function requestFrame(index){
  if (index < 0 || index >= clip.bank.length || clip.lru.has(index) ||
      clip.decoding.has(index) || clip.decoding.size >= 3) return;
  var frame = clip.bank[index];
  var pack = clip.packs.get(frame[0]);
  if (!pack) return;
  clip.decoding.add(index);
  var id = bankId;
  var blob = new Blob([new Uint8Array(pack, frame[1], frame[2])], { type:clip.manifest.type || 'image/webp' });
  createImageBitmap(blob).then(function(bitmap){
    if (id !== bankId){ bitmap.close(); return; }
    clip.lru.set(index, bitmap);
    while (clip.lru.size > cacheLimit){
      var oldest = clip.lru.keys().next().value;
      clip.lru.get(oldest).close();
      clip.lru.delete(oldest);
    }
  }).catch(function(){ if (id === bankId) revert(); })
    .finally(function(){ if (id === bankId) clip.decoding.delete(index); });
}

function paintFrame(index){
  var bitmap = clip.lru.get(index);
  clip.lru.delete(index);
  clip.lru.set(index, bitmap);
  if (C.width !== bitmap.width || C.height !== bitmap.height){
    C.width = bitmap.width;
    C.height = bitmap.height;
  }
  ctx.drawImage(bitmap, 0, 0);
  clip.drawnIndex = index;
  C.classList.add('is-live');
}

function drawFromBank(time, dt){
  var goal = Math.min(clip.bank.length - 1, Math.max(0, Math.round(time * clip.manifest.fps)));
  var shown = clip.drawnIndex;
  var scrollGoal = Math.min(clip.bank.length - 1, Math.max(0, Math.round(clip.target * clip.manifest.fps)));
  // A quick reversal should respond to the new scroll direction immediately.
  if (shown >= 0 && (goal - shown) * (scrollGoal - shown) <= 0) goal = scrollGoal;
  var direction = goal < shown ? -1 : 1;
  var remaining = Math.abs(goal - shown);
  clip.frameBudget = Math.min(2, clip.frameBudget + dt * maxCatchupRate);

  // Catch up through nearby frames, regardless of how far scroll jumped.
  // Holding the current frame while its successor decodes prevents large jumps.
  var step = Math.min(remaining, Math.floor(clip.frameBudget));
  var next = shown < 0 ? goal : shown + direction * step;
  prefetch(next, direction);

  if (shown < 0){
    requestFrame(goal);
    if (clip.lru.has(goal)) paintFrame(goal);
    return;
  }

  if (remaining > 0 && step > 0){
    // A two-frame stride during a fast fling limits the playback delay.
    // Prefer a cached adjacent frame if the preferred successor is still decoding.
    requestFrame(next);
    for (var offset = step; offset >= 1; offset--){
      var candidate = shown + direction * offset;
      if (clip.lru.has(candidate)){
        paintFrame(candidate);
        clip.frameBudget -= offset;
        break;
      }
    }
  }

  shown = clip.drawnIndex;
  var stride = Math.abs(goal - shown) > 6 ? 2 : 1;
  for (var ahead = 1; ahead <= 3; ahead++){
    requestFrame(shown + direction * ahead * stride);
  }
  requestFrame(shown + direction);
  requestFrame(shown - direction);
  requestFrame(shown - direction * 2);
}

function render(time, dt){
  if (clip.ready){ drawFromBank(time, dt); return; }
  if (!V.seeking && V.readyState >= 1 && Math.abs(V.currentTime - time) > 0.01){
    try { V.currentTime = time; } catch(e){}
  }
}

function supportsAvif(){
  // Decode a tiny AVIF to check the exact bitmap API used by the frame bank.
  var sample = 'AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAHwAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAJ21kYXQSAAoIGAA2iAhoNCAyERiHh4YhhhhhhpAAAABIVM/s';
  var bytes = Uint8Array.from(atob(sample), function(c){ return c.charCodeAt(0); });
  return createImageBitmap(new Blob([bytes], { type:'image/avif' })).then(function(bitmap){
    bitmap.close();
    return true;
  }, function(){ return false; });
}

function loadFrames(){
  if (reduced) return;
  if (!ctx || typeof createImageBitmap !== 'function' || (navigator.connection && navigator.connection.saveData)){
    revert();
    return;
  }
  var id = bankId;
  (avif === undefined ? supportsAvif() : Promise.resolve(avif))
    .then(function(supported){
      avif = supported;
      variant = pickVariant();
      cacheLimit = variant === 'desktop' && !mobile ? 10 : 8;
      stage.classList.toggle('is-phone', variant === 'phone');
      V.poster = variant === 'phone' ? V.dataset.posterPhone : V.dataset.poster;
      manifestUrl = new URL((avif ? V.dataset.frames : V.dataset.framesWebp) + variant +
        '/manifest.json?v=' + V.dataset.framesVersion, document.baseURI);
      return checkedFetch(manifestUrl);
    })
    .then(function(response){ return response.json(); })
    .then(function(manifest){
      if (id !== bankId) return;
      if (!manifest.fps || !manifest.duration || !manifest.frames.length || !manifest.chunks.length){
        throw new Error('Invalid hero frame manifest');
      }
      clip.manifest = manifest;
      clip.bank = manifest.frames;
      clip.dur = manifest.duration;
      clip.ready = true;
    }).catch(function(){ if (id === bankId) revert(); });
}
loadFrames();

/* turning a phone swaps the upright crop for the full frame, and back */
if (phoneShape.addEventListener) phoneShape.addEventListener('change', function(){
  if (clip.reverted) return;               // the fallback video covers any shape
  stage.classList.toggle('is-phone', phoneShape.matches);
  V.poster = phoneShape.matches ? V.dataset.posterPhone : V.dataset.poster;
  if (!reduced){ dropFrames(); loadFrames(); }
  measure();
});

/* ── geometry ─────────────────────────────────────────────────── */
var span = 0, fold = null, slotR = 28;
function measure(){
  span = runway.offsetHeight - innerHeight;
  // measured relative to the sticky pin, so it is right even when the page
  // is scrolled past the intro (resize while reading block 03)
  var pr = document.getElementById('pin').getBoundingClientRect();
  var sr = slot.getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
  var r = { left:sr.left - pr.left, top:sr.top - pr.top, width:sr.width, height:sr.height };
  var k = Math.max(r.width / vw, r.height / vh);
  var ix = (vw - r.width / k) / 2, iy = (vh - r.height / k) / 2;
  /* The visible region of the stage once folded is (vw-2ix)×(vh-2iy). On a
     portrait phone the cover-cropped video would show only a sliver of the
     frame there, so the media zooms out (vz < 1) just enough to still cover
     that region. On desktop vz ≈ 1. */
  var a = stage.classList.contains('is-phone') ? PHONE_RATIO : (V.videoWidth && V.videoHeight) ? V.videoWidth / V.videoHeight : 16 / 9;
  var coverW = Math.max(vw, vh * a), coverH = coverW / a;
  var vz = Math.min(1, Math.max((vw - 2 * ix) / coverW, (vh - 2 * iy) / coverH));
  fold = { k:k, ix:ix, iy:iy, vz:vz,
           dx:(r.left + r.width / 2) - vw / 2, dy:(r.top + r.height / 2) - vh / 2 };
  slotR = parseFloat(getComputedStyle(root).getPropertyValue('--slot-r')) || 28;
  last.fold = -1;
}
function progress(){ return span > 0 ? clamp01((scrollY - runway.offsetTop) / span) : 0; }

/* ── writers (each skips when its value hasn't changed) ───────── */
var last = { exit:-1, out:-1, fold:-1, head:-1, drop:-1, notes:[], words:[], man:null };
var exiting = false, gone = false;

function setRise(el, v, cacheArr, i){
  var prev = cacheArr ? cacheArr[i] : last[el.id];
  if (v === prev) return;
  if (cacheArr) cacheArr[i] = v; else last[el.id] = v;
  el.style.setProperty('--in', v);
  el.classList.toggle('is-anim', v > 0 && v < 1);
}

function updateHero(p){
  var e = r3(seg(p, TITLE_OUT));   // linear on purpose: the 3D projection supplies the curve
  if (e !== last.exit){
    last.exit = e;
    title.style.setProperty('--exit', e);
    var isEx = e > 0, isGone = e >= 1;
    if (isEx !== exiting){ exiting = isEx; title.classList.toggle('is-exiting', isEx); }
    if (isGone !== gone){ gone = isGone; title.classList.toggle('is-gone', isGone); }
  }
  var o = r3(seg(p, LABEL_OUT));
  if (o !== last.out){ last.out = o; labels.forEach(function(l){ l.style.setProperty('--out', o); }); }
}

function updateFold(p){
  var t = r3(inOut(seg(p, FOLD)));
  if (t === last.fold || !fold) return;
  last.fold = t;
  var kt = 1 + (fold.k - 1) * t;
  var s = stage.style;
  s.setProperty('--k', kt.toFixed(4));
  s.setProperty('--dx', (fold.dx * t).toFixed(2) + 'px');
  s.setProperty('--dy', (fold.dy * t).toFixed(2) + 'px');
  s.setProperty('--ix', (fold.ix * t).toFixed(2) + 'px');
  s.setProperty('--iy', (fold.iy * t).toFixed(2) + 'px');
  s.setProperty('--r',  (slotR * t / kt).toFixed(2) + 'px');
  s.setProperty('--vz', (1 + (fold.vz - 1) * t).toFixed(4));
  root.style.setProperty('--fold', t);
}

function updateManifesto(p){
  var on = p >= SHOW_M;
  if (on !== last.man){ last.man = on; man.classList.toggle('is-on', on); }
  if (!on) return;
  setRise(head, r3(expoOut(seg(p, HEAD_IN))));
  setRise(drop, r3(expoOut(seg(p, DROP_IN))));
  notes.forEach(function(n, i){
    var a = NOTES_IN[0] + i * NOTE_STEP;
    setRise(n, r3(expoOut(seg(p, [a, a + (NOTES_IN[1] - NOTES_IN[0])]))), last.notes, i);
  });
  var stepW = words.length > 1 ? (WORDS[1] - WORDS[0] - WORD_DUR) / (words.length - 1) : 0;
  words.forEach(function(w, i){
    var a = WORDS[0] + i * stepW;
    setRise(w, r3(expoOut(seg(p, [a, a + WORD_DUR]))), last.words, i);
  });
}

/* ── video: scrub until the fold lands, then hold the last frame ── */
function updateVideo(p, dt){
  if (!clip.dur) return;
  clip.target = clamp01(p / SCRUB_END) * Math.max(0, clip.dur - 0.04);
  if (reduced) clip.current = 0;
  else {
    clip.current += (clip.target - clip.current) * (1 - Math.exp(-dt * LERP_TAU));
    if (Math.abs(clip.target - clip.current) < SNAP) clip.current = clip.target;
  }
  render(clip.current, dt);
}

/* ── loop ─────────────────────────────────────────────────────── */
var lastT = performance.now(), lastVW = innerWidth, lastVH = innerHeight;
measure();
function tick(now){
  var dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
  if (innerWidth !== lastVW || innerHeight !== lastVH){ lastVW = innerWidth; lastVH = innerHeight; measure(); }
  var p = progress();
  updateHero(p);
  updateFold(p);
  updateManifesto(p);
  updateVideo(p, dt);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
addEventListener('load', measure);
V.addEventListener('loadedmetadata', measure);
addEventListener('resize', function(){ clearTimeout(measure.t); measure.t = setTimeout(measure, 120); });

/* read-only diagnostics + a way to sample states without scrolling */
window.__aftr = {
  get clip(){ return { ready:clip.ready, frames:clip.bank.length, reverted:clip.reverted, dur:clip.dur, t:clip.current, drawnIndex:clip.drawnIndex, cached:clip.lru.size, loadedPacks:clip.packs.size, variant:variant, codec:clip.manifest && (clip.manifest.type || "image/webp") }; },
  get fold(){ return fold; },
  drive: function(p){ updateHero(p); updateFold(p); updateManifesto(p); return p; }
};
})();
