/* =====================================================================
   ANIMATIONS AU SURVOL ET AU DÉFILEMENT
   - Ouverture : le nom apparaît lettre par lettre, la photo se pose doucement.
   - Défilement : les photos se dévoilent comme un rideau, les titres montent
     mot par mot, les grandes photos glissent légèrement (parallaxe),
     un fin trait indique la progression de lecture.
   - Survol (ordinateur) : soulignements qui se redessinent, vignettes qui
     s'inclinent légèrement, boutons attirés par la souris.
   Tout est désactivé si l'appareil demande de réduire les animations.
   Pour retirer : supprimer la ligne <script src="assets/anim.js"> de index.html.
   ===================================================================== */
(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const app=document.getElementById('app'); if(!app) return;
  const canHover=matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.documentElement.classList.add('anim');

  /* ---------- découpe d'un texte en lettres ou en mots (le texte reste lisible tel quel) ---------- */
  function split(el,mode){
    let n=0;
    const walk=node=>{
      [...node.childNodes].forEach(c=>{
        if(c.nodeType===3){
          const frag=document.createDocumentFragment();
          const piece=(txt,into)=>{const o=document.createElement('span');o.className='sp';
            const i=document.createElement('span');i.className='si';i.textContent=txt;i.style.setProperty('--d',(n++)*(mode==='char'?.045:.07)+'s');
            o.appendChild(i);into.appendChild(o);};
          c.textContent.split(/(\s+)/).forEach(w=>{
            if(!w) return;
            if(/^\s+$/.test(w)){frag.appendChild(document.createTextNode(w));return}
            if(mode!=='char'){piece(w,frag);return}
            const mot=document.createElement('span');mot.className='mot';   // un mot ne se coupe jamais entre deux lettres
            [...w].forEach(ch=>piece(ch,mot)); frag.appendChild(mot);
          });
          node.replaceChild(frag,c);
        }else if(c.nodeType===1&&!c.classList.contains('sp')) walk(c);
      });
    };
    walk(el); el.classList.add('split');
  }

  /* ---------- apparitions au défilement ---------- */
  let io=null;
  function observe(el,cls){
    if(el.getBoundingClientRect().top<innerHeight*.92){el.classList.add(cls);return}
    io.observe(el);
  }
  function init(){
    const v=app.querySelector('.view'); if(!v||v.dataset.anim) return; v.dataset.anim='1';
    io&&io.disconnect();
    io=new IntersectionObserver(es=>es.forEach(en=>{
      if(!en.isIntersecting) return;
      const t=en.target; t.classList.add(t.dataset.in||'vu'); io.unobserve(t);
    }),{rootMargin:'0px 0px -10% 0px'});

    // ouverture de l'accueil
    const name=v.querySelector('.h-hero.full .h-name');
    if(name&&!name.classList.contains('split')){
      name.setAttribute('aria-label',name.textContent.trim());
      split(name,'char');
      name.querySelectorAll('.sp').forEach(s=>s.setAttribute('aria-hidden','true'));
      requestAnimationFrame(()=>v.querySelector('.h-hero.full').classList.add('ouvert'));
    }
    // titres : mot par mot
    v.querySelectorAll('h1:not(.h-name), h2').forEach(h=>{
      if(h.closest('.p-check,.sr,.slot')||h.classList.contains('split')) return;
      split(h,'word'); h.dataset.in='mots'; observe(h,'mots');
    });
    // photos : dévoilement en rideau
    v.querySelectorAll('.h-sel figure, .h-person figure, .h-minis figure, .vp-grid figure, .c-photo, .c-strip li, .ab-coulisses figure, .p-gallery figure, .h-uni .im, .p-cover-photo, .h-breath, .j-cover, .ab-photo, .p-next .im').forEach(f=>{
      if(f.closest('.h-hero')) return;
      f.classList.add('rideau'); f.dataset.in='leve'; observe(f,'leve');
    });
    // grandes photos : parallaxe
    para=[...v.querySelectorAll('.h-breath img, .p-g-full img, .h-hero.full .h-photo img')];
    tick();
  }

  /* ---------- parallaxe, ouverture et trait de lecture (un seul calcul par image) ---------- */
  let para=[], ticking=false;
  const bar=document.createElement('span'); bar.className='lecture'; bar.setAttribute('aria-hidden','true');
  (document.querySelector('header')||document.body).appendChild(bar);
  function frame(){
    ticking=false; const H=innerHeight;
    para.forEach(img=>{
      const r=img.parentElement.getBoundingClientRect(); if(r.bottom<0||r.top>H) return;
      const hero=img.closest('.h-hero');
      const p=hero?Math.min(1,Math.max(0,-r.top/r.height)):((r.top+r.height/2)-H/2)/H;   // -0,5 → 0,5
      img.style.transform=hero?`translate3d(0,${(p*18).toFixed(2)}%,0) scale(1.06)`:`translate3d(0,${(p*-10).toFixed(2)}%,0) scale(1.14)`;
      if(hero){const o=hero.querySelector('.h-over'); if(o){o.style.transform=`translate3d(0,${(-p*60).toFixed(1)}px,0)`;o.style.opacity=(1-p*1.6).toFixed(3)}}
    });
    const max=document.documentElement.scrollHeight-H;
    bar.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max).toFixed(4):0})`;
  }
  function tick(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
  addEventListener('scroll',tick,{passive:true}); addEventListener('resize',tick);
  new MutationObserver(()=>setTimeout(init,0)).observe(app,{childList:true});
  init();

  if(!canHover) return;

  /* ---------- survol : les vignettes des séances s'inclinent légèrement ---------- */
  app.addEventListener('pointermove',e=>{
    const im=e.target.closest&&e.target.closest('.h-uni .im'); if(!im) return;
    const r=im.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    im.style.transform=`perspective(900px) rotateY(${(x*7).toFixed(2)}deg) rotateX(${(-y*7).toFixed(2)}deg)`;
  });
  app.addEventListener('pointerout',e=>{const im=e.target.closest&&e.target.closest('.h-uni .im'); if(im&&!im.contains(e.relatedTarget)) im.style.transform=''});

  /* ---------- survol : boutons principaux attirés par la souris ---------- */
  app.addEventListener('pointermove',e=>{
    const b=e.target.closest&&e.target.closest('.go.strong, .h-links .go, .h-contact .go, .p-cta .go'); if(!b) return;
    const r=b.getBoundingClientRect(), x=e.clientX-(r.left+r.width/2), y=e.clientY-(r.top+r.height/2);
    b.style.transform=`translate(${(x*.18).toFixed(1)}px,${(y*.3).toFixed(1)}px)`;
  });
  app.addEventListener('pointerout',e=>{const b=e.target.closest&&e.target.closest('.go'); if(b&&!b.contains(e.relatedTarget)) b.style.transform=''});
})();
