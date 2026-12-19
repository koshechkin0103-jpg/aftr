(function(){
  'use strict';

  const copy = {
    crew:['Graphite','A heavy graphite crewneck with a boxy fit, dropped shoulders and ribbed panels cut into the sides.','Round ribbed neckline and wide ribbed cuffs and hem. Tonal diagonal seams frame the textured side panels.','Texture','Cuff'],
    'denim-1':['Dark indigo','Wide-leg denim in a deep indigo wash, with a clean, relaxed silhouette.','Classic waistband and pocket construction, straight seams and a wide finished hem.','Waist','Hem'],
    r01:['Graphite / grey','A low-profile runner in layered shades of charcoal and grey.','Lace-up fastening, layered upper panels and a sculpted sole.','Upper','Heel'],
    tee:['Ivory','A loose ivory tee with a generous shoulder line and an easy drape.','Round neckline, wide short sleeves and a clean finished hem.','Neckline','Hem'],
    'silk-02':['Deep teal','Fluid wide-leg trousers in deep teal with soft front folds.','Defined waist, wide legs and flowing fabric with a subtle sheen.','Waist','Hem'],
    c02:['Ivory / sage','A court-inspired sneaker with an ivory upper and muted sage panels.','Low profile, lace-up closure, contrasting toe and heel panels.','Upper','Heel'],
    'sage-cap':['Sage','A muted sage five-panel cap with a simple curved brim.','Panelled crown and neatly stitched brim.','Brim','Crown'],
    'rib-tank':['Pale slate','A fitted ribbed tank with a sculpted silhouette and a cool blue-grey tone.','Rounded neckline, wide straps and contour seams.','Neckline','Hem'],
    'wrap-midi-skirt':['Olive','A wrap-inspired midi skirt in deep olive with a clean front opening.','Defined waist, straight long silhouette and overlapping front construction.','Waist','Hem'],
    'slate-runner':['Slate blue / grey','A low-profile runner with layered blue-grey panels and a light sole.','Tonal panels, lace-up fastening and a contrast sole edge.','Upper','Heel'],
    'oxblood-bag':['Oxblood','A compact curved shoulder bag in a rich oxblood tone.','Curved body, single shoulder strap and tonal seams.','Seams','Handle'],
    'midnight-merino':['Midnight navy','A dark navy crewneck with a soft, understated silhouette.','Fine knit surface, ribbed neckline, cuffs and hem.','Neckline','Cuff'],
    'pleated-wool-trousers':['Taupe','Tailored straight-leg trousers with a muted taupe tone and front pleats.','Structured waistband, pleated front and clean tailored finish.','Waist','Hem'],
    'black-lace-up-boots':['Black','A classic black lace-up ankle boot with a streamlined profile.','Laced front, smooth upper and defined heel and sole edge.','Laces','Heel'],
    'slate-wool-jacket':['Slate blue','A tailored slate-blue jacket with a high collar and a defined waist.','Clean front, standing collar and shaped seams with long sleeves.','Collar','Cuff'],
    'dove-wool-trousers':['Dove grey','Light dove-grey trousers with a straight tailored leg.','Defined waistband, front pleats and pressed tailoring.','Waist','Hem'],
    'espresso-loafers':['Espresso','A dark espresso penny loafer with a classic low profile.','Penny strap, stitched vamp and a clean heel finish.','Vamp','Heel'],
    'midnight-handle-bag':['Midnight navy','A structured midnight-blue bag with a curved top handle.','Defined body, clean leather-look surface and tonal seams.','Handle','Seams'],
    'brushed-silver-cuff':['Brushed silver','An open silver-tone cuff bracelet with a gently sculpted profile.','Brushed surface, smooth curved edges and an open-ended form.','Surface','Edge'],
    'fog-cotton-tee':['Fog grey','A roomy fog-grey tee with a broad shoulder line and discreet panel seams.','Round neck, wide sleeves and a straight hem.','Neckline','Hem'],
    'raisin-silk-trousers':['Raisin','Loose raisin-toned trousers with a wide, fluid leg.','Soft folds, defined waistband and a smooth flowing finish.','Waist','Hem'],
    'oat-canvas-sneakers':['Oat','A low-profile oat canvas sneaker with a warm gum sole.','Canvas upper, cream laces and a contrasting sole.','Upper','Sole'],
    'espresso-briefcase':['Espresso','A structured espresso-brown briefcase with a compact top handle.','Rectangular body, top handle and front zip pocket.','Handle','Closure'],
    'cutout-tank':['Periwinkle','A periwinkle ribbed tank with an asymmetric cutout at the upper chest.','Cutout neckline, contoured fit and a finely ribbed surface.','Neckline','Hem'],
    'graphite-blazer':['Graphite','A relaxed graphite blazer with a classic tailored shape.','Open lapels, long sleeves and a structured silhouette.','Lapel','Seams'],
    'wash-jeans':['Washed grey','Wide-leg jeans in a soft stonewashed grey with a relaxed drape.','Waistband, pocket seams and a wide-leg finish.','Waist','Hem'],
    'clear-shield':['Smoke','Wraparound shield sunglasses with a smoky translucent lens.','Continuous shield shape, slender temples and subtle tinted finish.','Lens','Hinge'],
    'clear-tote':['Translucent blue','A translucent blue tote with a defined rectangular body and rounded handles.','Clear body, rounded handles and neatly joined edges.','Handle','Corner'],
    'bucket-hat':['Silver grey','A silver-grey bucket hat with a softly structured crown and wide brim.','Panelled crown, tonal stitching and a flexible brim.','Crown','Brim']
  };
  const catalog = window.AFTRCatalog;
  const requested = new URLSearchParams(location.search).get('id') || 'crew';
  const product = catalog.getProduct(requested);
  if (!product){
    document.title = 'Product not found — AFTR';
    document.querySelector('main').innerHTML = '<section class="product-not-found"><h1>Product not found</h1><a href="./#looks">Browse the looks &rarr;</a></section>';
    return;
  }
  const [color,description,details,detailOne,detailTwo] = copy[product.key];
  const productName = product.name;
  const isCrew = product.key === 'crew';
  const priced = Number.isFinite(product.price);
  const sizes = product.category === 'Accessories' ? [] : product.sizes;
  const assetFolder = item => `assets/products/${item.key === 'crew' ? 'heavy-knit-crew' : item.key}/`;
  const assetDir = assetFolder(product);
  const photosData = [
    {src:assetDir+'front-cutout.webp', label:'Front', alt:`${productName}, product view`},
    {src:assetDir+'texture.webp', label:detailOne, alt:`${productName}, close-up of ${detailOne.toLowerCase()}`},
    {src:assetDir+(isCrew ? 'cuff.webp' : 'construction.webp'), label:detailTwo, alt:`${productName}, close-up of ${detailTwo.toLowerCase()}`},
    {src:product.model, thumb:product.modelThumb, label:'On model', alt:`${productName} in the ${product.look} look`}
  ];
  document.title = `${productName} — AFTR`;
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('.product-gallery').setAttribute('aria-label',`${productName} photographs`);
  const back = document.querySelector('[data-product-back]');
  back.href = product.lookHref;
  back.textContent = `← Back to ${product.look}`;
  const look = document.querySelector('[data-product-look]');
  look.href = product.lookHref;
  look.textContent = product.look;
  document.querySelector('[data-product-color]').textContent = color;
  if (!isCrew) document.querySelector('#product-title').textContent = productName;
  document.querySelector('.product-price').textContent = priced ? `$${product.price}` : 'Price pending';
  document.querySelector('.product-description').textContent = description;
  document.querySelector('[data-product-details]').textContent = details;
  document.querySelector('[data-product-price-note]').hidden = priced;
  const fit = document.querySelector('[data-product-fit]');
  if (!isCrew) fit.textContent = sizes.length ? `Available styling sizes: ${sizes.join(', ')}. Product measurements are pending.` : 'Product dimensions are pending.';

  const galleryPhotos = [...document.querySelectorAll('[data-gallery-photo] img')];
  const galleryTabs = [...document.querySelectorAll('[data-gallery-tab]')];
  photosData.forEach((photo,index) => {
    const img = galleryPhotos[index];
    img.src = photo.src;
    img.alt = photo.alt;
    img.removeAttribute('width');
    img.removeAttribute('height');
    galleryTabs[index].querySelector('img').src = photo.thumb || photo.src;
    galleryTabs[index].querySelector('.label').textContent = photo.label;
  });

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

  form.hidden = !priced;
  const select = form.elements.size;
  if (sizes.length){
    const placeholder = new Option('Select size','',true,true);
    placeholder.disabled = true;
    select.replaceChildren(placeholder,...sizes.map(size => new Option(size,size)));
    form.querySelector('label[for="crew-size"]').textContent = `Select your ${product.opt.toLowerCase()}`;
  } else {
    select.required = false;
    form.querySelector('.product-form__label').hidden = true;
    form.querySelector('.product-select').hidden = true;
  }
  if (!isCrew && sizes.length){
    guide.querySelector('[data-guide-sizes]').textContent = `${productName} is shown in ${sizes.join(', ')}. Product measurements are pending.`;
    guide.querySelector('[data-guide-tip]').textContent = product.category === 'Footwear' ? 'Compare with the size of a similar pair of shoes you already wear.' : 'Compare the fit with a similar garment from your wardrobe.';
  }

  form.querySelector('[data-size-guide]').addEventListener('click', () => guide.showModal());
  steps.forEach(step => step.addEventListener('click', () => {
    count = Math.min(20, Math.max(1, count + Number(step.dataset.quantityStep)));
    quantity.value = count;
    steps[0].disabled = count === 1;
    steps[1].disabled = count === 20;
  }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!priced) return;
    window.AFTRBag.add([{
      key:product.key, name:productName, price:product.price, size:sizes.length ? select.value : 'One size', qty:count,
      img:product.img
    }]);
    window.AFTRBag.open();
  });

  const track = document.querySelector('[data-related-track]');
  const all = catalog.getProducts().filter(item => item.key !== product.key);
  const recommendations = isCrew
    ? ['denim-1','r01','midnight-merino','silk-02','fog-cotton-tee'].map(key => catalog.getProduct(key))
    : [...all.filter(item => item.look === product.look),...all.filter(item => item.look !== product.look && item.category === product.category),...all.filter(item => item.look !== product.look && item.category !== product.category)].slice(0,5);
  track.replaceChildren(...recommendations.map(item => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    const img = document.createElement('img');
    img.src = assetFolder(item)+'front-cutout.webp';
    img.alt = '';
    img.loading = 'lazy';
    img.width = img.height = 640;
    const name = document.createElement('span');
    name.textContent = item.name;
    const price = document.createElement('span');
    price.textContent = Number.isFinite(item.price) ? `$${item.price}` : '';
    const lookName = document.createElement('small');
    lookName.textContent = item.look;
    a.href = item.href;
    a.append(img,name,price,lookName);
    li.append(a);
    return li;
  }));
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
