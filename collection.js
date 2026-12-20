(function(){
  'use strict';

  const chapterLooks = {
    crosswalk:['last-train','rooftop'],
    'after-hours':['afterparty','blue-hour'],
    'off-duty':['neon-laundry','sunday-morning']
  };
  const chapterNames = {crosswalk:'Crosswalk','after-hours':'After Hours','off-duty':'Off Duty'};
  const productTypes = {
    knitwear:['crew','midnight-merino'],
    tops:['tee','rib-tank','fog-cotton-tee','cutout-tank'],
    outerwear:['slate-wool-jacket','graphite-blazer'],
    trousers:['denim-1','silk-02','pleated-wool-trousers','dove-wool-trousers','raisin-silk-trousers','wash-jeans'],
    skirts:['wrap-midi-skirt'],
    bags:['oxblood-bag','midnight-handle-bag','espresso-briefcase','clear-tote'],
    headwear:['sage-cap','bucket-hat'],
    eyewear:['clear-shield'],
    jewellery:['brushed-silver-cuff']
  };
  const catalog = window.AFTRCatalog;
  const shop = document.body.classList.contains('shop-page');
  const slug = document.body.dataset.collection;
  const looks = shop ? [] : chapterLooks[slug].map(catalog.getLook);
  function collectionPieces(chapter,chapterLooksList){
    const pieces = chapterLooksList.flatMap(look => look.pieces);
    if (chapter === 'crosswalk') pieces.unshift(...catalog.getFilm());
    return pieces.map(piece => Object.assign({},piece,{collection:chapter}));
  }
  const products = shop
    ? Object.keys(chapterLooks).flatMap(chapter => collectionPieces(chapter,chapterLooks[chapter].map(catalog.getLook)))
    : collectionPieces(slug,looks);
  const forwardArrow = '<svg class="aftr-arrow" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1.2 10.8 10.4 1.6M2.6 1.2h8.2v8.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

  function escapeHtml(value){
    return String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  }

  const grid = document.querySelector('[data-collection-products]');
  grid.innerHTML = products.map(piece => `
    <li class="collection-product" data-category="${piece.category}" data-collection="${piece.collection}" data-product-type="${Object.keys(productTypes).find(type => productTypes[type].includes(piece.key)) || piece.category.toLowerCase()}">
      <a href="${escapeHtml(piece.href)}">
        <span class="collection-product__photo"><img src="assets/products/${piece.key === 'crew' ? 'heavy-knit-crew' : escapeHtml(piece.key)}/front-cutout.webp" alt="${escapeHtml(piece.name)}" loading="lazy" decoding="async"></span>
        <span class="collection-product__meta">
          <span class="label collection-product__look">${escapeHtml(shop ? chapterNames[piece.collection] : piece.look)}</span>
          <span class="collection-product__name">${escapeHtml(piece.name)}</span>
          <span class="collection-product__sub">${Number.isFinite(piece.price) ? `<span class="collection-product__price">$${piece.price}</span>` : ''}<span class="label collection-product__action">View product ${forwardArrow}</span></span>
        </span>
      </a>
    </li>`).join('');

  if (shop){
    const collectionSelect = document.querySelector('[data-shop-collection]');
    const categorySelect = document.querySelector('[data-shop-category]');
    const count = document.querySelector('[data-shop-count]');
    const empty = document.querySelector('[data-shop-empty]');
    const resetButtons = document.querySelectorAll('[data-shop-reset]');
    const params = new URLSearchParams(location.search);
    function restoreSelection(select,key){
      const value = params.get(key) || 'all';
      select.value = [...select.options].some(option => option.value === value) ? value : 'all';
    }
    restoreSelection(collectionSelect,'collection');
    restoreSelection(categorySelect,'category');
    function filterShop(){
      const collection = collectionSelect.value;
      const category = categorySelect.value;
      let visible = 0;
      for (const card of grid.children){
        const collectionMatches = collection === 'all' || collection === card.dataset.collection;
        const categoryMatches = category === 'all' || category === card.dataset.category.toLowerCase() || category === card.dataset.productType;
        card.hidden = !(collectionMatches && categoryMatches);
        if (!card.hidden) visible += 1;
      }
      count.textContent = `${visible} ${visible === 1 ? 'piece' : 'pieces'}`;
      empty.hidden = Boolean(visible);
      resetButtons[0].disabled = collection === 'all' && category === 'all';
      const url = new URL(location.href);
      for (const [key,value] of [['collection',collection],['category',category]]){
        if (value === 'all') url.searchParams.delete(key);
        else url.searchParams.set(key,value);
      }
      history.replaceState(null,'',url);
    }
    collectionSelect.addEventListener('change',filterShop);
    categorySelect.addEventListener('change',filterShop);
    resetButtons.forEach(button => button.addEventListener('click',() => {
      collectionSelect.value = 'all';
      categorySelect.value = 'all';
      filterShop();
    }));
    filterShop();
    return;
  }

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
      <span class="collection-look__name"><span>${escapeHtml(look.name)}</span>${forwardArrow}</span>
    </a></li>`).join('');

})();
