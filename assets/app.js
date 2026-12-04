/* =====================================================================
   FONCTIONNEMENT DU SITE : pas besoin de modifier ce fichier pour les contenus.
   Tous les textes, tarifs, photos et coordonnées sont dans assets/contenu.js.
   ===================================================================== */
const MODE = window.SITE_MODE || SITE.mode;          // "travail" ou "public"
const WORKING = MODE === "travail";
const PATH_MODE = typeof window.SITE_PAGE === "string"; // pages générées par build.js : vraies adresses (/famille/)
const BASE = window.SITE_BASE || "/";
const CALENDLY = SITE.calendly, IG = SITE.instagram;
const FORM_LIVE = CONTACT.verified && CONTACT.provider !== "none";
const TYPES = [...UNIVERS.map(u => u.title), "Autre projet / besoin d'être conseillé"];
const hidden = id => !WORKING && PAGES[id] && PAGES[id].status === "notready";   // pages masquées en version publique
const VIS = UNIVERS.filter(u => !hidden(u.id));
const MAIN = VIS.filter(u => !u.secondary);
let draft = {};                                   // saisie du formulaire, conservée pendant la visite (session du navigateur)
let ctx = {origin:"", quiz:""};                   // contexte transmis avec la demande, visible par le visiteur
try { const s = sessionStorage.getItem("ml-draft"); if (s) draft = JSON.parse(s) || {}; } catch (_) {}
function saveDraft(){ try { sessionStorage.setItem("ml-draft", JSON.stringify(draft)); } catch (_) {} }
const IMGDIM = (typeof IMG_DIMS === "object" && IMG_DIMS) || {};   // généré par build.js (assets/dimensions.js)

/* ===================== Rendu (pas besoin de toucher) ===================== */
const $=s=>document.querySelector(s);
const app=$('#app');
const uni=id=>UNIVERS.find(u=>u.id===id);
function fig(p,ratio="",cap=""){
  if(!p) return "";
  const r=p.r||ratio;
  if(p.todo) return `<figure class="ph empty ${r==="nat"?"r-43":r}"><span>Photo à venir<br>${p.todo}</span></figure>`;
  const pos=p.pos?` style="object-position:${p.pos}"`:"";
  return `<figure class="ph ${r==="nat"?"nat":r}"><img loading="lazy" src="${p.src}" alt="${p.alt}"${pos}></figure>${cap?`<figcaption>${cap}</figcaption>`:""}`;
}
const num=u=>u.secondary?"":["I","II","III","IV","V","VI"].at(MAIN.indexOf(u));

/* Navigation : Univers · Journal · À propos · Contact */
function navLinks(){return [["univers","Univers"],...(SHOW_JOURNAL?[["journal","Journal"]]:[]),["a-propos","À propos"],["vos-photos","Vos photos"],["contact","Contact"]]}
/* Avis clients (Google) : bloc commun à la page Univers et à l'accueil */
function instaBlock(){
  if(typeof INSTA!=="object"||!IG) return "";
  return `<section class="insta" aria-labelledby="insta-t">
  <div class="wrap insta-in">
    <div class="insta-txt">
      <p class="eyebrow">Instagram</p>
      <h2 id="insta-t">Venez voir <em>les coulisses</em></h2>
      <p>Les dernières séances, les lieux que j'aime et un peu de ce qui se passe derrière l'appareil. C'est aussi un bon endroit pour m'écrire.</p>
      <a class="insta-btn" href="${IG}" target="_blank" rel="noopener"><span class="insta-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg></span>Suivre ${INSTA.pseudo}<span class="insta-arr" aria-hidden="true">→</span></a>
    </div>
    <a class="insta-grid" href="${IG}" target="_blank" rel="noopener" aria-label="Voir les photos sur Instagram (nouvel onglet)">
      ${INSTA.photos.map((p,i)=>`<span class="ig${i}"><img src="${p.src}" alt="" loading="lazy" decoding="async"></span>`).join("")}
    </a>
  </div>
</section>`;
}
function avisBlock(list){
  if(!list.length) return WORKING?`<div class="wrap avis">${slot("Avis clients Google : les recopier mot pour mot dans AVIS (contenu.js).","r-note")}</div>`:"";
  const g=typeof AVIS_GOOGLE==="object"?AVIS_GOOGLE:null;
  return `<section class="wrap avis" aria-labelledby="avis-t-${list.length}">
  <div class="avis-head"><h2 id="avis-t-${list.length}">Ils m'ont fait <em>confiance</em></h2>${g?`<p class="avis-note"><span class="stars" aria-hidden="true">★★★★★</span> ${g.note} sur Google · ${g.nombre} avis</p>`:""}</div>
  <ul>${list.map(a=>`<li><blockquote>« ${a.texte} »</blockquote><p>${a.auteur}${a.seance?` · ${a.seance}`:""}${a.source?` · <span>${a.source}</span>`:""}</p></li>`).join("")}</ul>
  ${g&&g.lien?`<a class="go soft" href="${g.lien}" target="_blank" rel="noopener">Voir tous les avis sur Google</a>`:""}
  ${WORKING&&g?`<p class="slot-tag"><b>À mettre à jour</b>Avis et note relevés en ${g.maj}. Penser à les actualiser quand de nouveaux avis arrivent.</p>`:""}
</section>`;
}
/* Emplacement réservé : visible seulement dans la version de travail, jamais en ligne */
const slot=(txt,cls="")=>WORKING?`<div class="slot ${cls}"><span><b>À fournir</b>${txt}</span></div>`:"";
const slotTag=txt=>WORKING&&txt?`<p class="slot-tag"><b>À fournir</b>${txt}</p>`:"";
function buildNav(){
$('#nav').innerHTML=navLinks().map(([h,l])=>`<a href="#${h}" data-r="${h}">${l}</a>`).join("");
$('#sheetNav').innerHTML=[
  ...navLinks().map(([h,l])=>`<a href="#${h}"><b></b><span>${l}</span></a>`),
  `<p class="eyebrow" style="margin:22px 0 4px">Les univers</p>`,
  ...VIS.map(u=>`<a href="#${u.id}"><b>${num(u)}</b><span style="font-size:24px">${u.title}</span><small>${u.secondary?"Prestation secondaire":u.sub}</small></a>`)
].join("");}





const SHOW_JOURNAL = JOURNAL.some(a=>a.ready);
const META = id => { if(PAGES[id]) return PAGES[id].meta; const a=JOURNAL.find(x=>x.id===id); if(a) return {title:`${a.title} · Journal · Maëlys Lainé`,desc:a.intro.replace(/<[^>]+>/g,)}; return SEO[id]||SEO.accueil; };
/* Les phrases d'accroche des univers (accueil, sommaire, questionnaire) suivent celles des pages */
UNIVERS.forEach(u=>{if(PAGES[u.id])u.lede=PAGES[u.id].phrase});

function galleryImages(id){const c=PAGES[id];return c?c.gallery.flatMap(r=>r.img?[r.img]:(r.imgs||[])):[]}

/* Emplacements de photos à venir : complètent la galerie jusqu'à GALLERY_TARGET (version de travail) */
function gallerySlots(c){
  if(!WORKING) return "";
  if(c.galleryTarget===0) return "";
  let n=c.gallery.reduce((a,r)=>a+(r.img?1:(r.imgs||[]).length),0);
  const name=(c.kicker||"").toLowerCase(), out=[];
  const pattern=["full","duo","offset","duo","offset left","full"];
  let k=0;
  while(n<GALLERY_TARGET&&k<12){
    const kind=pattern[k%pattern.length];k++;
    if(kind==="full"){n++;out.push(`<div class="p-g-full">${slot(`Photo ${n} · ${name} · pleine largeur, format horizontal HD`,"r-wide")}</div>`)}
    else if(kind==="duo"){const a=++n,b=++n;out.push(`<div class="p-g-duo">${slot(`Photo ${a} · ${name} · verticale HD`,"r-45")}${slot(`Photo ${b} · ${name} · verticale HD`,"r-45")}</div>`)}
    else{n++;out.push(`<div class="p-g-offset${kind.includes("left")?" left":""}">${slot(`Photo ${n} · ${name} · horizontale ou verticale HD`,"r-32")}</div>`)}
  }
  return out.join("");
}

function prestationView(id){
  const c=PAGES[id];
  const show=s=>s==="ok"||(WORKING&&s==="confirmer");
  const badge=s=>WORKING&&s==="confirmer"?'<span class="ac">à confirmer</span>':"";
  const img=(p,eager)=>`<img src="${p.src}" alt="${p.alt}"${p.pos?` style="object-position:${p.pos}"`:""} ${eager?'fetchpriority="high" decoding="async"':'loading="lazy" decoding="async"'}>`;
  const figc=p=>`<figure>${img(p).replace('<img ',`<img tabindex="0" role="button" aria-label="Agrandir : ${p.alt}" `)}${p.cap?`<figcaption>${p.cap}</figcaption>`:""}</figure>`;
  const gal=c.gallery.map(r=>{
    if(r.t==="wide") return `<div class="p-g-wide">${figc(r.img)}</div>`;
    if(r.t==="full") return `<div class="p-g-full">${figc(r.img)}</div>`;
    if(r.t==="offset") return `<div class="p-g-offset${r.left?" left":""}">${figc(r.img)}</div>`;
    if(r.t==="duo") return `<div class="p-g-duo">${r.imgs.map(figc).join("")}</div>`;
    if(r.t==="note") return `<p class="p-g-note">${r.text}</p>`;
    if(r.t==="small") return `<p class="p-g-small">${r.text}</p>`;
    return "";
  }).join("")+gallerySlots(c);
  const facts=(c.facts||[]).filter(f=>show(f.status));
  const hasPrice=c.price&&show(c.price.status);
  const style=c.coverStyle||"split";
  const art=JOURNAL.find(a=>a.ready&&a.chapter===id);
  const nextItems=[...(art?[{href:"#"+art.id,title:art.title,txt:"Reportage"}]:[]),...c.next.filter(n=>!Array.isArray(n)||!hidden(n[0]))].slice(0,2);
  const nx=nextItems.map(n=>{
    if(!Array.isArray(n)) return `<li><a class="no-im" href="${n.href}"><div><strong>${n.title}</strong><small>${n.txt}</small></div></a></li>`;
    const [nid,txt]=n,u=uni(nid),has=u.cover&&!u.cover.todo;
    return `<li><a href="#${nid}"><div class="im">${has?img(u.cover):`<span aria-hidden="true">${u.title.charAt(0)}</span>`}</div><div><strong>${u.title}</strong><small>${txt}</small></div></a></li>`;
  }).join("");
  return `
${WORKING&&c.status!=="ready"?`<p class="p-status">${c.statusText}</p>`:""}
<section class="p-cover ${style}" aria-labelledby="p-title">
  ${style==="typo"?"":`<figure class="p-cover-photo">${img(c.cover,true)}</figure>`}
  <div class="p-cover-text">
    <p class="p-kicker">${c.kicker} · ${c.place}</p>
    <h1 id="p-title">${c.title}</h1>
    <p class="p-phrase">${c.phrase}</p>
    ${hasPrice||facts.length?`<button type="button" class="p-jump" data-scroll="p-infos">Infos pratiques${hasPrice?" et tarif":""}</button>`:""}
  </div>
</section>

<section class="p-intro"><div class="wrap">
  <p class="lead">${c.lead}</p>
  <div class="body">${c.body.map(t=>`<p>${t}</p>`).join("")}${c.perso?`<p class="perso">${c.perso}</p>`:""}</div>
</div></section>

${c.usages?`<section class="p-usages-sec"><div class="wrap"><ul class="p-usages">${c.usages.map(([t,d])=>`<li><h3>${t}</h3><p>${d}</p></li>`).join("")}</ul></div></section>`:""}

${gal?`<div class="wrap p-gallery" aria-label="Galerie">${gal}</div>`:""}

${c.steps&&c.steps.length?`<section class="p-steps-sec"><div class="wrap">
  <h2>La <em>séance</em></h2>
  <ol class="p-steps">${c.steps.map(([t,d])=>`<li><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol>
</div></section>`:""}

${hasPrice||facts.length?`<section class="p-offer" id="p-infos" aria-labelledby="p-infos-t" tabindex="-1"><div class="wrap p-offer-grid">
  <div>
    <h2 id="p-infos-t">Infos <em>pratiques</em></h2>
    ${hasPrice?`<p class="p-price${c.price.value.length>8?" long":""}">${c.price.value}</p><p class="p-price-sub">${c.price.label} ${badge(c.price.status)}</p>`:""}
  </div>
  ${facts.length?`<dl class="p-facts">${facts.map(f=>`<div><dt>${f.label}</dt><dd>${f.value} ${badge(f.status)}</dd></div>`).join("")}</dl>`:"<div></div>"}
</div></section>`:""}

${c.faq&&c.faq.length?`<section class="p-faq-sec"><div class="wrap">
  <h2>Vos <em>questions</em></h2>
  <div class="faq">${c.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
</div></section>`:""}

<section class="p-cta"><div class="wrap">
  <h2>${c.cta.title}</h2>
  <a class="go strong" href="#contact" data-type="${c.cta.type}" data-goto="form">M'écrire</a>
  <ul class="more">
    <li>Vous préférez en parler de vive voix ? Je vous propose un échange de 30 minutes, par téléphone ou en visio : dites-le simplement dans votre message.</li>
    ${FORM_LIVE?"":`<li>Le formulaire de contact arrive très bientôt. En attendant, écrivez-moi à <a href="mailto:${CONTACT.email}">${CONTACT.email}</a> ou sur <a href="${IG}" target="_blank" rel="noopener">Instagram</a>.</li>`}
  </ul>
</div></section>

${nx?`<nav class="p-next" aria-label="Poursuivre la visite"><div class="wrap"><p class="eyebrow">Vous aimerez peut-être</p><ul>${nx}</ul></div></nav>`:""}

${WORKING?`<div class="wrap"><aside class="p-check" aria-label="Liste de validation">
  <h2>Liste de validation</h2>
  <p>Version de travail : ce bloc, le bandeau d'état et les repères « à confirmer » disparaissent à la publication (WORKING = false).</p>
  <h3>Informations à confirmer ou à fournir</h3><ul>${c.check.infos.map(t=>`<li>${t}</li>`).join("")}</ul>
  <h3>Photographies à fournir</h3><ul>${c.check.photos.map(t=>`<li>${t}</li>`).join("")}</ul>
</aside></div>`:""}`;
}

function articleView(a){
  const c=uni(a.chapter);
  const img=(p,eager)=>`<img src="${p.src}" alt="${p.alt}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
  const figc=p=>`<figure>${img(p).replace('<img ',`<img tabindex="0" role="button" aria-label="Agrandir : ${p.alt}" `)}${p.cap?`<figcaption>${p.cap}</figcaption>`:""}</figure>`;
  const rows=a.rows.map(r=>r.t==="wide"?`<div class="p-g-wide">${figc(r.img)}</div>`:r.t==="offset"?`<div class="p-g-offset${r.left?" left":""}">${figc(r.img)}</div>`:r.t==="duo"?`<div class="p-g-duo">${r.imgs.map(figc).join("")}</div>`:r.t==="small"?`<p class="p-g-small">${r.text}</p>`:"").join("");
  return `
${!a.ready?`<p class="p-status">Brouillon non publié : ce reportage ne peut pas être mis en ligne en l'état.</p>`:""}
<div class="wrap">
  <div class="article-head"><p class="eyebrow">Reportage · ${a.category}</p><h1>${a.title}${!a.ready&&a.titleTodo?` <span class="todo" style="font-size:.4em;display:block">${a.titleTodo}</span>`:""}</h1></div>
  <figure class="j-cover">${img(a.cover,true).replace('<img ','<img tabindex="0" role="button" aria-label="Agrandir la couverture" ')}</figure>
  <p class="article-intro">${a.intro}</p>
  <div class="p-gallery">${rows}</div>
  <div class="article-end"><p>Vous aussi, vous aimeriez garder ces moments ?</p><div class="links" style="justify-content:center"><a class="go" href="#${c.id}">La séance ${c.title.toLowerCase()}</a><a class="go soft" href="#contact" data-type="${c.title}" data-goto="form">M'écrire</a></div></div>
  ${!a.ready?`<aside class="p-check"><h2>Conditions de publication</h2><ul>${a.conditions.map(t=>`<li>${t}</li>`).join("")}</ul></aside>`:""}
</div>`;
}

const VIEWS={
accueil(){
  const img=(p,eager)=>`<img src="${p.src}" alt="${p.alt}"${p.pos?` style="object-position:${p.pos}"`:""} ${eager?'fetchpriority="high" decoding="async"':'loading="lazy" decoding="async"'}>`;
  const s=HOME.selection;
  const breath=b=>{ if(!b) return "";
    if(!b.img) return WORKING?`<div class="h-breath empty">${slot(b.todo,"r-wide")}</div>`:"";
    return `<figure class="h-breath">${img(b.img)}${slotTag(b.todo)}</figure>`; };
  const uniItem=u=>{
    const has=u.cover&&!u.cover.todo;
    const vis=has?`<div class="im">${img(u.cover)}</div>`:`<div class="im typo" aria-hidden="true">${u.title.charAt(0)}</div>`;
    return `<li><a href="#${u.id}">${vis}<div><strong>${u.title}</strong><span class="sub">${u.sub}${u.tag?` · ${u.tag}`:""}</span><span class="go-arrow">Découvrir →</span></div></a></li>`;
  };
  return `
<section class="h-hero full" aria-label="Accueil">
  <figure class="h-photo">${HOME.coverMobile?`<picture><source media="(max-width:700px)" srcset="${HOME.coverMobile.src}">${img(HOME.cover,true)}</picture>`:img(HOME.cover,true)}</figure>
  <div class="h-over">
    <p class="h-place">${HOME.place}</p>
    <h1 class="h-name">Maëlys <em>Lainé</em></h1>
    <p class="h-phrase">${HOME.phrase}</p>
    <div class="h-links"><a class="go strong" href="#univers">Découvrir les séances</a><a class="go soft" href="#contact">Parlons de votre projet</a></div>
  </div>
  ${slotTag(HOME.coverTodo)}
</section>

<section class="h-person first" aria-labelledby="h-person-t">
  <div class="wrap">
    <figure class="${HOME.person.photo2?"has2":""}">${img(HOME.person.photo)}${HOME.person.photo2?`<span class="p2">${img(HOME.person.photo2)}</span>`:""}${slotTag(HOME.person.photoTodo)}</figure>
    <div>
      <p class="eyebrow" id="h-person-t">Derrière l'appareil</p>
      <p class="t lead">${HOME.intro}</p>
      ${HOME.person.text.map(t=>`<p class="t">${t}</p>`).join("")}
      <a class="go" href="#a-propos">En savoir plus sur moi</a>
    </div>
  </div>
</section>

<div class="wrap">
  <div class="h-sel">
    <figure class="s1">${img(s[0])}<figcaption>${s[0].cap}</figcaption></figure>
    <figure class="s2">${img(s[1])}<figcaption>${s[1].cap}</figcaption></figure>
    <div class="h-duo">
      <figure>${img(s[2])}<figcaption>${s[2].cap}</figcaption></figure>
      <figure>${img(s[3])}<figcaption>${s[3].cap}</figcaption></figure>
    </div>
  </div>
</div>

${breath(HOME.breaths[0])}

<section class="wrap" id="seances-accueil" aria-labelledby="h-seances" style="scroll-margin-top:70px">
  <div class="h-sec-head"><h2 id="h-seances">Les séances</h2><a class="go soft" href="#univers">Tous les univers</a></div>
  <ul class="h-uni">${MAIN.map(uniItem).join("")}</ul>
  <p class="h-second">Vous préparez un baptême ? <a class="go soft" href="#bapteme">La prestation Baptême</a></p>
</section>

${HOME.minis?`<section class="wrap h-minis" aria-labelledby="h-minis-t">
  <div class="h-minis-txt"><p class="eyebrow">Mini-séances</p><h2 id="h-minis-t">${HOME.minis.title}</h2><p>${HOME.minis.text}</p><a class="go" href="#contact">Demander les dates</a>${slotTag(HOME.minis.todo)}</div>
  <div class="h-minis-grid">${HOME.minis.imgs.map((m,i)=>`<figure class="m${i}">${img(m)}<figcaption>${m.cap}</figcaption></figure>`).join("")}</div>
</section>`:""}

${HOME.feature?`<section class="wrap h-feature" aria-label="Reportage à la une"><a href="${HOME.feature.href}"><figure class="ph" style="margin:0">${img(HOME.feature.cover)}</figure><div><p class="eyebrow">Reportage</p><h2>${HOME.feature.title}</h2><p style="color:var(--stone)">${HOME.feature.intro}</p><span class="go">Lire le reportage</span></div></a></section>`:""}

${breath(HOME.breaths[1])}

${avisBlock(AVIS.filter(x=>x.accueil))}

${instaBlock()}

<section class="h-contact" aria-labelledby="h-contact-t">
  <div class="wrap">
    <h2 id="h-contact-t">${HOME.contact}</h2>
    <a class="go strong" href="#contact" data-goto="form">Parlons de votre projet</a>
    <ul>
      <li>Vous préférez en parler de vive voix ? Je vous propose un échange de 30 minutes, par téléphone ou en visio : dites-le simplement dans votre message.</li>
      <li>Vous hésitez entre plusieurs séances ? <a href="#trouver">Trouver ma séance</a> en deux questions.</li>
    </ul>
    <p class="h-area">Chamery, près de Reims · en Champagne et à Paris · en extérieur ou à domicile</p>
  </div>
</section>
${WORKING?`<aside class="wrap p-check fournir" aria-label="Contenus à fournir"><h2>Contenus à fournir pour cette version</h2><ul>${A_FOURNIR.map(x=>`<li>${x}</li>`).join("")}</ul></aside>`:""}`;},

"vos-photos"(){
  return `
<div class="wrap vp">
  <div class="page-head"><p class="eyebrow">Espace clients</p><h1>${CLIENTS.title}</h1><p>${CLIENTS.lead}</p></div>
  <div class="vp-body">
    ${CLIENTS.body.map(p=>`<p>${p}</p>`).join("")}
    <div class="links">
      ${SITE.clientGallery?`<a class="go strong" href="${SITE.clientGallery}" target="_blank" rel="noopener">Ouvrir mon espace Picflow</a>`:""}
      <a class="go soft" href="#contact">Retrouver mon lien</a>
    </div>
    ${SITE.clientGallery?"":slot("Adresse de l'espace Picflow, si Maëlys en a un : un bouton « Ouvrir mon espace Picflow » apparaîtra ici.","r-note")}
    ${WORKING&&CLIENTS.todo?`<p class="slot-tag inline"><b>À confirmer</b>${CLIENTS.todo}</p>`:""}
  </div>
  ${CLIENTS.exemple?`<section class="vp-exemple" aria-labelledby="vp-ex-t">
    <div class="vp-ex-head"><h2 id="vp-ex-t">${CLIENTS.exemple.title}</h2><p>${CLIENTS.exemple.text}</p></div>
    <div class="vp-grid">${CLIENTS.exemple.imgs.map((p,i)=>`<figure class="g${i}"><img src="${p.src}" alt="${p.alt}" loading="lazy" decoding="async"></figure>`).join("")}</div>
  </section>`:""}
</div>`;},

univers(){
  const img=p=>`<img src="${p.src}" alt="${p.alt}"${p.pos?` style="object-position:${p.pos}"`:""} loading="lazy" decoding="async">`;
  const item=u=>{const has=u.cover&&!u.cover.todo;return `<li><a href="#${u.id}">${has?`<div class="im">${img(u.cover)}</div>`:`<div class="im typo" aria-hidden="true">${u.title.charAt(0)}</div>`}<div><strong>${u.title}</strong><span class="sub">${u.sub}${u.tag?` · ${u.tag}`:""}</span><span class="go-arrow">Découvrir →</span></div></a></li>`};
  return `
<div class="wrap">
  <div class="page-head"><p class="eyebrow">Les univers</p><h1>Les <em>séances</em></h1><p>Six séances, chacune avec son rythme.</p></div>
  <ul class="h-uni">${MAIN.map(item).join("")}</ul>
  <div class="secondary" style="margin-top:56px">
    <ul class="h-uni" style="grid-template-columns:1fr">${item(uni("bapteme"))}</ul>
    <div><p class="eyebrow">Vous hésitez ?</p><h2 style="font-size:clamp(30px,7vw,48px)">Deux questions pour <em>trouver votre séance.</em></h2><div class="links"><a class="go" href="#trouver">Commencer</a></div></div>
  </div>
</div>
${avisBlock(AVIS)}`;},

journal(){
  const ready=JOURNAL.filter(a=>a.ready),drafts=JOURNAL.filter(a=>!a.ready);
  const item=a=>`<a class="j-item" href="#${a.id}"><img src="${a.cover.src}" alt="${a.cover.alt}" loading="lazy"><div><p class="eyebrow" style="margin:0 0 8px">${a.category}</p><h2>${a.title}</h2><p>${a.intro}</p><span class="go" style="margin-top:14px">Lire le reportage</span></div></a>`;
  return `
<div class="wrap">
  <div class="page-head"><p class="eyebrow">Journal</p><h1>Des séances <em>racontées</em></h1><p>Une séance ou un événement, du début à la fin.</p></div>
  ${ready.length?`<div class="j-list">${ready.map(item).join("")}</div>`:`<p class="j-empty">Les premiers reportages seront publiés ici.</p>`}
  ${WORKING&&drafts.length?`<aside class="p-check"><h2>Brouillons non publiés</h2><ul>${drafts.map(a=>`<li><a href="#${a.id}">${a.category} : ${a.titleTodo||a.title}</a></li>`).join("")}</ul></aside>`:""}
</div>`;},

trouver(){return `<div class="wrap quiz" id="quiz"></div>`;},

"a-propos"(){

  return `
<div class="wrap">
  <div class="bio">
    <figure class="ph portrait" style="margin:0"><img src="${ABOUT.photo.src}" alt="${ABOUT.photo.alt}" fetchpriority="high" decoding="async" tabindex="0" role="button" aria-label="Agrandir : ${ABOUT.photo.alt}"></figure>
    <div class="ab-text">
      <p class="eyebrow">À propos</p>
      <h1>Moi, c'est <em>Maëlys.</em></h1>
      <p class="lead">${ABOUT.lead}</p>
      ${ABOUT.text.map(t=>`<p>${t}</p>`).join("")}
    </div>
  </div>
</div>
<section class="ab-sec"><div class="wrap">
  <h2>Comment je vous <em>accompagne</em></h2>
  <ul class="method">${ABOUT.accompany.map(([t,d])=>`<li><h3>${t}</h3><p>${d}</p></li>`).join("")}</ul>
</div></section>
<section class="ab-sec"><div class="wrap">
  <h2>Ce que j'aime <em>observer</em></h2>
  <ul class="ab-observe">${ABOUT.observe.map(t=>`<li>${t}</li>`).join("")}</ul>
</div></section>
${ABOUT.backstage.length?`<section class="ab-sec"><div class="wrap"><h2>Les <em>coulisses</em></h2><div class="ab-coulisses">${ABOUT.backstage.map(p=>`<figure><img src="${p.src}" alt="${p.alt}" loading="lazy" decoding="async"></figure>`).join("")}</div></div></section>`:""}
<section class="h-contact"><div class="wrap">
  <h2>Parlons de <em>votre projet.</em></h2>
  <a class="go strong" href="#contact" data-goto="form">M'écrire</a>
  <div class="ab-links">${VIS.map(u=>`<a class="go soft" href="#${u.id}">${u.title}</a>`).join("")}</div>
  <p class="h-area">Chamery, près de Reims · en Champagne et à Paris · en extérieur ou à domicile</p>
</div></section>
${WORKING?`<div class="wrap" style="padding-top:56px"><aside class="p-check" aria-label="Liste de validation">
  <h2>Liste de validation</h2>
  <p>Cette page peut être publiée avec les informations confirmées. Pour l'enrichir :</p>
  <ul>
    <li>Question pour rendre le texte plus juste : qu'est-ce qui vous a fait passer de la passion au métier en 2020 ? Une phrase suffit.</li>
  </ul>
</aside></div>`:""}`;},

contact(){
  const em=CONTACT.email;
  const emailLink=em?`<a href="mailto:${em}">${em}</a>`:(WORKING?`<span class="todo">[adresse e-mail]</span>`:"");
  const CFAQ=[
    ["Comment se déroule un premier échange ?","Par écrit, avec ce formulaire ou par e-mail. Si vous préférez parler de vive voix, nous pouvons prévoir un échange de 30 minutes, par téléphone ou en visio. Nous parlons de votre projet et des possibilités."],
    ["Comment la date est-elle réservée ?","La date est réservée une fois que nous l'avons convenue ensemble, avec les modalités de la prestation. Une demande envoyée ou un premier échange ne bloque pas encore de date."],
    ["Où se déroulent les séances ?","En extérieur ou à domicile, à Chamery, en Champagne ou à Paris, selon votre projet."],
    ["Comment se passe la sélection des photographies ?","Après la séance, vous recevez une galerie en ligne et vous y choisissez vos photographies."]
  ];
  const f=(id,label,req,input,hint)=>`<div class="field"><label for="${id}">${label}${req?' <span class="req" aria-hidden="true">*</span>':""}</label>${input}${hint?`<p class="f-hint" id="${id}-hint">${hint}</p>`:""}<p class="f-err" id="${id}-err"></p></div>`;
  const desc=(id,hint)=>`aria-describedby="${hint?id+"-hint ":""}${id}-err"`;
  return `
<div class="wrap">
  <div class="page-head c-head"><figure class="c-photo"><img src="${CONTACT_PHOTOS.photo.src}" alt="${CONTACT_PHOTOS.photo.alt}" decoding="async"></figure><p class="eyebrow">Contact</p><h1>Parlons de <em>votre projet.</em></h1>
    <p class="c-intro">Racontez-moi votre projet en quelques lignes : qui sera sur les photos, ce que vous imaginez, une période. Je vous réponds pour vous présenter les possibilités. Vous n'avez pas besoin de prendre rendez-vous pour me poser une question.</p></div>
  <div class="c-grid">
    <form id="contactForm" novalidate aria-labelledby="form">
      <h2 class="f-title" id="form" tabindex="-1">Votre demande</h2>
      ${FORM_LIVE?"":`<p class="c-msg c-wait">Le formulaire arrive très bientôt. En attendant, écrivez-moi directement à <a href="mailto:${CONTACT.email}">${CONTACT.email}</a> ou sur <a href="${IG}" target="_blank" rel="noopener">Instagram</a>.</p>`}
      <p class="c-req">Les champs marqués <span aria-hidden="true">*</span> sont obligatoires.</p>
      <div id="ctxBox"></div>
      ${f("f-name","Prénom et nom",1,`<input id="f-name" name="nom" autocomplete="name" required ${desc("f-name")}>`)}
      ${f("f-mail","Adresse e-mail",1,`<input id="f-mail" name="email" type="email" inputmode="email" autocomplete="email" required ${desc("f-mail")}>`)}
      ${f("f-type","Type de projet",1,`<select id="f-type" name="prestation" required ${desc("f-type")}><option value="">Choisissez une prestation</option>${TYPES.map(t=>`<option>${t}</option>`).join("")}</select>`)}
      ${f("f-msg","Votre projet en quelques lignes",1,`<textarea id="f-msg" name="message" required ${desc("f-msg",1)}></textarea>`,"Par exemple : nous sommes quatre, avec deux enfants de 3 et 6 ans, et nous aimerions une séance en extérieur.")}
      <div class="row2">
        ${f("f-tel","Téléphone · facultatif",0,`<input id="f-tel" name="telephone" type="tel" inputmode="tel" autocomplete="tel" ${desc("f-tel")}>`)}
        ${f("f-when","Date ou période · facultatif",0,`<input id="f-when" name="periode" list="when-list" autocomplete="off" ${desc("f-when",1)}><datalist id="when-list"><option value="Je ne sais pas encore"><option value="Au printemps"><option value="En été"><option value="En automne"><option value="En hiver"></datalist>`,"Une saison, un mois, une date précise, ou « je ne sais pas encore ».")}
      </div>
      ${f("f-place","Lieu envisagé · facultatif",0,`<input id="f-place" name="lieu" autocomplete="off" ${desc("f-place",1)}>`,"Par exemple : chez vous, en extérieur près de Reims.")}
      <div class="hp" aria-hidden="true"><label for="f-website">Laissez ce champ vide</label><input id="f-website" name="_gotcha" tabindex="-1" autocomplete="off"></div>
      <p class="c-privacy">Vos informations servent uniquement à répondre à votre demande. Elles ne sont pas utilisées pour de la prospection. <a href="#mentions">Confidentialité</a></p>
      <button class="submit" type="submit" id="f-send">Envoyer ma demande</button>
      <div id="formMsg" class="c-msg" role="status" aria-live="polite" tabindex="-1"></div>
    </form>
    <aside class="c-side" aria-labelledby="c-steps-t">
      <h2 id="c-steps-t">Et ensuite ?</h2>
      <ol class="c-steps">
        <li><strong>Vous m'écrivez</strong><span>Une demande d'informations : votre projet, vos questions. Elle ne vous engage à rien.${CONTACT.responseDelay?` Je vous réponds ${CONTACT.responseDelay}.`:""}</span></li>
        <li><strong>Si vous le souhaitez, nous échangeons</strong><span>30 minutes, par téléphone ou en visio, pour en parler de vive voix. Cet échange ne réserve pas de séance.</span></li>
        <li><strong>Nous réservons la séance</strong><span>La date est réservée une fois convenue ensemble, avec les modalités de la prestation.</span></li>
      </ol>
      <ul class="channels">
        ${emailLink?`<li><small>E-mail</small>${emailLink}</li>`:""}
        <li><small>Échange</small><span>30 minutes, par téléphone ou en visio</span></li>
        <li><small>Secteur</small><span>Chamery, Champagne et Paris</span></li>
        <li><small>Instagram</small><a href="${IG}" target="_blank" rel="noopener">@maelyslaine.photo</a></li>
      </ul>
    </aside>
  </div>
  <div style="padding:0 0 80px;max-width:820px">
    <p class="eyebrow">Questions pratiques</p>
    <div class="faq">${CFAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
  </div>
  ${WORKING?`<aside class="p-check" aria-label="Liste de validation" style="margin-bottom:80px">
    <h2>Liste de validation</h2>
    <p>Version de travail : ce bloc disparaît à la publication.</p>
    <h3>Pour activer l'envoi</h3><ul>
      <li>Adresse e-mail de réception (CONTACT.email) : elle s'affiche aussi sur la page.</li>
      <li>Compte Formspree gratuit créé par Maëlys avec cette adresse, un formulaire, puis son identifiant (CONTACT.formspreeId) et CONTACT.provider = "formspree". Ou Netlify Forms si le site est hébergé sur Netlify (CONTACT.provider = "netlify").</li>
      <li>Un envoi de test reçu dans la boîte, puis CONTACT.verified = true. Le message « formulaire en cours de finalisation » disparaît alors des pages.</li>
    </ul>
    <h3>Questions à compléter avant de les publier</h3><ul>
      <li>Délais de livraison des photographies.</li>
      <li>Météo défavorable : report, autre date ?</li>
      <li>Réservation : contrat, acompte, modalités de report et d'annulation.</li>
      <li>Délai de réponse habituel aux demandes (CONTACT.responseDelay).</li>
    </ul>
  </aside>`:""}
  <section class="c-strip" aria-labelledby="c-strip-t">
    <h2 id="c-strip-t">Envie d'images <em>avant de m'écrire ?</em></h2>
    <ul>${CONTACT_PHOTOS.strip.map(p=>`<li><a href="${p.href}"><img src="${p.src}" alt="${p.alt}" loading="lazy" decoding="async"><span>${p.label} →</span></a></li>`).join("")}</ul>
  </section>
</div>
${instaBlock()}`;},

mentions(){
  const em=CONTACT.email,L=LEGAL;
  const miss=t=>WORKING?`<span class="todo">[${t}]</span>`:"";
  const tool=CONTACT.provider==="formspree"?"Formspree, un service d'envoi de formulaires situé aux États-Unis":CONTACT.provider==="netlify"?"Netlify, l'hébergeur du site, qui transmet les formulaires":miss("outil d'envoi retenu");
  const siret=L.siret&&(L.siretConfirmed||WORKING)?`SIRET : ${L.siret}${!L.siretConfirmed?' <span class="ac">à confirmer</span>':""}.`:miss("SIRET");
  return `
<div class="wrap legal">
  <div class="page-head"><p class="eyebrow">Informations légales</p><h1 style="font-size:clamp(40px,10vw,88px)">Mentions légales et <em>confidentialité</em></h1></div>
  <h2>Éditrice du site</h2>
  <p>Maëlys Lainé, photographe (${SITE.brand}), ${SITE.place}. ${L.status?L.status+".":miss("statut juridique")} ${siret} ${em?`Contact : <a href="mailto:${em}">${em}</a>.`:miss("e-mail de contact")}</p>
  <h2>Hébergement</h2><p>${L.host||miss("nom, adresse et téléphone de l'hébergeur")}</p>
  <h2>Photographies</h2><p>Toutes les photographies du site sont de Maëlys Lainé. Elles ne peuvent pas être réutilisées sans autorisation.</p>
  <h2 id="confidentialite">Confidentialité</h2>
  <p>Les informations envoyées avec le formulaire de contact (nom, e-mail, et si vous les indiquez : téléphone, période, lieu, message) servent uniquement à répondre à votre demande et à préparer une éventuelle séance. Elles ne sont ni vendues, ni utilisées pour de la prospection.</p>
  <p>${tool?`Le formulaire est transmis par ${tool}.`:""}${CONTACT.crm&&CONTACT.crm.url?" Votre demande est aussi enregistrée dans mon outil de suivi des demandes, hébergé par Supabase sur des serveurs situés en France (région Paris).":""} Le lien vers Instagram mène à un service externe.</p>
  ${SITE.goatcounter?`<p>Pour savoir combien de personnes consultent le site, j'utilise GoatCounter, un outil de mesure d'audience sans cookies : il compte les pages vues de façon anonyme (page consultée, site d'où vous venez, type d'appareil, pays), sans vous suivre d'un site à l'autre ni enregistrer votre adresse IP complète.</p>`:""}
  <p>Ce site n'utilise ni cookie de mesure d'audience, ni outil publicitaire. Pendant votre visite, le texte que vous saisissez dans le formulaire est gardé dans votre navigateur (stockage de session) pour ne pas le perdre si vous changez de page ; il s'efface à la fermeture de l'onglet. Les polices de caractères sont chargées depuis Google Fonts.</p>
  <p>${L.retention?`Les demandes sont conservées ${L.retention}.`:miss("durée de conservation des demandes")} ${em?`Vous pouvez demander l'accès, la correction ou la suppression de vos informations en écrivant à <a href="mailto:${em}">${em}</a>.`:miss("e-mail pour exercer vos droits")}</p>
</div>`;},

"404"(){return `
<div class="wrap" style="padding-bottom:100px">
  <div class="page-head"><p class="eyebrow">Erreur 404</p><h1>Page <em>introuvable</em></h1><p>Cette page n'existe pas ou a été déplacée.</p></div>
  <div class="links"><a class="go" href="#accueil">Revenir à l'accueil</a><a class="go soft" href="#univers">Voir les séances</a><a class="go soft" href="#contact">Me contacter</a></div>
</div>`;}
};

/* ---------- Trouver sa séance : 2 questions, facultatif ---------- */



let quiz={step:0,a:[]};
function renderQuiz(){
  const el=$('#quiz');if(!el)return;
  const prog=`<div class="q-progress">${[0,1].map(i=>`<i class="${i<=quiz.step?"on":""}"></i>`).join("")}</div>`;
  const tile=(p,l)=>p?fig(p):`<figure class="ph typo-tile r-45" aria-hidden="true"><span>${l==="Je ne sais pas encore"?"?":l.replace(/^(L'|Un |Une |Les |Notre |Nous, |Nous )/,"").charAt(0).toUpperCase()}</span></figure>`;
  if(quiz.step===0){
    el.innerHTML=`<h1 class="eyebrow">Trouver sa séance <span>· 1 / 2 · facultatif</span></h1>${prog}<div class="q-step"><h2>Quel moment souhaitez-vous <em>garder</em> ?</h2><p class="hint">Touchez celui qui vous correspond. Vous pouvez aussi <a href="#univers">voir toutes les séances</a>.</p>
    <div class="choices">${MOMENTS.map(([v,l,p])=>`<button type="button" class="choice" data-v="${v}">${tile(p,l)}<span><b>${l}</b><small>${uni(v)?uni(v).title:"Besoin d'être conseillé"}</small></span></button>`).join("")}</div></div>`;
  } else if(quiz.step===1){
    el.innerHTML=`<h1 class="eyebrow">Trouver sa séance <span>· 2 / 2</span></h1>${prog}<div class="q-step"><h2>Quand aimeriez-vous <em>la faire</em> ?</h2><p class="hint">Une indication suffit, rien n'est réservé à cette étape.</p>
    <div class="choices words">${WHEN.map(([v,l])=>`<button type="button" class="choice" data-v="${v}"><span><b>${l}</b></span></button>`).join("")}</div>
    <div class="q-nav"><button class="q-back" type="button" id="qBack">← Question précédente</button></div></div>`;
    $('#qBack').addEventListener('click',()=>{quiz.step=0;renderQuiz()});
  } else {
    const [m,wv]=quiz.a,u=uni(m),mom=MOMENTS.find(x=>x[0]===m),w=WHEN.find(x=>x[0]===wv);
    const type=u?u.title:TYPES[TYPES.length-1];
    const pg=u&&PAGES[u.id];
    const pics=u?[pg&&pg.cover,...galleryImages(u.id)].filter(p=>p&&!p.todo).slice(0,3):[];
    const answers=`${mom[1]} · ${w[1]}`;
    el.innerHTML=`<h1 class="eyebrow">Trouver sa séance <span>· votre résultat</span></h1>${prog}
    <div class="result">
      <div class="trio">${pics.length?pics.map((p,i)=>fig({...p,r:undefined},i?"r-11":"r-23")).join(""):`<figure class="ph typo-tile r-23" aria-hidden="true"><span>${u?u.title.charAt(0):"?"}</span></figure>`}</div>
      <div>
        <h2>${u?u.title:"Parlons-en"}</h2>${u?`<p class="sub">${u.sub}</p>`:""}
        <p style="margin-top:18px">${WHY[m]}</p>
        <p style="color:var(--stone)">Vos réponses : ${answers}. Elles seront reprises dans le formulaire, vous pourrez les modifier.</p>
        <div class="links">${u&&!hidden(u.id)?`<a class="go soft" href="#${u.id}">Découvrir la séance ${u.title.toLowerCase()}</a>`:`<a class="go soft" href="#univers">Voir toutes les séances</a>`}<a class="go" href="${contactHref({type,quiz:answers,when:wv!=="date"?w[1]:""})}" id="qContact" data-type="${type}" data-quiz="1" data-goto="form">Écrire avec mes réponses</a></div>
        <div class="q-nav"><button class="q-back" type="button" id="qRestart">↺ Recommencer</button></div>
      </div>
    </div>`;
    $('#qContact').addEventListener('click',()=>{ctx.quiz=answers;if(wv!=="date"){draft["f-when"]=w[1];saveDraft()}});
    enhance(el);
    $('#qRestart').addEventListener('click',()=>{quiz={step:0,a:[]};renderQuiz()});
    return;
  }
  el.querySelectorAll('.choice').forEach(b=>b.addEventListener('click',()=>{quiz.a[quiz.step]=b.dataset.v;quiz.step++;renderQuiz();el.scrollIntoView({block:"start"});const h=el.querySelector('h2');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}}));
}

/* ---------- Routeur ---------- */
let pendingType=null,pendingForm=false;
const ROUTES = () => ["accueil","univers","a-propos","vos-photos","contact","trouver","mentions","404",...(SHOW_JOURNAL||WORKING?["journal"]:[]),...Object.keys(PAGES).filter(id=>!hidden(id)),...JOURNAL.filter(a=>a.ready||WORKING).map(a=>a.id)];
function routeUrl(r){ return PATH_MODE ? (r==="accueil" ? BASE : `${BASE}${r}/`) : `#${r}`; }
function contactHref(o){
  if(!PATH_MODE) return "#contact";
  const q=new URLSearchParams();
  if(o.type)q.set("prestation",o.type);
  if(o.origin)q.set("origine",o.origin);
  if(o.quiz)q.set("questionnaire",o.quiz);
  if(o.when)q.set("periode",o.when);
  const s=q.toString();
  return `${BASE}contact/${s?"?"+s:""}${o.goto!==false?"#formulaire":""}`;
}
function currentRoute(){ return PATH_MODE ? window.SITE_PAGE : ((location.hash||"#accueil").slice(1)); }
function originOf(cur){ const art=JOURNAL.find(x=>x.id===cur); return PAGES[cur]?PAGES[cur].kicker:art?`reportage « ${art.title} »`:""; }
/* Liens internes, dimensions d'images : appliqués après chaque affichage */
function enhance(root){
  root.querySelectorAll('img').forEach(i=>{const k=(i.getAttribute('src')||"").replace(/^(\.\.\/|\/)+/,"");const d=IMGDIM[k];if(d&&!i.hasAttribute('width')){i.setAttribute('width',d[0]);i.setAttribute('height',d[1])}});
  if(!PATH_MODE) return;
  const cur=currentRoute();
  root.querySelectorAll('a[href^="#"]').forEach(a=>{
    const r=a.getAttribute('href').slice(1);
    if(r==="contact"&&(a.dataset.type||a.dataset.goto||a.dataset.quiz)){ if(!a.dataset.quiz) a.setAttribute('href',contactHref({type:a.dataset.type,origin:originOf(cur),goto:!!a.dataset.goto})); return; }
    if(r==="contenu") return;
    if(r==="accueil"||ROUTES().includes(r)) a.setAttribute('href',routeUrl(r));
  });
}
function route(){
  const ALIAS={photographe:"a-propos",apropos:"a-propos"};
  let h=currentRoute();if(ALIAS[h])h=ALIAS[h];
  if(!PATH_MODE&&(h==="contenu"||h==="formulaire"))return;
  if(hidden(h)) h=PATH_MODE?"404":"univers";
  let html,key=h;
  const art=JOURNAL.find(a=>a.id===h&&(a.ready||WORKING));
  if(PAGES[h]) {html=prestationView(h);key="univers"}
  else if(art) {html=articleView(art);key="journal"}
  else if(h==="journal"&&!SHOW_JOURNAL&&!WORKING) {h=PATH_MODE?"404":"accueil";html=VIEWS[h]();key=h}
  else if(VIEWS[h]) html=VIEWS[h]();
  else if(PATH_MODE) {h="404";html=VIEWS["404"]();key="404"}
  else {html=VIEWS.accueil();key="accueil";h="accueil"}
  if(h==="trouver") key="univers";
  app.innerHTML=`<div class="view">${html}</div>`;
  document.body.classList.toggle('is-home',key==="accueil");
  document.body.classList.toggle('no-draft',!WORKING||key==="accueil"||!!PAGES[h]||!!art||h==="a-propos");
  const m=META(h);
  if(!PATH_MODE){ document.title=m.title; const md=document.querySelector('meta[name="description"]'); if(md) md.content=m.desc; }
  document.querySelectorAll('#nav a').forEach(a=>{const r=a.dataset.r;if(r===key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  if(!PATH_MODE) window.scrollTo(0,0);
  if(h==="trouver") renderQuiz();
  if(h==="contact"){
    if(PATH_MODE){
      const q=new URLSearchParams(location.search);
      if(q.get("prestation"))pendingType=q.get("prestation");
      ctx.origin=q.get("origine")||"";ctx.quiz=q.get("questionnaire")||"";
      if(q.get("periode")&&!draft["f-when"]){draft["f-when"]=q.get("periode")}
      pendingForm=location.hash==="#formulaire";
    }
    if(pendingType&&TYPES.includes(pendingType))draft["f-type"]=pendingType;
    wireForm();
    if(pendingForm) setTimeout(()=>{const t=$('#form');if(t){t.scrollIntoView({block:"start"});t.focus({preventScroll:true})}},60);
    pendingType=null;pendingForm=false;
  }
  enhance(app);
  reveal();
}
if(!PATH_MODE) addEventListener('hashchange',route);
/* Anciennes adresses (#famille) : redirection vers les vraies pages */
if(PATH_MODE&&window.SITE_PAGE==="accueil"&&location.hash.length>1){const r=location.hash.slice(1);if(ROUTES().includes(r)&&r!=="accueil")location.replace(routeUrl(r))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-scroll]');if(!b)return;const t=document.getElementById(b.dataset.scroll);if(!t)return;t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});t.focus({preventScroll:true})});
document.addEventListener('click',e=>{
  if(PATH_MODE)return;
  const a=e.target.closest('a[href="#contact"]');if(!a)return;
  pendingType=a.dataset.type||null;pendingForm=!!a.dataset.goto;
  const cur=currentRoute();ctx.origin=originOf(cur);
  if(!a.dataset.quiz)ctx.quiz="";
  if(location.hash==="#contact"){e.preventDefault();route()}
});
/* Lien d'évitement */
document.addEventListener('click',e=>{const a=e.target.closest('a.skip');if(!a)return;e.preventDefault();app.setAttribute('tabindex','-1');app.focus();});

function wireForm(){
  const form=$('#contactForm');if(!form)return;
  const ids=["f-name","f-mail","f-type","f-msg","f-tel","f-when","f-place"];
  ids.forEach(id=>{const el=$('#'+id);if(draft[id])el.value=draft[id];el.addEventListener('input',()=>{draft[id]=el.value;saveDraft();if(el.getAttribute('aria-invalid')==="true")check(id)});el.addEventListener('change',()=>{draft[id]=el.value;saveDraft()})});
  renderCtx();
  const rules={
    "f-name":v=>v.trim().length>=2||"Indiquez votre prénom et votre nom.",
    "f-mail":v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())||"Indiquez une adresse e-mail valide, par exemple prenom@exemple.fr.",
    "f-type":v=>!!v||"Choisissez le type de projet, ou « Autre projet ».",
    "f-msg":v=>v.trim().length>=10||"Présentez votre projet en quelques mots (10 caractères minimum)."
  };
  function check(id){const el=$('#'+id),r=rules[id](el.value),err=$('#'+id+'-err');if(r===true){el.removeAttribute('aria-invalid');err.textContent="";return true}el.setAttribute('aria-invalid','true');err.textContent=r;return false}
  let sending=false;
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(sending)return;
    const out=$('#formMsg');out.className="c-msg";out.innerHTML="";
    const bad=Object.keys(rules).filter(id=>!check(id));
    if(bad.length){out.textContent=bad.length===1?"Un champ est à corriger.":`${bad.length} champs sont à corriger.`;$('#'+bad[0]).focus();return}
    if($('#f-website').value){return}   // champ piège rempli : envoi ignoré (robot)
    const v=id=>$('#'+id).value.trim(),type=v("f-type"),name=v("f-name");
    const subject=type.startsWith("Autre")?`Demande de conseil — ${name}`:(type==="Mariage"||type==="Baptême"?`Demande ${type} — ${name}`:`Demande séance ${type} — ${name}`);
    const data={"_subject":subject,"Nom":name,"email":v("f-mail"),"Téléphone":v("f-tel")||"—","Prestation":type,"Date ou période":v("f-when")||"—","Lieu":v("f-place")||"—","Message":v("f-msg"),"Questionnaire":ctx.quiz||"—","Page d'origine":ctx.origin||"Contact","_gotcha":(($('#f-website')||{}).value||"")};
    const btn=$('#f-send');sending=true;btn.disabled=true;btn.setAttribute('aria-busy','true');btn.textContent="Envoi en cours…";
    let ok=false,notConfigured=false;
    try{ok=await sendRequest(data)}catch(err){notConfigured=err&&err.notConfigured}
    sending=false;btn.disabled=false;btn.removeAttribute('aria-busy');btn.textContent="Envoyer ma demande";
    if(ok){
      draft={};saveDraft();ctx={origin:"",quiz:""};
      form.outerHTML=`<div class="c-msg ok c-done" role="status" tabindex="-1" id="formDone"><strong>Merci pour votre message.</strong>Votre demande a bien été envoyée. Je reviendrai vers vous pour en discuter. Cette demande ne réserve pas encore de date de séance.</div>`;
      $('#formDone').focus();return;
    }
    const em=CONTACT.email;
    const alt=em?`m'écrire directement à <a href="mailto:${em}">${em}</a>`:`m'écrire sur <a href="${IG}" target="_blank" rel="noopener">Instagram</a>`;
    out.className="c-msg ko";
    out.innerHTML=`<strong>Votre demande n'a pas été envoyée.</strong>${notConfigured?"L'envoi en ligne n'est pas encore activé sur cette version du site.":"L'envoi n'a pas abouti."} Vos informations sont conservées ci-dessus. Vous pouvez ${notConfigured?"":"réessayer, ou "}${alt}.<br><button type="button" id="copyReq">Copier ma demande</button>`;
    $('#copyReq').addEventListener('click',async()=>{const txt=`${subject}\n\nNom : ${name}\nE-mail : ${data.email}\nTéléphone : ${data["Téléphone"]}\nPrestation : ${type}\nDate ou période : ${data["Date ou période"]}\nLieu : ${data["Lieu"]}\nQuestionnaire : ${data["Questionnaire"]}\n\n${data["Message"]}`;try{await navigator.clipboard.writeText(txt);$('#copyReq').textContent="Demande copiée"}catch(_){$('#copyReq').textContent="Copie impossible : sélectionnez le texte du message"}});
    out.focus();
  });
}
/* Dépôt de la demande dans le CRM (table atelier_leads, ajout seulement) */
async function sendCrm(data){
  const c=CONTACT.crm; if(!c||!c.url||!c.cle) return false;
  if(data._gotcha) return true;  // champ piège rempli : robot, rien n'est déposé dans le CRM
  const opt=v=>v&&v!=="—"?v:null;
  const r=await fetch(c.url+"/rest/v1/atelier_leads",{method:"POST",headers:{"apikey":c.cle,"Content-Type":"application/json","Prefer":"return=minimal"},
    body:JSON.stringify({nom:data["Nom"],email:data.email,telephone:opt(data["Téléphone"]),prestation:opt(data["Prestation"]),periode:opt(data["Date ou période"]),lieu:opt(data["Lieu"]),message:data["Message"],questionnaire:opt(data["Questionnaire"]),page_origine:opt(data["Page d'origine"])})});
  return r.ok;
}
async function sendRequest(data){
  if(CONTACT.crm&&CONTACT.crm.url){
    /* Les deux envois partent ensemble : e-mail (Formspree) et CRM. La demande est réussie si l'un des deux aboutit. */
    const envois=[sendCrm(data)];
    if(CONTACT.provider==="formspree"&&CONTACT.formspreeId) envois.push(sendMail(data));
    const res=await Promise.allSettled(envois);
    return res.some(x=>x.status==="fulfilled"&&x.value===true);
  }
  return sendMail(data);
}
async function sendMail(data){
  if(CONTACT.provider==="formspree"&&CONTACT.formspreeId){
    const r=await fetch(`https://formspree.io/f/${encodeURIComponent(CONTACT.formspreeId)}`,{method:"POST",headers:{"Accept":"application/json","Content-Type":"application/json"},body:JSON.stringify(data)});
    return r.ok;
  }
  if(CONTACT.provider==="netlify"){
    const p=new URLSearchParams({"form-name":"contact","subject":data._subject,"bot-field":""});
    Object.entries(data).forEach(([k,v])=>{if(!k.startsWith("_"))p.append(k,v)});
    const r=await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:p.toString()});
    return r.ok;
  }
  throw {notConfigured:true};
}
function renderCtx(){
  const box=$('#ctxBox');if(!box)return;
  const parts=[ctx.origin&&`page consultée : ${ctx.origin}`,ctx.quiz&&`vos réponses au questionnaire : ${ctx.quiz}`].filter(Boolean);
  box.innerHTML=parts.length?`<div class="c-ctx"><p><strong>Transmis avec votre demande :</strong> ${parts.join(" ; ")}.</p><button type="button" id="ctxClear">Retirer</button></div>`:"";
  if(parts.length)$('#ctxClear').addEventListener('click',()=>{ctx={origin:"",quiz:""};renderCtx();$('#f-type').focus()});
}

/* Apparition douce au défilement (les éléments restent visibles sans animation) */
let io;
function reveal(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  io&&io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('rise');io.unobserve(en.target)}}),{rootMargin:"0px 0px -8% 0px"});
  document.querySelectorAll('.story > *, .sel > *, .issue, .ch-row, .bio, .exp-grid > *, .path, .h-sel > *, .h-uni li, .h-person .wrap > *, .p-gallery > *, .p-steps li, .j-item, .p-usages li, .ab-observe li').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)io.observe(el)});
}

/* Menu mobile */
const sheet=$('#sheet'),menuBtn=$('#menuBtn');
function setInert(except,on){document.querySelectorAll('body > *').forEach(el=>{if(el!==except&&el.tagName!=="SCRIPT")el.inert=on})}
function setSheet(o){sheet.classList.toggle('open',o);sheet.setAttribute('aria-hidden',!o);menuBtn.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';setInert(sheet,o);if(o)setTimeout(()=>$('#closeSheet').focus(),50);else menuBtn.focus({preventScroll:true})}
addEventListener('keydown',e=>{if(e.key==="Escape"&&sheet.classList.contains('open'))setSheet(false)});
menuBtn.addEventListener('click',()=>setSheet(true));
$('#closeSheet').addEventListener('click',()=>setSheet(false));
sheet.addEventListener('click',e=>{if(e.target.closest('a'))setSheet(false)});

/* Visionneuse : les photos de la page en cours */
const lb=$('#lb'),lbImg=$('#lbImg');let shots=[],cur=0;
const skip='.choice,.ch-row,.issue,.quote-spread,.h-photo,.h-uni,.h-feature,.p-cover-photo,.p-next,.j-item';
function show(n){cur=(n+shots.length)%shots.length;lbImg.src=shots[cur].src;lbImg.alt=shots[cur].alt;$('#lbCount').textContent=(cur+1)+" / "+shots.length}
app.addEventListener('click',e=>{
  const img=e.target.closest('.ph img, .h-sel img, .h-person img, .h-breath img, .h-minis img, .ab-coulisses img, .p-gallery img, .j-cover img');if(!img||img.closest(skip))return;
  shots=[...app.querySelectorAll('.ph img, .h-sel img, .h-person img, .h-breath img, .h-minis img, .ab-coulisses img, .p-gallery img, .j-cover img')].filter(i=>!i.closest(skip));
  opener=opener||img;show(shots.indexOf(img));lb.classList.add('open');setInert(lb,true);document.body.style.overflow='hidden';$('#lbClose').focus();
});
let opener=null;
function closeLb(){lb.classList.remove('open');document.body.style.overflow='';setInert(lb,false);if(opener){opener.focus({preventScroll:true});opener=null}}
app.addEventListener('keydown',e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches('img[role="button"]')){e.preventDefault();opener=e.target;e.target.click()}});
$('#lbClose').addEventListener('click',closeLb);
$('#lbPrev').addEventListener('click',()=>show(cur-1));
$('#lbNext').addEventListener('click',()=>show(cur+1));
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==="Escape")closeLb();if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)});
let x0=null;$('#lbStage').addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
$('#lbStage').addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)show(cur+(d<0?1:-1));x0=null});

/* Menu et visionneuse : le focus clavier reste à l'intérieur tant qu'ils sont ouverts */
function trapFocus(box,e){
  if(e.key!=="Tab")return;
  const f=[...box.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(el=>el.getClientRects().length);
  if(!f.length)return;
  const first=f[0],last=f[f.length-1],cur=document.activeElement;
  if(e.shiftKey&&(cur===first||!box.contains(cur))){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&(cur===last||!box.contains(cur))){e.preventDefault();first.focus()}
}
addEventListener('keydown',e=>{if(sheet.classList.contains('open'))trapFocus(sheet,e);else if(lb.classList.contains('open'))trapFocus(lb,e);if(e.key==="Escape"&&sheet.classList.contains('open'))setSheet(false)});
if(!WORKING){const d=document.querySelector('.draft');if(d)d.remove()}
buildNav();
enhance(document.querySelector('header'));enhance(sheet);enhance(document.querySelector('footer'));enhance(document.querySelector('.dock'));
route();
