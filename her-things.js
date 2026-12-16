/* AFTR — 04 HER THINGS
   Photo drift: --drift runs 0→1 as the frame's center moves through
   the central part of the viewport. Each photo slides within its
   surplus width. One rAF per scroll frame; only visible frames write. */
(function(){
'use strict';
var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
var frames = [].slice.call(document.querySelectorAll('[data-drift]'));
var rises  = [].slice.call(document.querySelectorAll('.ht-rise'));

/* reveal: rise in once when 15% visible, staggered per row */
if ('IntersectionObserver' in window && !reduced){
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if (!e.isIntersecting) return;
      var el = e.target, i = rises.indexOf(el);
      el.style.transitionDelay = ((i % 3) * 90) + 'ms';
      el.classList.add('is-in');
      io.unobserve(el);
    });
  }, { threshold:0.15 });
  rises.forEach(function(el){ io.observe(el); });
} else rises.forEach(function(el){ el.classList.add('is-in'); });

if (reduced || !frames.length) return;

var visible = new Set(), queued = false, last = new Map();
var vio = new IntersectionObserver(function(es){
  es.forEach(function(e){ if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); });
  schedule();
}, { rootMargin:'10% 0px 10% 0px' });
frames.forEach(function(f){ vio.observe(f); });

function update(){
  queued = false;
  var vh = innerHeight;
  visible.forEach(function(f){
    var r = f.getBoundingClientRect();
    var center = r.top + r.height / 2;
    var t = 0.5 + (vh / 2 - center) / (vh * 0.72);
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    t = Math.round(t * 1000) / 1000;
    if (last.get(f) === t) return;
    last.set(f, t);
    f.style.setProperty('--drift', t);
  });
}
function schedule(){ if (!queued){ queued = true; requestAnimationFrame(update); } }
addEventListener('scroll', schedule, { passive:true });
addEventListener('resize', schedule);
schedule();
})();
