(function(){
  'use strict';
  const bag = window.AFTRBag;
  const catalog = window.AFTRCatalog;
  const receiptKey = 'aftr-demo-order-v1';
  const currency = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2});
  const shippingMethods = {
    standard:{label:'Standard delivery',estimate:'5–7 business days',price:12},
    express:{label:'Express delivery',estimate:'2–3 business days',price:25}
  };
  const paymentMethods = {
    card:'Credit or debit card',
    paypal:'PayPal',
    'apple-pay':'Apple Pay'
  };

  function element(tag,className,text){
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderItems(list,items){
    list.replaceChildren(...items.map(item => {
      const product = catalog.getProduct(item.key);
      const row = element('li','checkout-item');
      const photo = document.createElement('img');
      photo.src = product ? 'assets/products/' + (item.key === 'crew' ? 'heavy-knit-crew' : item.key) + '/front-cutout.webp' : item.img || '';
      photo.alt = '';
      const details = element('div');
      const name = element(product ? 'a' : 'span','checkout-item__name',item.name);
      if (product) name.href = product.href;
      const meta = element('p','checkout-item__meta',(item.size || 'One size') + ' · Qty ' + item.qty);
      const amount = element('span','checkout-item__amount',currency.format(item.price * item.qty));
      details.append(name,meta);
      row.append(photo,details,amount);
      return row;
    }));
  }

  function countLabel(items){
    const count = items.reduce((sum,item) => sum + item.qty, 0);
    return count + (count === 1 ? ' piece' : ' pieces');
  }

  function subtotalFor(items){
    return items.reduce((sum,item) => sum + item.price * item.qty, 0);
  }

  function initCheckout(){
    const form = document.querySelector('[data-checkout-form]');
    const empty = document.querySelector('[data-checkout-empty]');
    const list = document.querySelector('[data-checkout-items]');
    const submit = document.querySelector('[data-checkout-submit]');
    const review = document.querySelector('#checkout-review');
    const confirm = document.querySelector('[data-review-confirm]');
    const reviewError = document.querySelector('[data-review-error]');
    const checkoutError = document.querySelector('[data-checkout-error]');
    let items = [];
    let pendingOrder = null;

    const selectedShipping = () => shippingMethods[form.querySelector('[name="shipping"]:checked').value];
    const selectedPayment = () => paymentMethods[form.querySelector('[name="payment"]:checked').value];

    function updateTotals(){
      const subtotal = subtotalFor(items);
      const shipping = selectedShipping().price;
      const total = subtotal + shipping;
      document.querySelector('[data-checkout-mobile-total]').textContent = items.length ? countLabel(items) + ' · ' + currency.format(total) : '';
      document.querySelector('[data-checkout-subtotal]').textContent = currency.format(subtotal);
      document.querySelector('[data-checkout-shipping]').textContent = currency.format(shipping);
      document.querySelector('[data-checkout-total]').textContent = currency.format(total);
    }

    function renderSummary(){
      items = bag.getItems();
      document.querySelector('[data-checkout-count]').textContent = countLabel(items);
      form.hidden = !items.length;
      empty.hidden = Boolean(items.length);
      submit.disabled = !items.length;
      renderItems(list,items);
      updateTotals();
      if (review.open) review.close();
    }

    const value = id => document.getElementById(id).value.trim();
    form.addEventListener('change', event => {
      if (event.target.name === 'shipping') updateTotals();
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!items.length || !form.reportValidity()) return;
      const shipping = selectedShipping();
      const payment = selectedPayment();
      const subtotal = subtotalFor(items);
      const total = subtotal + shipping.price;
      const contact = [value('checkout-first-name'),value('checkout-last-name')].join(' ');
      const address = ['checkout-address','checkout-apartment','checkout-city','checkout-region','checkout-postal','checkout-country'].map(value).filter(Boolean).join(', ');
      pendingOrder = {
        items:items.map(({key,name,size,price,qty,img}) => ({key,name,size,price,qty,img})),
        shipping,payment,subtotal,total
      };
      document.querySelector('[data-review-contact]').textContent = [contact,value('checkout-email'),value('checkout-phone')].filter(Boolean).join(' · ');
      document.querySelector('[data-review-address]').textContent = address;
      document.querySelector('[data-review-shipping]').textContent = shipping.label + ' · ' + currency.format(shipping.price);
      document.querySelector('[data-review-payment]').textContent = payment;
      document.querySelector('[data-review-total]').textContent = currency.format(total);
      checkoutError.hidden = true;
      reviewError.hidden = true;
      confirm.disabled = false;
      review.showModal();
    });

    confirm.addEventListener('click', () => {
      if (!pendingOrder || confirm.disabled) return;
      confirm.disabled = true;
      const order = Object.assign({},pendingOrder,{
        id:'AFTR-' + (window.crypto.randomUUID ? window.crypto.randomUUID().slice(0,8).toUpperCase() : Date.now().toString(36).toUpperCase()),
        createdAt:new Date().toISOString()
      });
      let previousReceipt;
      try {
        previousReceipt = sessionStorage.getItem(receiptKey);
        // Store only the cart and demo methods, never contact or address fields.
        sessionStorage.setItem(receiptKey,JSON.stringify(order));
      } catch (error){
        reviewError.textContent = 'The demo confirmation could not be saved. Your bag is intact.';
        reviewError.hidden = false;
        confirm.disabled = false;
        return;
      }
      if (!bag.clearIfUnchanged(order.items)){
        try {
          if (previousReceipt === null) sessionStorage.removeItem(receiptKey);
          else sessionStorage.setItem(receiptKey,previousReceipt);
        } catch (error){}
        const error = review.open ? reviewError : checkoutError;
        error.textContent = 'Your bag could not be finalized. Review its contents and try again.';
        error.hidden = false;
        confirm.disabled = false;
        return;
      }
      location.assign('order-confirmation.html');
    });

    document.querySelector('[data-review-close]').addEventListener('click', () => review.close());
    window.addEventListener('aftr:bag-change',renderSummary);
    renderSummary();
  }

  function initConfirmation(){
    const content = document.querySelector('[data-confirmation-order]');
    const empty = document.querySelector('[data-confirmation-empty]');
    let order;
    try { order = JSON.parse(sessionStorage.getItem(receiptKey) || 'null'); }
    catch (error){ order = null; }
    const valid = order && typeof order.id === 'string' && Number.isFinite(order.subtotal) && Number.isFinite(order.total)
      && order.shipping && Number.isFinite(order.shipping.price) && typeof order.shipping.label === 'string'
      && typeof order.payment === 'string' && Array.isArray(order.items) && order.items.length
      && order.items.every(item => item && typeof item.key === 'string' && typeof item.name === 'string' && Number.isFinite(item.price) && Number.isFinite(item.qty));
    content.hidden = !valid;
    empty.hidden = Boolean(valid);
    if (!valid) return;
    document.querySelector('[data-confirmation-id]').textContent = order.id;
    const date = new Date(order.createdAt);
    document.querySelector('[data-confirmation-date]').textContent = Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat('en-US',{dateStyle:'medium'}).format(date) : '—';
    document.querySelector('[data-confirmation-shipping]').textContent = order.shipping.label;
    document.querySelector('[data-confirmation-estimate]').textContent = order.shipping.estimate;
    document.querySelector('[data-confirmation-payment]').textContent = order.payment;
    document.querySelector('[data-confirmation-count]').textContent = countLabel(order.items);
    document.querySelector('[data-confirmation-subtotal]').textContent = currency.format(order.subtotal);
    document.querySelector('[data-confirmation-shipping-price]').textContent = currency.format(order.shipping.price);
    document.querySelector('[data-confirmation-total]').textContent = currency.format(order.total);
    renderItems(document.querySelector('[data-confirmation-items]'),order.items);
  }

  if (document.body.classList.contains('confirmation-page')) initConfirmation();
  else initCheckout();
})();
