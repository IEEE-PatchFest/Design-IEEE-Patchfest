/* Simple checkout flow logic
   - Manages steps, validation, cart operations, and summary updates
*/
document.addEventListener('DOMContentLoaded', ()=>{
  const state = {
    step: 1,
    cart: [
      {id:1,name:'Wireless Headphones Pro',price:299.99,qty:1, imgAlt:'Yellow headphones'},
      {id:2,name:'Smart Watch Series 5',price:399.99,qty:1, imgAlt:'Silver smartwatch'},
      {id:3,name:'Portable Charger 20000mAh',price:49.99,qty:1, imgAlt:'Green portable charger'}
    ],
    shipping:{delivery:'standard'},
    payment:{method:'card',card:{number:'',name:'',expiry:'',cvv:''}},
    customer:{fullname:'',phone:'',email:'',address:'',city:'',state:'',zip:'',country:'United States'}
  };

  const steps = [1,2,3,4];
  const cartList = document.getElementById('cartList');
  const progressList = document.getElementById('progressList');
  const toast = document.getElementById('toast');

  function renderCart(){
    cartList.innerHTML = '';
    state.cart.forEach(item=>{
      const li = document.createElement('li'); li.className='cart-item';
      li.innerHTML = `
        <div class="thumb" aria-hidden>IMG</div>
        <div class="item-body">
          <div class="item-name">${escapeHtml(item.name)}</div>
          <div class="muted">$${item.price.toFixed(2)}</div>
        </div>
        <div class="qty">
          <button aria-label="Decrease quantity" data-id="${item.id}" class="dec">−</button>
          <div aria-live="polite">${item.qty}</div>
          <button aria-label="Increase quantity" data-id="${item.id}" class="inc">+</button>
        </div>
        <button class="remove" aria-label="Remove item" data-id="${item.id}">🗑</button>
      `;
      cartList.appendChild(li);
    });
    cartList.querySelectorAll('.inc').forEach(b=>b.addEventListener('click',e=>changeQty(e.target.dataset.id,1)));
    cartList.querySelectorAll('.dec').forEach(b=>b.addEventListener('click',e=>changeQty(e.target.dataset.id,-1)));
    cartList.querySelectorAll('.remove').forEach(b=>b.addEventListener('click',e=>removeItem(e.target.dataset.id)));
    updateSummary();
  }

  function changeQty(id,delta){
    const item = state.cart.find(i=>i.id==id); if(!item) return;
    item.qty = Math.max(1,item.qty + delta);
    renderCart();
  }
  function removeItem(id){ state.cart = state.cart.filter(i=>i.id!=id); renderCart(); }

  function updateSummary(){
    const sub = state.cart.reduce((s,i)=>s + i.price * i.qty,0);
    const shippingFee = state.shipping.delivery==='express'?15.99:5.99;
    const tax = Math.round(sub * 0.08 * 100)/100;
    const total = (sub + shippingFee + tax);
    document.getElementById('sum-sub').textContent = `$${sub.toFixed(2)}`;
    document.getElementById('sum-shipping').textContent = `$${shippingFee.toFixed(2)}`;
    document.getElementById('sum-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('sum-total').textContent = `$${total.toFixed(2)}`;
  }

  function showStep(n){
    state.step = n;
    document.querySelectorAll('.step-panel').forEach(p=>p.classList.add('hidden'));
    const panel = document.querySelector(`#step-${n}`);
    if(panel) panel.classList.remove('hidden');
    // update progress
    document.querySelectorAll('.progress .step').forEach(el=>{
      const s = Number(el.dataset.step);
      el.classList.toggle('active', s===n);
      el.classList.toggle('completed', s<n);
      el.setAttribute('aria-current', s===n? 'step':'false');
    });
    // focus first input in panel
    setTimeout(()=>{
      const first = document.querySelector(`#step-${n} input, #step-${n} select, #step-${n} button`);
      if(first) first.focus();
    },120);
  }

  // Basic validation for each step
  function validateStep(n){
    clearErrors(n);
    if(n===1){ if(state.cart.length===0){ showToast('Your cart is empty.'); return false;} return true; }
    if(n===2){
      const fields = ['fullname','phone','email','address','city','zip'];
      let ok=true;
      fields.forEach(id=>{
        const el = document.getElementById(id);
        if(!el) return;
        if(el.required && !el.value.trim()){
          showError(el,'Please fill out this field'); ok=false;
        }
        // simple email/phone checks
        if(id==='email' && el.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value)){
          showError(el,'Please enter a valid email address'); ok=false;
        }
        if(id==='phone' && el.value && !/^\+?[0-9\s\-()]{7,20}$/.test(el.value)){
          showError(el,'Please enter a valid phone number'); ok=false;
        }
        if(id==='zip' && el.value && !/^[0-9A-Za-z\-\s]{3,10}$/.test(el.value)){
          showError(el,'Please enter a valid ZIP code'); ok=false;
        }
      });
      if(ok){ // persist customer info
        ['fullname','phone','email','address','city','state','zip','country'].forEach(k=>{
          const el = document.getElementById(k); if(el) state.customer[k]=el.value.trim();
        });
        // delivery option
        const del = document.querySelector('input[name="delivery"]:checked'); if(del) state.shipping.delivery = del.value;
      }
      return ok;
    }
    if(n===3){
      const method = document.querySelector('input[name="paymethod"]:checked').value; state.payment.method = method;
      if(method==='card'){
        const cardNumber = document.getElementById('cardNumber');
        const cardName = document.getElementById('cardName');
        const expiry = document.getElementById('expiry');
        const cvv = document.getElementById('cvv');
        let ok=true;
        if(!cardNumber.value.trim()){ showError(cardNumber,'Card number required'); ok=false; }
        if(!cardName.value.trim()){ showError(cardName,'Name on card required'); ok=false; }
        if(!expiry.value.trim()){ showError(expiry,'Expiry required'); ok=false; }
        if(!cvv.value.trim()){ showError(cvv,'CVV required'); ok=false; }
        if(ok){ state.payment.card = {number:cardNumber.value,name:cardName.value,expiry:expiry.value,cvv:cvv.value}; }
        return ok;
      }
      return true; // paypal/upI don't need extra data here
    }
    return true;
  }

  function clearErrors(n){
    document.querySelectorAll(`#step-${n} .error`).forEach(e=>e.textContent='');
  }
  function showError(el,msg){
    const p = el.closest('.form-field'); if(p){ const err = p.querySelector('.error'); if(err) err.textContent=msg; }
  }

  // navigation handlers
  document.querySelectorAll('[data-action]').forEach(btn=>btn.addEventListener('click',function(e){
    const action = this.dataset.action;
    if(action==='to-shipping'){ if(!validateStep(1)) return; showStep(2); }
    if(action==='to-payment'){ if(!validateStep(2)) return; showStep(3); }
    if(action==='to-review'){ if(!validateStep(3)) return; prepareReview(); showStep(4); }
    if(action==='back-to-cart'){ showStep(1); }
    if(action==='back-to-shipping'){ showStep(2); }
    if(action==='back-to-payment'){ showStep(3); }
  }));

  // payment method toggle: hide/show card fields
  document.querySelectorAll('input[name="paymethod"]').forEach(r=>r.addEventListener('change',()=>{
    const v = document.querySelector('input[name="paymethod"]:checked').value;
    document.getElementById('cardFields').style.display = v==='card' ? 'block' : 'none';
  }));

  document.getElementById('placeOrder').addEventListener('click',()=>{
    showToast('Placing your order...');
    setTimeout(()=>{
      showToast('Order placed! Thank you.',5000);
      // show confirmation screen (simple)
      document.getElementById('orderPreview').innerHTML = '<div class="card">\n  <h3>Thank you!</h3>\n  <p>Your order number is <strong>#' + Math.floor(Math.random()*900000+100000) + '</strong>.</p>\n</div>';
      // mark all steps completed
      document.querySelectorAll('.progress .step').forEach(el=>el.classList.add('completed'));
    },900);
  });

  function prepareReview(){
    const preview = document.getElementById('orderPreview'); preview.innerHTML = '';
    // items
    const itemsCard = document.createElement('div'); itemsCard.className='card';
    itemsCard.innerHTML = '<h4>Order Items</h4>';
    const ul = document.createElement('ul'); ul.style.listStyle='none'; ul.style.padding='0';
    state.cart.forEach(i=>{ const li=document.createElement('li'); li.style.padding='8px 0'; li.innerHTML = `${escapeHtml(i.name)} <span class="muted">Qty: ${i.qty}</span><span style="float:right">$${(i.price*i.qty).toFixed(2)}</span>`; ul.appendChild(li); });
    itemsCard.appendChild(ul);
    preview.appendChild(itemsCard);

    // shipping
    const shipCard = document.createElement('div'); shipCard.className='card'; shipCard.style.marginTop='12px';
    shipCard.innerHTML = `<h4>Shipping Information</h4>
      <div>${escapeHtml(state.customer.fullname)}</div>
      <div class="muted">${escapeHtml(state.customer.email)} · ${escapeHtml(state.customer.phone)}</div>
      <div style="margin-top:8px">${escapeHtml(state.customer.address)}<br>${escapeHtml(state.customer.city)}, ${escapeHtml(state.customer.state)} ${escapeHtml(state.customer.zip)}<br>${escapeHtml(state.customer.country)}</div>
      <div class="muted">Delivery: ${escapeHtml(state.shipping.delivery)}</div>`;
    preview.appendChild(shipCard);

    const payCard = document.createElement('div'); payCard.className='card'; payCard.style.marginTop='12px';
    payCard.innerHTML = `<h4>Payment Method</h4><div class="muted">${escapeHtml(state.payment.method.toUpperCase())}</div>`;
    preview.appendChild(payCard);
  }

  // small utilities
  function showToast(msg,timeout=1800){ toast.textContent = msg; toast.classList.add('show'); clearTimeout(toast._t); if(timeout>0) toast._t=setTimeout(()=>toast.classList.remove('show'),timeout); }
  function escapeHtml(s){ return String(s).replace(/[&<>]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])); }

  // init
  renderCart(); showStep(1);
});
