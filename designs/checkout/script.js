// Form Wizard logic — no console output to keep console clean
(function(){
  const form = document.getElementById('wizardForm');
  const steps = Array.from(form.querySelectorAll('.step'));
  const stepperItems = Array.from(document.querySelectorAll('.stepper__item'));
  const message = document.getElementById('message');
  let current = 0;

  function setStepAttributes(){
    steps.forEach((s, i)=>{
      const hidden = i !== current;
      if(hidden){
        s.setAttribute('hidden','');
      } else {
        s.removeAttribute('hidden');
      }
    });

    stepperItems.forEach((it, i)=>{
      it.classList.remove('active','completed');
      it.setAttribute('tabindex', i===current ? '0' : '-1');
      it.removeAttribute('aria-current');
      if(i < current) it.classList.add('completed');
      if(i === current){
        it.classList.add('active');
        it.setAttribute('aria-current','step');
      }
    });
  }

  function focusFirstField(){
    const visible = steps[current];
    const first = visible.querySelector('input,select,textarea,button');
    if(first) first.focus();
  }

  function showMessage(txt, success){
    message.textContent = txt || '';
    message.style.color = success ? 'var(--accent)' : 'var(--danger)';
  }

  function validateStep(i){
    // clear errors
    const errors = steps[i].querySelectorAll('.error');
    errors.forEach(e=>e.textContent='');

    let valid = true;
    const inputs = Array.from(steps[i].querySelectorAll('input,select'));
    inputs.forEach(el=>{
      if(el.hasAttribute('required')){
        if(!el.value.trim()){
          const id = 'err-' + (el.id || el.name || Math.random());
          const err = document.getElementById('err-'+(el.id||el.name));
          if(err) err.textContent = 'This field is required';
          el.classList.add('invalid');
          valid = false;
        } else {
          // additional simple formats
          if(el.type === 'email'){
            if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value)){
              const err = document.getElementById('err-'+el.id);
              if(err) err.textContent = 'Please enter a valid email';
              valid = false;
            }
          }
          if(el.id === 'phone'){
            if(el.value.trim().length < 7){
              const err = document.getElementById('err-phone');
              if(err) err.textContent = 'Please enter a valid phone';
              valid = false;
            }
          }
        }
      }
    });

    return valid;
  }

  function buildReview(){
    const out = [];
    const get = id => (document.getElementById(id) && document.getElementById(id).value) || '';
    out.push('<h3>Personal</h3>');
    out.push(`<div><strong>Name:</strong> ${escapeHtml(get('name'))}</div>`);
    out.push(`<div><strong>Email:</strong> ${escapeHtml(get('email'))}</div>`);
    out.push(`<div><strong>Phone:</strong> ${escapeHtml(get('phone'))}</div>`);
    out.push('<h3>Address</h3>');
    out.push(`<div>${escapeHtml(get('address1'))} ${escapeHtml(get('address2'))}</div>`);
    out.push(`<div>${escapeHtml(get('city'))} — ${escapeHtml(get('zip'))}</div>`);
    out.push('<h3>Preferences</h3>');
    const news = document.getElementById('news').checked ? 'Yes' : 'No';
    const updates = document.getElementById('updates').checked ? 'Yes' : 'No';
    out.push(`<div><strong>News:</strong> ${news}</div>`);
    out.push(`<div><strong>Updates:</strong> ${updates}</div>`);
    out.push(`<div><strong>Contact by:</strong> ${escapeHtml(get('contactPref'))}</div>`);

    const review = document.getElementById('review');
    review.innerHTML = out.join('');
  }

  function escapeHtml(str){
    return String(str)
      .replace(/&/g,'&amp;')
      .replace(/</g,'&lt;')
      .replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;')
      .replace(/'/g,'&#39;');
  }

  // button handlers
  form.addEventListener('click', function(e){
    const btn = e.target.closest('button');
    if(!btn) return;
    const action = btn.dataset.action;
    if(action === 'next'){
      if(validateStep(current)){
        current = Math.min(current+1, steps.length-1);
        if(current === steps.length-1) buildReview();
        setStepAttributes();
        focusFirstField();
        showMessage('');
      } else {
        showMessage('Please fix errors before continuing', false);
      }
    }
    if(action === 'back'){
      current = Math.max(current-1, 0);
      setStepAttributes();
      focusFirstField();
      showMessage('');
    }
  });

  // Stepper click: allow moving to completed steps but not forward into incomplete ones
  stepperItems.forEach((it, i)=>{
    it.addEventListener('click', ()=>{
      if(i <= current || i < getCompletedCount()+1){
        current = i;
        setStepAttributes();
        focusFirstField();
        if(current === steps.length-1) buildReview();
      }
    });
    it.addEventListener('keydown', (ev)=>{
      if(ev.key === 'Enter' || ev.key === ' '){
        ev.preventDefault();
        it.click();
      }
    });
  });

  function getCompletedCount(){
    // simple heuristic: validate earlier steps
    let count = 0;
    for(let i=0;i<steps.length;i++){
      if(i < current) count++;
    }
    return count;
  }

  // submit handler
  form.addEventListener('submit', function(ev){
    ev.preventDefault();
    if(!validateStep(current)){
      showMessage('Please fix errors before submitting', false);
      return;
    }
    buildReview();
    // emulate success
    showMessage('Thank you — your information has been submitted.', true);
    // disable inputs to prevent more edits
    Array.from(form.querySelectorAll('input,select,button')).forEach(el=>el.disabled = true);
  });

  // initial render
  setStepAttributes();
  focusFirstField();

  // small accessibility: move focus to error when user leaves invalid field
  form.addEventListener('blur', function(ev){
    const el = ev.target;
    if(el && el.hasAttribute('required') && el.value.trim() === ''){
      const err = document.getElementById('err-'+el.id);
      if(err) err.textContent = 'This field is required';
    }
  }, true);

})();
