(function(){
  'use strict';

  const chapters = {
    crosswalk:{name:'Crosswalk', cover:'crosswalk.webp', looks:['last-train','rooftop']},
    'after-hours':{name:'After Hours', cover:'after-hours.webp', looks:['afterparty','blue-hour']},
    'off-duty':{name:'Off Duty', cover:'off-duty.webp', looks:['neon-laundry','sunday-morning']}
  };
  const slug = document.body.dataset.collection;
  const chapter = chapters[slug];
  const looks = chapter.looks.map(window.AFTRCatalog.getLook);
  const products = looks.flatMap(look => look.pieces);

  if (slug === 'crosswalk'){
    products.unshift(...window.AFTRCatalog.getFilm());
  }

  function escapeHtml(value){
    return String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  }

  const grid = document.querySelector('[data-collection-products]');
  grid.innerHTML = products.map(piece => `
    <li class="collection-product${piece.film ? ' collection-product--film' : ''}" data-category="${piece.category}">
      <a href="${escapeHtml(piece.href)}">
        <span class="collection-product__photo"><img src="${escapeHtml(piece.editorialImg || piece.img)}" alt="${escapeHtml(piece.name)}" loading="lazy" decoding="async"></span>
        <span class="collection-product__meta"><span>${escapeHtml(piece.name)}</span>${Number.isFinite(piece.price) ? `<span class="collection-product__price">$${piece.price}</span>` : ''}</span>
        <span class="label collection-product__sub"><span>${escapeHtml(piece.look)}</span><span>View product &rarr;</span></span>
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
