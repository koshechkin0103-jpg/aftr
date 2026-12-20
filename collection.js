(function(){
  'use strict';

  const chapterLooks = {
    crosswalk:['last-train','rooftop'],
    'after-hours':['afterparty','blue-hour'],
    'off-duty':['neon-laundry','sunday-morning']
  };
  const slug = document.body.dataset.collection;
  const looks = chapterLooks[slug].map(window.AFTRCatalog.getLook);
  const products = looks.flatMap(look => look.pieces);
  const forwardArrow = '<svg class="aftr-arrow" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1.2 10.8 10.4 1.6M2.6 1.2h8.2v8.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

  if (slug === 'crosswalk'){
    products.unshift(...window.AFTRCatalog.getFilm());
  }

  function escapeHtml(value){
    return String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  }

  const grid = document.querySelector('[data-collection-products]');
  grid.innerHTML = products.map(piece => `
    <li class="collection-product" data-category="${piece.category}">
      <a href="${escapeHtml(piece.href)}">
        <span class="collection-product__photo"><img src="assets/products/${piece.key === 'crew' ? 'heavy-knit-crew' : escapeHtml(piece.key)}/front-cutout.webp" alt="${escapeHtml(piece.name)}" loading="lazy" decoding="async"></span>
        <span class="collection-product__meta">
          <span class="label collection-product__look">${escapeHtml(piece.look)}</span>
          <span class="collection-product__name">${escapeHtml(piece.name)}</span>
          <span class="collection-product__sub">${Number.isFinite(piece.price) ? `<span class="collection-product__price">$${piece.price}</span>` : ''}<span class="label collection-product__action">View product ${forwardArrow}</span></span>
        </span>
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
      <span class="collection-look__name"><span>${escapeHtml(look.name)}</span>${forwardArrow}</span>
    </a></li>`).join('');

})();
