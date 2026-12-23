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
  const notes = {
    crew:['The shoulder line drops naturally into generous sleeves. The diagonal panels give the front a subtle change of texture.','A boxy cut with room at the chest and upper arms. The ribbed hem sits closer to the body.','knit'],
    'denim-1':['The deep indigo wash highlights the seam lines and gives the jeans a versatile, understated finish.','A relaxed leg from thigh to hem. Compare the waistband and inseam with a pair that already fits comfortably.','denim'],
    r01:['The tonal upper contrasts with the sculpted midsole, making the shoe easy to pair with wide-leg denim.','A low-cut profile with adjustable lacing. Allow comfortable room around the toes.','shoe'],
    tee:['The diagonal seam crosses the front of the ivory body for a distinctive detail, while the wide sleeve keeps the silhouette relaxed.','An oversized cut with dropped shoulders and a straight hem. Compare chest width for your preferred amount of room.','cotton'],
    'silk-02':['The front folds open into a fluid leg, catching light softly as the fabric moves.','A defined waist with a generous cut through the hip and leg. Check your waist, hip and inseam before choosing a size.','silk'],
    c02:['The sage toe and heel panels frame the light upper, with a subtle contrast along the sole.','A low-profile lace-up sneaker. Compare foot length and the size of shoes you already wear.','shoe'],
    'sage-cap':['The stitched brim and panel seams give the muted green cap a subtle utilitarian texture.','The five-panel crown sits close to the head. The rear fastening allows adjustment within its range.','hat'],
    'rib-tank':['The contoured side seams follow the shape of the torso, and the ribbed surface adds a quiet tactile detail.','A close, shaped silhouette with a short body and wide straps. Compare chest and body length for a comfortable fit.','cotton'],
    'wrap-midi-skirt':['The overlapping front creates a clean vertical line and opens as the wearer moves.','A defined waist with an easy midi length. Compare waist, hip and desired hem position.','tailoring'],
    'slate-runner':['The contrast between the blue-grey upper and light sole adds definition to the streamlined silhouette.','A low-top lace-up profile. Check foot length and width against a similar everyday sneaker.','shoe'],
    'oxblood-bag':['A compact curved silhouette with tonal diagonal stitching and a single strap that carries close to the body.','Designed to sit under the shoulder with the body tucked alongside the hip. Compare the strap drop with a favourite shoulder bag.','bag'],
    'midnight-merino':['Soft ribbing at the neck, cuffs and hem frames the smooth navy knit, making it suitable for layering.','A relaxed classic crewneck with an easy shoulder line. Compare chest width and sleeve length with your own knitwear.','knit'],
    'pleated-wool-trousers':['Front pleats create volume at the waist and continue into the straight tailored leg. The muted taupe works well with dark knitwear.','A tailored waist with space through the hip. Compare waistband, hip and inseam for the desired break above your shoes.','tailoring'],
    'black-lace-up-boots':['A compact ankle shaft, tonal laces and a defined heel give the boot a versatile understated profile.','Adjustable laces allow the upper to be secured at the ankle. Allow toe room and consider the thickness of your socks.','shoe'],
    'slate-wool-jacket':['The standing collar and shaped front seams emphasize the waist, with clean long sleeves and discreet pockets.','A fitted silhouette with a defined waist. Compare chest, shoulder and waist measurements and allow room for a light layer.','tailoring'],
    'dove-wool-trousers':['The light dove grey and pressed single crease create a refined, softly contrasting look.','A tailored waist and straight leg. Compare waist, hip and inseam with your preferred tailored trousers.','tailoring'],
    'espresso-loafers':['The stitched vamp and penny strap are balanced by a low heel and smooth brown finish.','A slip-on profile with a structured vamp. Compare foot length and width and allow a comfortable fit over the instep.','shoe'],
    'midnight-handle-bag':['The curved top handle and structured body create a clean architectural silhouette with subtle stitched edges.','A compact hand-carried shape. Compare the handle opening and body proportions with a similar everyday bag.','bag'],
    'brushed-silver-cuff':['A subtle twist catches the light along the brushed surface, giving the open band a sculptural profile.','An open cuff worn at the wrist. Compare the wrist circumference and opening of a comfortable bracelet.','metal'],
    'fog-cotton-tee':['A discreet panel seam across the upper body gives the simple grey tee a subtle structural detail.','A roomy, boxy cut with broad shoulders and wide sleeves. Compare chest width and body length.','cotton'],
    'raisin-silk-trousers':['The deep raisin tone changes subtly in the light, with flowing folds that emphasize the generous leg.','A defined waist and relaxed, wide leg. Compare waist, hip and inseam to achieve your preferred drape.','silk'],
    'oat-canvas-sneakers':['The textured canvas and warm gum sole bring a relaxed vintage note to the neutral upper.','A low-top lace-up shoe with adjustable fastening. Check foot length and width against a pair that fits well.','shoe'],
    'espresso-briefcase':['The slim rectangular body is balanced by a compact top handle and a discreet front zip pocket.','A hand-carried briefcase designed to sit close to the body. Check the required capacity and handle clearance for your everyday use.','bag'],
    'cutout-tank':['The asymmetric opening is framed by ribbed fabric and a clean seam that travels across the front.','A fitted tank designed to sit close to the torso. Compare chest width and overall body length for your preferred fit.','cotton'],
    'graphite-blazer':['A relaxed tailored structure, classic notched lapels and two-button front balance the softer layers beneath.','An easy, straight tailoring silhouette with room for a top underneath. Compare shoulder, chest and sleeve length.','tailoring'],
    'wash-jeans':['The soft blue-grey wash and wide legs create a relaxed line with contrasting tonal seams.','A relaxed fit from hip through hem. Compare waist and inseam against your favourite wide-leg denim.','denim'],
    'clear-shield':['The continuous smoke-tinted shield is framed by thin silver-tone temples and a compact bridge.','A wide shield profile that sits across the brow. Compare lens width, bridge comfort and temple length with your eyewear.','eyewear'],
    'clear-tote':['The blue translucent body reveals a matte insert, with rounded handles and visible edge stitching.','A rectangular hand-carried tote with two rounded handles. Check the proportions against the items you plan to carry.','transparent'],
    'bucket-hat':['Concentric brim seams and small side eyelets give the silver-grey surface a practical, understated finish.','A softly structured bucket shape that sits low around the head. Measure your head circumference at the intended position.','hat']
  };
  const careAdvice = {
    knit:'Air out the knit between wears and store it folded to help maintain its shape. Avoid pulling or wringing the fabric, and protect ribbed areas from snagging.',
    denim:'Wash denim only as needed and turn it inside out to protect the wash. Wash with similar colours, avoid prolonged direct sunlight and let it air dry.',
    cotton:'Turn the garment inside out before cleaning, use a gentle cycle when permitted by the care label and keep it away from excessive heat. Let it dry naturally to maintain the silhouette.',
    silk:'Handle the delicate, fluid fabric gently. Avoid friction, soaking or high heat and use the cleaning method specified on the care label. Store loosely or hang without crushing.',
    tailoring:'Hang the garment on a suitable hanger and air it between wears. Remove surface dust with a soft clothing brush and protect pressed seams and drape from excessive heat.',
    shoe:'After wearing, remove loose dust with a soft brush and wipe the sole gently. Allow the shoes to air and dry naturally away from direct heat. Use a cleaning method suited to the upper material.',
    bag:'Wipe the exterior gently with a soft dry cloth and store the bag away from direct heat and sunlight. Avoid overloading it to protect seams, handles and hardware.',
    metal:'Use a soft non-abrasive cloth to clean the surface and preserve the brushed finish. Store separately from other jewellery to reduce scratches and avoid harsh chemicals.',
    eyewear:'Clean lenses with a clean microfibre cloth and suitable eyewear cleaner. Store in a protective case and avoid leaving sunglasses in direct heat or placing the lenses face down.',
    transparent:'Wipe the translucent surface with a soft, slightly damp cloth. Allow it to dry naturally and avoid abrasive cleaners, prolonged direct heat and sharp items that could mark the finish.',
    hat:'Remove loose dust with a soft brush and gently spot clean where the care label permits. Air dry in its natural shape and avoid crushing the brim during storage.'
  };
  const measurementGuide = {
    top:['Chest — measure flat from underarm to underarm.','Length — measure from the highest shoulder point to the hem.','Shoulder — measure across the back, from seam to seam.','Sleeve — measure from the shoulder seam to the cuff.'],
    tank:['Chest — measure flat just below the armholes.','Length — measure from the highest shoulder point to the hem.','Waist — measure across the narrowest part with the fabric relaxed.','Hem — measure straight across the bottom edge.'],
    bottom:['Waist — measure straight across the laid-flat waistband.','Hip — measure across the widest part of the hip.','Inseam — measure from the crotch seam to the hem.','Hem — measure across one leg opening.'],
    skirt:['Waist — measure straight across the laid-flat waistband.','Hip — measure across the widest part of the hip.','Length — measure from the top of the waistband to the hem.','Hem — measure across the bottom edge.'],
    shoe:['Foot length — stand on paper and measure heel to longest toe. Measure both feet and use the longer length.','Insole length — measure the full length of the removable insole of a shoe that fits.'],
    head:['Head circumference — wrap a soft tape above the eyebrows and ears, where the hat sits.','Brim length — measure from the crown seam to the outer edge.','Crown height — measure from the base of the crown to its top.'],
    bag:['Width — measure across the widest part of the bag body.','Height — measure from the base to the top of the body.','Depth — measure the front-to-back width at the base.','Handle drop — measure from the top of the bag to the underside of the handle.'],
    wrist:['Inner width — measure across the inside of the cuff at its widest point.','Opening — measure the gap between the cuff ends.','Band width — measure across the width of the band.','Wrist circumference — wrap a soft tape around the wrist where the cuff sits.'],
    eyewear:['Frame width — measure across the full front of the frame.','Lens height — measure vertically at the widest part of the lens.','Temple length — measure from the hinge to the end of the arm.','Bridge — measure across the nose opening.']
  };
  const guideDiagrams = {
    top:'sweater', tank:'tank', bottom:'trousers', skirt:'skirt', shoe:'footwear',
    head:'cap', bag:'bag', wrist:'cuff', eyewear:'eyewear'
  };
  const productDiagrams = {
    tee:'tee', 'fog-cotton-tee':'tee', 'slate-wool-jacket':'jacket',
    'graphite-blazer':'blazer', 'bucket-hat':'bucket'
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
  const [styling,fitText,careType] = notes[product.key];
  const specification = window.AFTRProductSpecs[product.key];
  const guideType = specification.guide;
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
    {src:assetDir+'on-model.webp', label:'On model', alt:`${productName} worn by the model`}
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
  document.querySelector('[data-product-style]').textContent = styling;
  document.querySelector('[data-detail-color]').textContent = color;
  document.querySelector('[data-detail-look]').textContent = product.look;
  const materials = document.querySelector('[data-product-materials]');
  for (const [component, material] of specification.composition){
    const item = document.createElement('li');
    const label = document.createElement('span');
    const value = document.createElement('span');
    label.textContent = component;
    value.textContent = material;
    item.append(label,value);
    materials.append(item);
  }
  document.querySelector('[data-product-care]').textContent = careAdvice[product.key === 'crew' ? 'cotton' : careType];
  document.querySelector('[data-product-price-note]').hidden = priced;
  document.querySelector('[data-product-fit]').textContent = fitText;
  document.querySelector('[data-product-sizes]').textContent = sizes.length ? `Available sizes: ${sizes.join(', ')}. Refer to the size guide for target measurements in centimetres.` : 'One size. See the size guide for target product dimensions in centimetres.';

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
  guide.querySelector('[data-guide-product]').textContent = productName;
  guide.querySelector('[data-guide-sizes]').textContent = 'Target measurements in centimetres (cm).';
  guide.querySelector('[data-guide-caption]').textContent = `${productName} target dimensions in centimetres`;
  guide.querySelector('[data-guide-hint]').textContent = sizes.length ? 'Tap a size in the table to choose it.' : 'One size.';
  guide.querySelector('[data-guide-tip]').textContent = ['top','tank','bottom','skirt'].includes(guideType)
    ? 'Flat measurements describe the garment. Double a flat width to calculate its circumference.'
    : 'Use these target dimensions to compare the fit and proportions with a piece you already own.';
  const guideMeasures = guide.querySelector('[data-guide-measures]');
  const diagram = guide.querySelector('[data-guide-diagram]');
  diagram.src = `assets/size-guide/${productDiagrams[product.key] || guideDiagrams[guideType]}.svg?v=2`;
  diagram.alt = `${productName} measurement diagram with lettered measurement lines`;
  const measurements = measurementGuide[guideType];
  const dimensionLetter = index => String.fromCharCode(65 + index);
  for (const [index,instruction] of measurements.entries()){
    const li = document.createElement('li');
    const badge = document.createElement('span');
    badge.className = 'product-guide-marker';
    badge.textContent = dimensionLetter(index);
    const text = document.createElement('span');
    text.textContent = instruction;
    li.append(badge,text);
    guideMeasures.append(li);
  }
  const guideTable = guide.querySelector('[data-guide-table]');
  const headerRow = guideTable.tHead.insertRow();
  const headings = [guideType === 'shoe' ? 'US size' : 'Size', ...specification.columns];
  for (const [index,heading] of headings.entries()){
    const th = document.createElement('th');
    th.scope = 'col';
    const dimensionIndex = index - (guideType === 'shoe' ? 2 : 1);
    if (dimensionIndex >= 0){
      const badge = document.createElement('span');
      badge.className = 'product-guide-marker';
      badge.textContent = dimensionLetter(dimensionIndex);
      th.append(badge);
    }
    th.append(document.createTextNode(heading));
    headerRow.append(th);
  }
  for (const [size, ...measurements] of specification.rows){
    const row = guideTable.tBodies[0].insertRow();
    const th = document.createElement('th');
    th.scope = 'row';
    if (sizes.length){
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.guideSize = size;
      button.setAttribute('aria-pressed','false');
      button.textContent = size;
      th.append(button);
      row.classList.add('product-guide-selectable');
      row.addEventListener('click', () => { select.value = size; guide.close(); });
    } else {
      th.textContent = size;
    }
    row.append(th);
    for (const measurement of measurements){
      row.insertCell().textContent = measurement;
    }
  }
  document.querySelectorAll('[data-size-guide]').forEach(button => button.addEventListener('click', () => {
    guideTable.querySelectorAll('[data-guide-size]').forEach(option => {
      const selected = option.dataset.guideSize === select.value;
      option.setAttribute('aria-pressed', String(selected));
      option.closest('tr').classList.toggle('is-selected', selected);
    });
    guide.showModal();
  }));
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
    price.className = 'product-related__price';
    price.textContent = Number.isFinite(item.price) ? `$${item.price}` : '';
    const lookName = document.createElement('small');
    lookName.textContent = item.look;
    const sub = document.createElement('span');
    sub.className = 'product-related__sub';
    const action = document.createElement('span');
    action.className = 'label product-related__action';
    action.innerHTML = 'View product <svg class="aftr-arrow" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1.2 10.8 10.4 1.6M2.6 1.2h8.2v8.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
    sub.append(price,action);
    a.href = item.href;
    a.append(img,lookName,name,sub);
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
