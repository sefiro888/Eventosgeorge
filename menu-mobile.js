(function(){
  const nav=document.getElementById('nav');
  if(!nav)return;
  const list=nav.querySelector('.nm');
  const button=nav.querySelector('.nham');
  if(!list||!button)return;
  button.type='button';
  button.setAttribute('aria-label','Abrir menú');
  button.setAttribute('aria-expanded','false');
  list.id=list.id||'site-mobile-menu';
  button.setAttribute('aria-controls',list.id);
  const scrim=document.createElement('button');
  scrim.type='button';
  scrim.className='mobile-menu-scrim';
  scrim.setAttribute('aria-label','Cerrar menú');
  document.body.appendChild(scrim);
  function closeMenu(){
    nav.classList.remove('menu-open');
    document.body.classList.remove('mobile-menu-open');
    button.setAttribute('aria-expanded','false');
    button.setAttribute('aria-label','Abrir menú');
  }
  window.toggleNav=function(){
    const open=!nav.classList.contains('menu-open');
    nav.classList.toggle('menu-open',open);
    document.body.classList.toggle('mobile-menu-open',open);
    button.setAttribute('aria-expanded',String(open));
    button.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
  };
  scrim.addEventListener('click',closeMenu);
  list.addEventListener('click',function(e){if(e.target.closest('a'))closeMenu()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
  window.addEventListener('resize',function(){if(window.innerWidth>1180)closeMenu()},{passive:true});
})();
