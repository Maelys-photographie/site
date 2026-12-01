/* =====================================================================
   EFFET « CARTES QUI S'EMPILENT » (au défilement, de haut en bas)
   Chaque section devient une carte. Arrivée au bout d'une section, elle reste
   en place et la suivante monte par-dessus, comme une carte posée sur la pile.
   La carte recouverte recule légèrement et s'assombrit.
   - Le défilement reste celui du navigateur (rien n'est bloqué).
   - Désactivé si « réduire les animations » est demandé sur l'appareil.
   - Pour retirer l'effet : supprimer la ligne <script src="assets/cartes.js"> de index.html.
   ===================================================================== */
(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const app=document.getElementById('app'); if(!app) return;
  let view=null, cards=[], hs=[], sticks=[], hh=58, ticking=false;
  const ro=new ResizeObserver(()=>{measure();tick()});

  function build(){
    const v=app.querySelector('.view'); if(!v||v.dataset.cartes) return;
    v.dataset.cartes='1'; v.classList.add('cartes'); view=v; ro.disconnect();
    const kids=[...v.children].filter(e=>e.tagName!=='SCRIPT'&&e.tagName!=='TEMPLATE');
    // les blocs très courts (bandeau d'état, liste de travail…) rejoignent la carte suivante
    const groups=[]; let pend=[];
    kids.forEach((k,i)=>{pend.push(k); if(k.offsetHeight>=180||i===kids.length-1){groups.push(pend);pend=[]}});
    cards=groups.map((g,i)=>{
      const c=document.createElement('div'); c.className='carte';
      g[0].before(c); g.forEach(k=>c.appendChild(k));
      c.style.zIndex=String(i+1);
      c.insertAdjacentHTML('beforeend','<span class="c-dim" aria-hidden="true"></span>');
      ro.observe(c); return c;
    });
    measure(); tick();
  }
  function measure(){
    if(!cards.length) return;
    hh=(document.querySelector('header')||{}).offsetHeight||58;
    const H=innerHeight;
    hs=cards.map(c=>c.offsetHeight);
    sticks=hs.map(h=>Math.min(hh,H-h));          // une carte courte s'arrête sous l'en-tête, une longue quand son bas touche l'écran
    cards.forEach((c,i)=>{c.style.top=sticks[i]+'px'});
  }
  function frame(){
    ticking=false; if(!view||!cards.length||!view.isConnected) return;
    const vr=view.getBoundingClientRect();
    let y=vr.top; const tops=[];
    for(let i=0;i<cards.length;i++){ tops.push(Math.min(Math.max(y,sticks[i]),vr.bottom-hs[i])); y+=hs[i]; }
    for(let i=0;i<cards.length;i++){
      const A=cards[i], B=cards[i+1];
      if(!B){reset(A);continue}
      const aTop=tops[i], pivot=Math.max(aTop,hh), L=aTop+hs[i]-pivot, T=tops[i+1]-pivot;
      if(L<=1||T>=L){reset(A);continue}
      if(T<=0){A.classList.add('dessous');continue}   // entièrement recouverte
      A.classList.remove('dessous');
      const q=1-T/L;                                   // 0 → 1 pendant que la suivante la recouvre
      A.style.transformOrigin=`50% ${(pivot-aTop).toFixed(1)}px`;
      A.style.transform=`scale(${(1-q*.06).toFixed(4)})`;
      A.style.setProperty('--dim',(q*.38).toFixed(3));
    }
  }
  function reset(A){A.classList.remove('dessous');if(A.style.transform)A.style.transform='';A.style.setProperty('--dim',0)}
  function tick(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
  addEventListener('scroll',tick,{passive:true});
  addEventListener('resize',()=>{measure();tick()});
  new MutationObserver(build).observe(app,{childList:true});
  build();
})();
