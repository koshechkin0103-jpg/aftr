(function(){
  'use strict';
  const bag = window.AFTRBag;
  const catalog = window.AFTRCatalog;
  const form = document.querySelector('[data-checkout-form]');
  const empty = document.querySelector('[data-checkout-empty]');
  const list = document.querySelector('[data-checkout-items]');
  const submit = document.querySelector('[data-checkout-submit]');
  const review = document.querySelector('#checkout-review');
  const currency = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2});
  let items = [];
  let subtotal = 0;

  function element(tag,className,text){
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderSummary(){
    items = bag.getItems();
    subtotal = items.reduce((sum,item) => sum + item.price * item.qty, 0);
    const count = items.reduce((sum,item) => sum + item.qty, 0);
    const countText = `${count} ${count === 1 ? 'piece' : 'pieces'}`;
    document.querySelector('[data-checkout-count]').textContent = countText;
    document.querySelector('[data-checkout-mobile-total]').textContent = count ? `${countText} · ${currency.format(subtotal)}` : '';
    document.querySelector('[data-checkout-subtotal]').textContent = currency.format(subtotal);
    document.querySelector('[data-checkout-total]').textContent = currency.format(subtotal);
    form.hidden = !items.length;
    empty.hidden = Boolean(items.length);
    submit.disabled = !items.length;
    list.replaceChildren(...items.map(item => {
      const product = catalog.getProduct(item.key);
      const row = element('li','checkout-item');
      const photo = document.createElement('img');
      photo.src = product ? `assets/products/${item.key === 'crew' ? 'heavy-knit-crew' : item.key}/front-cutout.webp` : item.img || '';
      photo.alt = '';
      const details = element('div');
      const name = element(product ? 'a' : 'span','checkout-item__name',item.name);
      if (product) name.href = product.href;
      const meta = element('p','checkout-item__meta',`${item.size || 'One size'} · Qty ${item.qty}`);
      const amount = element('span','checkout-item__amount',currency.format(item.price * item.qty));
      details.append(name,meta);
      row.append(photo,details,amount);
      return row;
    }));
    if (review.open) review.close();
  }

  const value = id => document.getElementById(id).value.trim();
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!items.length || !form.reportValidity()) return;
    const contact = [value('checkout-first-name'),value('checkout-last-name')].join(' ');
    const address = ['checkout-address','checkout-apartment','checkout-city','checkout-region','checkout-postal','checkout-country'].map(value).filter(Boolean).join(', ');
    document.querySelector('[data-review-contact]').textContent = [contact,value('checkout-email'),value('checkout-phone')].filter(Boolean).join(' · ');
    document.querySelector('[data-review-address]').textContent = address;
    document.querySelector('[data-review-total]').textContent = currency.format(subtotal);
    review.showModal();
  });
  document.querySelector('[data-review-close]').addEventListener('click', () => review.close());
  window.addEventListener('aftr:bag-change',renderSummary);
  renderSummary();
})();
