(function(){
  var drawer=document.getElementById('mob-drawer'),overlay=document.getElementById('mob-overlay'),burger=document.getElementById('burger'),closeBtn=document.getElementById('mob-close');
  var root=document.documentElement;
  function openDrawer(){drawer.classList.add('on');overlay.classList.add('on');drawer.setAttribute('aria-hidden','false');burger.setAttribute('aria-expanded','true');root.style.overflow='hidden';}
  function closeDrawer(){drawer.classList.remove('on');overlay.classList.remove('on');drawer.setAttribute('aria-hidden','true');burger.setAttribute('aria-expanded','false');root.style.overflow='';}
  if(burger){burger.addEventListener('click',openDrawer);}
  if(closeBtn){closeBtn.addEventListener('click',closeDrawer);}
  if(overlay){overlay.addEventListener('click',closeDrawer);}
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeDrawer();closeMenus();}});
  var mq=window.matchMedia('(min-width: 769px)');
  function onMq(){if(mq.matches){closeDrawer();}}
  if(mq.addEventListener){mq.addEventListener('change',onMq);}else if(mq.addListener){mq.addListener(onMq);}
  function closeMenus(){var open=document.querySelectorAll('.nav-links > li.open');for(var i=0;i<open.length;i++){open[i].classList.remove('open');var b=open[i].querySelector('.navbtn');if(b){b.setAttribute('aria-expanded','false');}}}
  var btns=document.querySelectorAll('.navbtn');
  for(var i=0;i<btns.length;i++){(function(b){b.addEventListener('click',function(e){e.stopPropagation();var li=b.parentNode;var was=li.classList.contains('open');closeMenus();if(!was){li.classList.add('open');b.setAttribute('aria-expanded','true');}});})(btns[i]);}
  document.addEventListener('click',function(e){if(!e.target.closest('.nav-links')){closeMenus();}});
})();
