(function(){
  'use strict';
  const receiptKey = 'aftr-demo-order-v1';
  const historyKey = 'aftr-demo-orders-v1';

  function normalize(order){
    if (!order || typeof order.id !== 'string' || !Number.isFinite(order.subtotal) || !Number.isFinite(order.total)
      || !order.shipping || !Number.isFinite(order.shipping.price) || typeof order.shipping.label !== 'string'
      || typeof order.payment !== 'string' || !Array.isArray(order.items) || !order.items.length
      || !order.items.every(item => item && typeof item.key === 'string' && typeof item.name === 'string'
        && Number.isFinite(item.price) && Number.isFinite(item.qty) && item.qty > 0)) return null;
    return {
      id:order.id, createdAt:order.createdAt,
      items:order.items.map(({key,name,size,price,qty,img}) => ({key,name,size,price,qty,img})),
      shipping:{label:order.shipping.label, price:order.shipping.price, estimate:order.shipping.estimate || ''},
      payment:order.payment, subtotal:order.subtotal, total:order.total
    };
  }

  function latest(){
    try { return normalize(JSON.parse(sessionStorage.getItem(receiptKey) || 'null')); }
    catch (error){ return null; }
  }

  function stored(){
    try {
      const history = JSON.parse(localStorage.getItem(historyKey) || '[]');
      return Array.isArray(history) ? history.map(normalize).filter(Boolean) : [];
    } catch (error){ return []; }
  }

  function list(){
    const history = stored();
    const receipt = latest();
    if (receipt && !history.some(order => order.id === receipt.id)) history.push(receipt);
    return history.sort((a,b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
  }

  function record(order){
    const normalized = normalize(order);
    if (!normalized) throw new Error('Invalid demo order');
    const history = list().filter(item => item.id !== normalized.id);
    localStorage.setItem(historyKey,JSON.stringify([normalized,...history]));
  }

  function remove(id){
    localStorage.setItem(historyKey,JSON.stringify(stored().filter(order => order.id !== id)));
  }

  function recoverLatest(){
    const receipt = latest();
    if (receipt && !stored().some(order => order.id === receipt.id)){
      try { record(receipt); } catch (error){}
    }
  }

  window.AFTRDemoOrders = {latest,list,record,remove,recoverLatest,get:id => list().find(order => order.id === id) || null};
})();
