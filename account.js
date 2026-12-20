(function(){
  'use strict';
  const sessionKey = 'aftr-demo-account-v1';
  const orders = window.AFTRDemoOrders;
  const login = document.querySelector('[data-account-login]');
  const dashboard = document.querySelector('[data-account-dashboard]');
  const list = document.querySelector('[data-account-orders]');
  const empty = document.querySelector('[data-account-empty]');
  const currency = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2});
  let signedIn = false;
  try { signedIn = sessionStorage.getItem(sessionKey) === 'signed-in'; } catch (error){}

  function element(tag,className,text){
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function orderCard(order){
    const card = element('li','account-order');
    const head = element('div','account-order__head');
    const identity = element('div');
    const date = new Date(order.createdAt);
    identity.append(element('p','account-order__id',order.id),element('p','account-order__date',Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat('en-US',{dateStyle:'medium'}).format(date) : '—'));
    head.append(identity,element('span','label account-order__status','Demo confirmed'));
    const photos = element('div','account-order__items');
    for (const item of order.items.slice(0,3)){
      const img = document.createElement('img');
      const known = window.AFTRCatalog.getProduct(item.key);
      img.src = known ? 'assets/products/' + (item.key === 'crew' ? 'heavy-knit-crew' : item.key) + '/front-cutout.webp' : item.img || '';
      img.alt = item.name;
      photos.append(img);
    }
    const count = order.items.reduce((sum,item) => sum + item.qty,0);
    photos.append(element('span','account-order__more',count + (count === 1 ? ' piece' : ' pieces')));
    const bottom = element('div','account-order__bottom');
    const more = element('a','label account-link','View order');
    more.href = 'order-confirmation.html?order=' + encodeURIComponent(order.id);
    more.insertAdjacentHTML('beforeend',' <svg class="aftr-arrow" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1.2 10.8 10.4 1.6M2.6 1.2h8.2v8.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>');
    bottom.append(element('strong','account-order__total',currency.format(order.total)),more);
    card.append(head,photos,bottom);
    return card;
  }

  function render(){
    login.hidden = signedIn;
    dashboard.hidden = !signedIn;
    if (!signedIn) return;
    orders.recoverLatest();
    const history = orders.list();
    document.querySelector('[data-account-count]').textContent = history.length;
    document.querySelector('[data-account-history-count]').textContent = history.length + (history.length === 1 ? ' order' : ' orders');
    empty.hidden = Boolean(history.length);
    list.replaceChildren(...history.map(orderCard));
  }

  document.querySelector('[data-account-sign-in]').addEventListener('click', () => {
    signedIn = true;
    try { sessionStorage.setItem(sessionKey,'signed-in'); } catch (error){}
    render();
    document.querySelector('#account-title').focus({preventScroll:true});
  });
  document.querySelector('[data-account-sign-out]').addEventListener('click', () => {
    signedIn = false;
    try { sessionStorage.removeItem(sessionKey); } catch (error){}
    render();
    document.querySelector('[data-account-sign-in]').focus({preventScroll:true});
  });
  window.addEventListener('storage',render);
  window.addEventListener('pageshow',event => {
    if (event.persisted){
      try { signedIn = sessionStorage.getItem(sessionKey) === 'signed-in'; } catch (error){}
      render();
    }
  });
  render();
})();
