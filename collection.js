(function(){
  'use strict';

  const chapters = {
    crosswalk:{name:'Crosswalk', cover:'crosswalk.webp', looks:['last-train','rooftop']},
    'after-hours':{name:'After Hours', cover:'after-hours.webp', looks:['afterparty','blue-hour']},
    'off-duty':{name:'Off Duty', cover:'off-duty.webp', looks:['neon-laundry','sunday-morning']}
  };
  const filmPieces = [
    {name:'Cutout Tank', price:140, img:'cutout-tank-asphalt.webp', category:'Apparel', key:'cutout-tank'},
    {name:'Graphite Blazer', img:'graphite-blazer-wide.webp', category:'Apparel', key:'graphite-blazer'},
    {name:'Wash Jeans', price:220, img:'wash-jeans-wide.webp', category:'Apparel', key:'wash-jeans'},
    {name:'Clear Shield', price:90, img:'clear-shield.webp', category:'Accessories', key:'clear-shield'},
    {name:'Clear Tote', price:180, img:'clear-tote.webp', category:'Accessories', key:'clear-tote'},
    {name:'Bucket Hat', price:110, img:'bucket-hat-asphalt.webp', category:'Accessories', key:'bucket-hat'}
  ];
  const slug = document.body.dataset.collection;
  const chapter = chapters[slug];
  const looks = chapter.looks.map(window.AFTRCatalog.getLook);
  const products = looks.flatMap(look => look.pieces.map((piece,index) => ({
    ...piece,
    category:index < 2 ? 'Apparel' : index === 2 ? 'Footwear' : 'Accessories',
    look:look.name,
    href:piece.key === 'crew' ? 'product.html' : look.href,
    action:piece.key === 'crew' ? 'View product' : 'View look'
  })));

  if (slug === 'crosswalk'){
    products.unshift(...filmPieces.map(piece => ({
      ...piece,
      img:'assets/her/street/' + piece.img,
      look:'Her Things',
      href:'./#her-' + piece.key,
      action:'View piece',
      film:true
    })));
  }

  function escapeHtml(value){
    return String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  }

  const grid = document.querySelector('[data-collection-products]');
  grid.innerHTML = products.map(piece => `
    <li class="collection-product${piece.film ? ' collection-product--film' : ''}" data-category="${piece.category}">
      <a href="${escapeHtml(piece.href)}">
        <span class="collection-product__photo"><img src="${escapeHtml(piece.img)}" alt="${escapeHtml(piece.name)}" loading="lazy" decoding="async"></span>
        <span class="collection-product__meta"><span>${escapeHtml(piece.name)}</span>${Number.isFinite(piece.price) ? `<span class="collection-product__price">$${piece.price}</span>` : ''}</span>
        <span class="label collection-product__sub"><span>${escapeHtml(piece.look)}</span><span>${piece.action} &rarr;</span></span>
      </a>
    </li>`).join('');

  const filter = document.querySelector('[data-collection-filter]');
  const controlButtons = [...filter.querySelectorAll('button')];
  const count = filter.querySelector('[data-collection-count]');
  function selectCategory(category){
    let visible = 0;
    for (const card of grid.children){
      card.hidden = category !== 'All' && category !== card.dataset.category;
      if (!card.hidden) visible += 1;
    }
    controlButtons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.filter === category)));
    count.textContent = `${visible} ${visible === 1 ? 'piece' : 'pieces'}`;
  }
  controlButtons.forEach(button => button.addEventListener('click',() => selectCategory(button.dataset.filter)));
  selectCategory('All');

  document.querySelector('[data-collection-looks]').innerHTML = looks.map(look => `
    <li class="collection-look"><a href="${escapeHtml(look.href)}">
      <span class="collection-look__frame"><img src="${escapeHtml(look.image)}" alt="${escapeHtml(look.name)} full look" loading="lazy" decoding="async"></span>
      <span class="collection-look__name"><span>${escapeHtml(look.name)}</span><span aria-hidden="true">&nearr;</span></span>
    </a></li>`).join('');

  document.querySelector('[data-collection-explore]').innerHTML = Object.entries(chapters).filter(([key]) => key !== slug).map(([key,data]) => `
    <li><a href="${key}.html">
      <span class="collection-explore__frame"><img src="assets/collections/${data.cover}" width="1000" height="1000" alt="${data.name} collection" loading="lazy" decoding="async"></span>
      <span class="collection-explore__title"><span>${data.name}</span><span aria-hidden="true">&nearr;</span></span>
    </a></li>`).join('');
})();
