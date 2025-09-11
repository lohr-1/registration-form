document.addEventListener('DOMContentLoaded', () => {
  // Máscara de telefone: (DD) 9XXXX-XXXX
  const tel = document.getElementById('tel');
  if (tel) {
    tel.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 11);
      if (v.length >= 1) v = v.replace(/^(\d{0,2})/, '($1');
      if (v.length >= 3) v = v.replace(/^\((\d{2})(\d{0,1})/, '($1) $2');
      if (v.length >= 7) v = v.replace(/^\((\d{2})\) (\d{1})(\d{0,4})/, '($1) $2$3');
      if (v.length >= 11) v = v.replace(/^\((\d{2})\) (\d{1}\d{4})(\d{0,4}).*/, '($1) $2-$3');
      e.target.value = v;
    });
  }

  // Toggle olho (mostrar/ocultar senha)
  document.querySelectorAll('.toggle').forEach((btn) => {
    const input = btn.closest('.input-wrap')?.querySelector('input');
    if (!input) return;
    btn.addEventListener('click', () => {
      const showing = input.type === 'password';
      input.type = showing ? 'text' : 'password';
      btn.classList.toggle('show', showing);
      btn.setAttribute('aria-label', showing ? 'Hide password' : 'Show password');
    });
  });

  // Medidor simples por tamanho
  const senha = document.getElementById('senha');
  const meter = document.querySelector('.pw-meter');
  if (senha && meter) {
    const bar = meter.querySelector('.bar');
    const label = meter.querySelector('.label');

    const updateMeter = () => {
      const len = senha.value.length;
      let pct = 0, txt = 'Password strength';
      meter.classList.remove('pw-weak', 'pw-medium', 'pw-strong');

      if (len === 0) {
        pct = 0;
      } else if (len < 8) {
        pct = 33; txt = 'Weak';   meter.classList.add('pw-weak');
      } else if (len < 12) {
        pct = 66; txt = 'Medium'; meter.classList.add('pw-medium');
      } else {
        pct = 100; txt = 'Strong'; meter.classList.add('pw-strong');
      }
      bar.style.setProperty('--w', pct + '%');
      label.textContent = txt;
    };

    updateMeter();
    senha.addEventListener('input', updateMeter);
  }

  // ====== Validações ======
  const form = document.getElementById('form');
  const el = {
    nome:  document.getElementById('nome'),
    email: document.getElementById('email'),
    tel:   document.getElementById('tel'),
    senha: document.getElementById('senha'),
    conf:  document.getElementById('conf')
  };
  const msg = {
    required: 'This field is required.',
    nome:  'Enter your first and last name. Letters and spaces only.',
    email: 'Enter a valid email address (e.g., user@example.com).',
    tel:   'Use the format: (11) 91234-5678.',
    senha: '8–16 chars, at least 1 uppercase, 1 lowercase, 1 number and 1 special.',
    conf:  'Passwords must match.'
  };
  const getErr = (i) => i.closest('.field').querySelector('.error');
  const setState = (i, ok, text='') => {
    i.classList.toggle('is-invalid', !ok);
    i.classList.toggle('is-valid', ok);
    i.closest('.field').classList.toggle('invalid', !ok);
    const e = getErr(i); if (e) e.textContent = ok ? '' : text;
    return ok;
  };
  const normalizeName = (v) => v.replace(/\s+/g, ' ').trim();
  function validateByPattern(input, message){
    input.setCustomValidity('');
    let v = input.value;
    if (input === el.nome) { v = normalizeName(v); if (input.value !== v) input.value = v; }
    if (!v) { input.setCustomValidity(msg.required); return setState(input, false, msg.required); }
    const p = input.getAttribute('pattern');
    if (p && !(new RegExp(p).test(v))) { input.setCustomValidity(message); return setState(input, false, message); }
    return setState(input, true);
  }
  const validateNome  = () => validateByPattern(el.nome,  msg.nome);
  const validateEmail = () => validateByPattern(el.email, msg.email);
  const validateTel   = () => validateByPattern(el.tel,   msg.tel);
  const validateSenha = () => validateByPattern(el.senha, msg.senha);
  function validateConf(){
    el.conf.setCustomValidity('');
    if (!el.conf.value) { el.conf.setCustomValidity(msg.required); return setState(el.conf, false, msg.required); }
    if (el.conf.value !== el.senha.value) { el.conf.setCustomValidity(msg.conf); return setState(el.conf, false, msg.conf); }
    return setState(el.conf, true);
  }

  el.nome.addEventListener('input',  () => { validateNome();  el.nome.reportValidity(); });
  el.email.addEventListener('input', () => { validateEmail(); el.email.reportValidity(); });
  el.tel.addEventListener('input',   () => { validateTel();   el.tel.reportValidity(); });
  el.senha.addEventListener('input', () => { validateSenha(); el.senha.reportValidity(); validateConf(); });
  el.conf.addEventListener('input',  () => { validateConf();  el.conf.reportValidity(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = validateNome() && validateEmail() && validateTel() && validateSenha() && validateConf();
    if (ok) form.submit();
    else ( [el.nome, el.email, el.tel, el.senha, el.conf].find(i => !i.checkValidity()) )?.reportValidity();
  });
});
