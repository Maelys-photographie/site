/* =====================================================================
   CONTENU DU SITE DE MAËLYS LAINÉ : c'est le seul fichier à modifier
   pour les textes, les tarifs, les photos, les coordonnées et les reportages.
   Après une modification : relancer « node build.js » (voir LISEZ-MOI.md).

   Repères :
   - Photo :            { src:"img/nom.jpg", alt:"description", pos:"50% 30%" }  (pos = point de cadrage, facultatif)
   - Information :      { label:"Durée", value:"Environ 1 h 30", status:"ok" | "confirmer" }
                        En version publique, seules les informations status:"ok" s'affichent.
   - Page prestation :  status "ready" (prête) | "prep" (publiée sans les infos non confirmées) | "notready" (masquée en public)
   ===================================================================== */

/* ---------- 1. Réglages généraux ---------- */
const SITE = {
  mode: "travail",            // "travail" : bandeaux, repères « à confirmer » et listes de validation visibles
                              // "public"  : version à mettre en ligne (le script de construction le règle tout seul)
  domain: "https://maelys-photographie.github.io/site",
  goatcounter: "maelyslainephoto",   // statistiques de visites sans cookies (goatcounter.com), version publique seulement   // adresse GitHub Pages (pas de nom de domaine pour l'instant)
  name: "Maëlys Lainé",
  brand: "maelyslaine.photo",
  instagram: "https://www.instagram.com/maelyslaine.photo/",
  calendly: "",               // désactivé pour l'instant (déc. 2026). Ancienne adresse : https://calendly.com/lainemaelys31/30min
  place: "Chamery, près de Reims",
  shareImage: "img/partage/defaut.jpg",  // image d'aperçu de partage par défaut (1074 × 564)
  clientGallery: ""           // facultatif : adresse de l'espace Picflow de Maëlys, si elle en a une (À FOURNIR)
};

/* ---------- 2. Contact et envoi du formulaire (aucun secret ici : tout est public par nature) ----------
   provider : "formspree" (recommandé, tout hébergement) | "netlify" (si le site est hébergé sur Netlify) | "none"
   formspreeId : identifiant public du formulaire Formspree, ex. "xabcdwxy" (adresse https://formspree.io/f/xabcdwxy)
   verified : passer à true seulement après un envoi de test réellement reçu dans la boîte de Maëlys */
const CONTACT = {
  email: "maelyslaine.photo@gmail.com",                  // adresse de réception, affichée sur la page Contact et dans les mentions : À FOURNIR
  provider: "formspree",
  formspreeId: "xgaywqrg",
  verified: true,
  // Chaque demande est aussi déposée dans le CRM Atelier (section « Leads »).
  // Clé publique (publishable) : elle ne permet que d'AJOUTER une demande, jamais de lire les données.
  crm: { url: "https://zboxqfajlyqvxozrayab.supabase.co", cle: "sb_publishable_cYrAhFjwXJhPk1Zfn7sYmQ_UXHchKyT" },
  responseDelay: ""           // délai de réponse, seulement s'il est confirmé (ex. "sous 48 heures")
};

/* ---------- 3. Informations légales (à confirmer avant publication) ---------- */
const LEGAL = {
  status: "Micro-entreprise",
  siret: "887 864 684 00014", // communiqué précédemment
  siretConfirmed: true,       // SIRET actuel, en attendant le nouveau
  host: "GitHub Pages, service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis. Téléphone : +1 877 448 4820.",
  retention: "3 ans après le dernier échange",
  photoConsent: true          // passer à true quand l'accord des personnes photographiées est confirmé pour toutes les images publiées
};

/* ---------- 4. Titres et descriptions des pages générales (référencement et partage) ---------- */
const SEO = {
  accueil:   {title:"Maëlys Lainé, photographe à Chamery près de Reims", desc:"Maëlys Lainé, photographe depuis 2020 à Chamery près de Reims : famille, couple, grossesse, mariage, baptême. Des images vivantes, des instants vrais.", image:"img/partage/defaut.jpg"},
  univers:   {title:"Séances photo près de Reims · Maëlys Lainé", desc:"Famille, couple, grossesse, naissance, mariage, portrait et baptême avec Maëlys Lainé, photographe à Chamery près de Reims."},
  "a-propos":{title:"À propos · Maëlys Lainé, photographe à Chamery", desc:"Maëlys Lainé, photographe professionnelle depuis 2020 à Chamery près de Reims : sa façon d'accompagner et ce qu'elle aime photographier."},
  "vos-photos":{title:"Vos photos · Maëlys Lainé Photographie", desc:"Retrouver sa galerie privée et choisir ses photos après une séance avec Maëlys Lainé."},
  journal:   {title:"Journal · Maëlys Lainé Photographie", desc:"Des séances photo racontées du début à la fin."},
  contact:   {title:"Contact · Maëlys Lainé Photographie", desc:"Présenter votre projet, échanger 30 minutes ou préparer une séance avec Maëlys Lainé, photographe à Chamery près de Reims."},
  trouver:   {title:"Trouver sa séance · Maëlys Lainé Photographie", desc:"Deux questions pour trouver la séance photo qui correspond à votre projet."},
  mentions:  {title:"Mentions légales et confidentialité · Maëlys Lainé", desc:"Mentions légales et informations de confidentialité du site de Maëlys Lainé, photographe."},
  "404":     {title:"Page introuvable · Maëlys Lainé Photographie", desc:"Cette page n'existe pas ou a été déplacée."}
};

/* ---------- 5. Photographies ----------
   Pour remplacer une photo : déposer le fichier dans img/ et changer src ici.
   Les dimensions sont calculées automatiquement par node build.js. */
const P = {
  /* Accueil */
  ouverture:{src:"img/photos/ouverture.jpg",alt:"Un couple court dans les vagues, au bord de la mer, flou de mouvement"},
  ouvertureMobile:{src:"img/photos/famille-enlaces.jpg",alt:"Une famille enlacée dans la lumière d'automne, en forêt"},
  respMains:{src:"img/photos/respiration-mains.jpg",alt:"Des mains de parents autour des pieds de leur bébé, en noir et blanc"},
  respDemeure:{src:"img/photos/respiration-demeure.jpg",alt:"Une demeure éclairée à la tombée du jour, un soir de mariage"},
  lumiereSoir:{src:"img/photos/lumiere-du-soir.jpg",alt:"Un couple joue contre joue dans la lumière du soleil couchant"},
  vignes:{src:"img/photos/vignes.jpg",alt:"Un couple enlacé dans les vignes, les feuilles floues au premier plan"},
  voile:{src:"img/photos/sous-le-voile.jpg",alt:"Les mariés front contre front sous le voile, en noir et blanc"},
  baptemeGeste:{src:"img/photos/bapteme-geste.jpg",alt:"Le geste de l'eau versée pendant un baptême, en noir et blanc"},
  /* Maëlys */
  maelys:{src:"img/photos/maelys-presentation.jpg",alt:"Maëlys Lainé, appareil photo devant le visage"},
  maelysPortrait:{src:"img/photos/maelys-portrait.jpg",alt:"Maëlys Lainé, appareil photo à la main, sourit"},
  /* Couvertures des séances */
  famille:{src:"img/photos/famille-couverture.jpg",alt:"Portrait de famille en noir et blanc : les parents et leurs trois enfants serrés les uns contre les autres"},
  couple:{src:"img/photos/couple-couverture.jpg",alt:"Un couple s'embrasse sur une plage au coucher du soleil"},
  grossesse:{src:"img/photos/grossesse-couverture.jpg",alt:"Futurs parents, ventre arrondi et bouquet de tulipes blanches"},
  naissance:{src:"img/photos/naissance-couverture.jpg",alt:"Les pieds d'un nouveau-né dans les mains de ses parents, en noir et blanc"},
  mariage:{src:"img/photos/mariage-baiser-invites.jpg",alt:"Le baiser des mariés au milieu de leurs invités vêtus de blanc"},
  portrait:{src:"img/photos/portrait-couverture.jpg",alt:"Portrait sur fond blanc d'une jeune femme souriante, tenue noire"},
  bapteme:{src:"img/photos/bapteme-couverture.jpg",alt:"Une petite fille regarde par la fenêtre d'une église, en noir et blanc"},
  /* Mini-séances */
  noel:{src:"img/photos/noel.jpg",alt:"Une famille réunie devant un sapin de Noël, avec son chien"},
  noelLumieres:{src:"img/photos/noel-lumieres.jpg",alt:"La main d'un enfant tendue vers des lumières de Noël"},
  automneBrouette:{src:"img/photos/automne-brouette.jpg",alt:"Un bébé dans une brouette garnie de courges et de fleurs"},
  automneVallee:{src:"img/photos/automne-vallee.jpg",alt:"Un bébé assis dans une brouette, face à la vallée"}
};
/* raccourci pour les photos de galerie : ph("nom-du-fichier", "description", "légende") */
const ph=(n,alt,cap,extra)=>({src:"img/photos/"+n+".jpg",alt,...(cap?{cap}:{}),...(extra||{})});

/* ---------- 6. Les univers (ordre d'affichage) ---------- */
const UNIVERS = [
  { id:"famille",   title:"Famille",   sub:"Grandir ensemble",  cover:P.famille},
  { id:"couple",    title:"Couple",    sub:"À deux",            cover:P.couple},
  { id:"grossesse", title:"Grossesse", sub:"En attendant",      cover:P.grossesse},
  { id:"naissance", title:"Naissance", sub:"Les premiers jours", cover:P.naissance},
  { id:"mariage",   title:"Mariage",   sub:"Le jour J",         cover:P.mariage},
  { id:"portrait",  title:"Portrait",  sub:"Tel que vous êtes", tag:"dont comédiens", cover:P.portrait},
  { id:"bapteme",   title:"Baptême",   sub:"En famille",        cover:P.bapteme, secondary:true }
];

/* ---------- 7. Accueil ---------- */
const HOME = {
  cover: {...P.ouverture, pos:"55% 50%"},            // photo d'ouverture, plein écran
  coverMobile: null,                            // facultatif : version verticale pour téléphone, ex. {src:"img/ouverture-mobile.jpg", alt:"…"}
  coverTodo: "",
  place: "Chamery, près de Reims · en Champagne",
  phrase: "Des images vivantes, des instants <em>vrais.</em>",
  intro: "Je suis Maëlys, photographe à Chamery, près de Reims. J'aime les gestes spontanés, les liens entre les gens, le mouvement, et les images qui racontent quelque chose.",
  selection: [
    {...P.lumiereSoir, cap:"Lumière du soir"},
    {...P.vignes, cap:"Dans les vignes"},
    {...P.voile, cap:"Sous le voile"},
    {...P.baptemeGeste, cap:"Le geste"}
  ],
  /* Photos pleine largeur entre les sections. img:null = emplacement vide en attendant la photo. */
  breaths: [
    {img:{...P.respMains, pos:"50% 50%"}},
    {img:{...P.respDemeure, pos:"50% 55%"}}
  ],
  /* Mini-séances de saison : section retirée (terminées). Pour la remettre : { title, text, todo, imgs:[…] } */
  minis: null,
  feature: null,   // reportage à la une : { title, intro, cover:P.xxx, href:"#journal-..." } quand une série confirmée existe
  person: {
    photo: P.maelys,
    photo2: ph("coulisses-vignes","Maëlys photographie un couple dans les vignes, au coucher du soleil"),
    photoTodo: "",
    text: [
      "Pendant la séance, vous n'êtes pas seuls devant l'objectif. Je vous dis où vous placer, je vous propose de marcher, de vous parler, de vous rapprocher.",
      "Depuis que je suis devenue maman, je mesure encore davantage l'importance de garder une trace de ces instants qui passent si vite."
    ]
  },
  contact: "Une séance en tête, ou simplement une question ?"
};

/* ---------- 7 bis. Page « Vos photos » (accès des clients à leur galerie) ---------- */
const CLIENTS = {
  title: "Vos <em>photos</em>",
  lead: "Après votre séance, vos photographies vous attendent dans une galerie en ligne privée.",
  body: [
    "Vous y découvrez vos images et vous choisissez celles que vous gardez.",
    "Vous ne retrouvez plus le lien de votre galerie ? Écrivez-moi, je vous le renvoie."
  ],
  exemple: {
    title:"À quoi ressemble une <em>galerie</em>",
    text:"Les images d'une même séance, réunies dans votre galerie privée. Ici, quelques images d'une mini-séance d'automne.",
    imgs:[ph("automne-couverture","Un bébé allongé sur une couverture, entouré de bottes de paille et de courges"),ph("automne-lumiere","Un bébé dans une lumière dorée d'automne, parmi les citrouilles"),{...P.automneBrouette},ph("automne-courges","Un bébé assis au milieu des courges et des fleurs"),{...P.automneVallee}]
  },
  todo: ""
};

/* ---------- Avis clients (ticket 16) ----------
   Recopier les avis Google mot pour mot, avec le prénom tel qu'il apparaît sur Google et l'accord de la personne.
   Exemple : {texte:"…", auteur:"Prénom N.", seance:"Famille", source:"Avis Google"}
   La section s'affiche sur la page Univers dès qu'il y a au moins un avis. */
/* Avis recopiés mot pour mot depuis sa fiche Google « Maëlys.Lainé Photo » le 1er décembre 2026 (5 des 9 avis, les 4 autres
   ne sont visibles qu'en étant connecté). Note affichée sur la fiche à cette date : 5,0. accueil:true = repris aussi sur l'accueil. */
/* Bloc Instagram : 6 photos du site qui mènent vers le compte */
const INSTA={
  pseudo:"@maelyslaine.photo",
  photos:["couple-mer","famille-jeu","coulisses-vignes","mariage-baiser-invites","naissance-bras","noel-lumieres"].map(n=>({src:"img/photos/"+n+".jpg",alt:""}))
};
const AVIS_GOOGLE = { note:"5,0", nombre:9, maj:"décembre 2026", lien:"https://maps.google.com/?cid=17553688643081737839" };
const AVIS = [
  {texte:"Une superbe séance photo de couple au coucher du soleil ! Maelys est adorable, elle a su nous mettre à l’aise et nous guider pour un rendu naturel et complice ! Nous avons passé un bon moment et surtout nous adorons le résultat, de beaux souvenirs immortalisés ! Merci !", auteur:"Noémie", seance:"Couple", source:"Avis Google", accueil:true},
  {texte:"Nous avons passé un super moment lors de notre shooting photo en extérieur avec notre bébé. 📸 Elle a su nous mettre immédiatement à l’aise et capturer de très beaux moments, avec des photos naturelles et spontanées. Maëlys est très à l’écoute et s’est parfaitement adaptée au rythme et aux besoins de notre bébé. Une photographe exceptionnelle, professionnelle et bienveillante que nous recommandons les yeux fermés ! ⭐⭐⭐⭐⭐", auteur:"Paola M.", seance:"Famille", source:"Avis Google", accueil:true},
  {texte:"Maëlys est une photographe exceptionnelle! Très professionnelle, douce et à l’écoute du début à la fin. Elle a su nous mettre à l’aise immédiatement et capturer des moments magnifiques avec beaucoup de naturel et d’émotion. Les photos sont superbes, lumineuses et pleines de vie. On sent la passion et le souci du détail dans son travail. Un immense merci pour ces souvenirs précieux, je recommande les yeux fermés !", auteur:"Luisa G.", seance:"", source:"Avis Google", accueil:true},
  {texte:"Travail exceptionnel, déroulé de la séance très naturel, résultat indescriptible. Maëlys arrive à capter toutes émotions qui offrent de merveilleux souvenirs", auteur:"Alix V.", seance:"", source:"Avis Google", accueil:false},
  {texte:"Professionnalisme et pédagogie ! Maëlys est très polyvalente dans ses projets et sait trouver le bon angle. J’ai pu faire plusieurs shoots à cheval et elle sait autant gérer les portraits que les photos en carrière. Très bon travail", auteur:"Victoire V.", seance:"Portrait", source:"Avis Google", accueil:false}
];

/* Photos de la page Contact */
const CONTACT_PHOTOS = {
  photo: ph("maelys-coulisses-3","Maëlys assise, son appareil photo sur les genoux"),
  strip: [
    {...ph("famille-jeu","Une mère montre quelque chose au loin à son fils, en forêt"), href:"#famille", label:"Famille"},
    {...ph("couple-vignes-soleil","Un couple enlacé dans les vignes, dans la lumière du soir"), href:"#couple", label:"Couple"},
    {...ph("grossesse-lumiere","Futurs parents enlacés, un rai de lumière sur leurs visages"), href:"#grossesse", label:"Grossesse"},
    {...ph("mariage-sortie","La sortie des mariés sous une pluie de pétales"), href:"#mariage", label:"Mariage"}
  ]
};

/* Nombre de photos visé par page de séance : les emplacements manquants s'affichent dans la version de travail */
const GALLERY_TARGET = 6;

/* Contenus à fournir pour cette version (liste affichée en bas de l'accueil, version de travail seulement) */
const A_FOURNIR = [
  "Photo d'ouverture (couple dans les vagues, _DSC1075) en plus grande définition : le fichier fourni fait 1000 px de large, il paraît flou en plein écran sur ordinateur",
  "Avis clients Google, recopiés mot pour mot, avec le prénom et l'accord de chaque personne",
  "Naissance : formule(s), tarif, durée (la page reste masquée en public tant que ce n'est pas confirmé)",
  "Quelques photos en plus grande définition pour les galeries couple, baptême et portrait (certaines font 900 px de large)",
  "L'adresse de son espace Picflow, si elle en a une",
  "Les précisions sur la galerie Picflow : envoi du lien, durée de mise en ligne, téléchargement",
  "L'accord des personnes photographiées pour chaque photo publiée (familles, couples, mariés, enfants, comédiens…)"
];

/* ---------- 8. Pages prestations ---------- */
const PAGES = {
  famille: {
    status:"ready", statusText:"",
    meta: {title:"Séance photo famille à Reims et en Champagne · Maëlys Lainé", desc:"Séance photo famille avec Maëlys Lainé, photographe à Chamery près de Reims : en extérieur ou chez vous. Une séance guidée, vivante, en couleur et en noir et blanc."},
    kicker:"Famille", title:"Séance photo <em>famille</em>",
    phrase:"Je photographie ce qui vous relie : un regard, une main qui se tend, un enfant qui revient se blottir contre vous.",
    place:"Chamery · Reims · Champagne",
    cover:{...P.famille, pos:"50% 25%"},
    lead:"Pendant une séance famille, je cherche ce qui se passe entre vous, pas une pose parfaite.",
    body:[
      "Je vous donne des indications simples : vous rapprocher, marcher ensemble, vous parler, jouer avec les enfants. Je laisse aussi de la place à ce qui arrive sans prévenir. Puis nous prenons un moment plus posé pour un portrait de famille, ou de chacun.",
      "La séance peut se faire en extérieur ou chez vous, à Chamery, en Champagne ou à Paris. Nous choisissons ensemble selon votre projet, en couleur comme en noir et blanc."
    ],
    perso:"Depuis que je suis maman, je sais combien ces années passent vite, et combien on aime retrouver ces images plus tard.",
    gallery:[
      {t:"full", img:ph("famille-chemin","Une famille marche sur un chemin de forêt en automne","Sur le chemin")},
      {t:"duo", imgs:[ph("famille-jeu","Une mère montre quelque chose au loin à son fils, en forêt","Regarde"),ph("famille-mouvement","Deux enfants portés à bout de bras, le décor file autour d'eux","Le mouvement")]},
      {t:"offset", img:ph("famille-rire","Un père rit avec son bébé dans les bras, au milieu de la verdure","Un rire")},
      {t:"offset", left:true, img:{...P.ouvertureMobile, cap:"Tous ensemble"}},
      {t:"wide", img:{...P.noel, cap:"Toute la famille, même le chien"}},
      {t:"small", text:"Images issues de plusieurs séances famille."}
    ],
    steps:[
      ["Nous échangeons","Par message ou lors d'un échange de 30 minutes, par téléphone ou en visio : votre famille, l'âge des enfants, ce que vous aimeriez garder."],
      ["Nous préparons","Le lieu, en extérieur ou chez vous, et le déroulement de la séance."],
      ["Je vous accompagne","Des indications simples, de la place pour les moments spontanés, et le temps d'un portrait plus posé."],
      ["Vous choisissez vos photographies","Dans une galerie en ligne, selon les modalités de l'offre."]
    ],
    price:{value:"180 €", label:"la séance famille, 30 photographies retouchées", status:"ok"},
    facts:[
      {label:"Durée", value:"Environ 1 h 30", status:"ok"},
      {label:"Photos incluses", value:"30 photographies retouchées", status:"ok"},
      {label:"Galerie complète", value:"150 € en plus, si vous souhaitez toutes les photographies de la séance", status:"ok"},
      {label:"Lieux", value:"En extérieur ou chez vous", status:"ok"},
      {label:"Déplacements", value:"Inclus jusqu'à 20 km autour de Chamery, puis 0,60 € par kilomètre supplémentaire", status:"ok"},
      {label:"Sélection", value:"Vous choisissez vos photographies dans une galerie en ligne", status:"ok"}
    ],
    faq:[
      ["Nous ne sommes pas à l'aise devant l'objectif. Comment nous guidez-vous ?","Je vous dis où vous placer et je vous propose des choses simples à faire ensemble : marcher, vous parler, vous rapprocher. Vous n'avez pas à savoir poser. Les premières minutes servent souvent à prendre le rythme."],
      ["Et si les enfants ont besoin de bouger ?","C'est prévu dans ma façon de travailler. Je laisse les enfants bouger, jouer, revenir vers vous, et je photographie aussi ces moments-là."],
      ["Où peut se dérouler la séance ?","En extérieur ou chez vous, à Chamery, en Champagne ou à Paris. Nous en parlons ensemble selon ce que vous imaginez."],
      ["Comment choisissons-nous nos photographies ?","Après la séance, vous recevez une galerie en ligne et vous y sélectionnez vos photographies."]
    ],
    cta:{title:"Parlons de votre séance en <em>famille</em>", type:"Famille"},
    next:[["naissance","Les premiers jours de votre bébé"],["couple","Une séance à deux"]],
    check:{
      infos:[
        "Confirmer le tarif de 180 €, la durée d'environ 1 h 30 et « au moins 30 photographies » comme contenu standard.",
        "Fonctionnement de la sélection : combien d'images choisies parmi combien, et possibilité d'en ajouter (avec quel tarif).",
        "Mode de livraison : galerie Picflow avec téléchargement, tirages ?",
        "Délai de livraison.",
        "Lieux : les trois sont-ils proposés pour la famille ? Conditions pour le domicile.",
        "Frais de déplacement : zone incluse et frais au-delà.",
        "Conditions de réservation : devis, contrat, acompte, paiement.",
        "Report et annulation, y compris en cas de météo défavorable (question à ajouter à la FAQ une fois tranchée).",
        "Pauses pendant la séance : à préciser si vous voulez l'écrire."
      ],
      photos:[
        "Photos ajoutées (décembre 2026) : accord de publication des familles photographiées, enfants compris.",
        "Si possible plus tard : une image à domicile."
      ]
    }
  },

  couple: {
    share:"img/partage/couple.jpg",
    status:"ready", statusText:"",
    meta:{title:"Séance photo couple près de Reims · Maëlys Lainé", desc:"Séance photo couple avec Maëlys Lainé, photographe à Chamery près de Reims : une séance guidée à deux, entre mouvement, complicité et portraits, en couleur et en noir et blanc."},
    coverStyle:"left",
    kicker:"Couple", title:"Séance photo <em>couple</em>",
    phrase:"Une séance à deux, pour vous, sans attendre une occasion particulière.",
    place:"Chamery · Reims · Champagne",
    cover:{...P.couple, pos:"50% 35%"},
    lead:"Je vous guide pour que vous n'ayez pas à chercher quoi faire de vos mains.",
    body:[
      "Je vous propose de marcher, de vous parler, de vous rapprocher, parfois de bouger plus vite. Entre ces indications, je photographie ce qui se passe vraiment entre vous : un rire, un regard, un geste qui vous ressemble.",
      "J'aime le mouvement et, quand il sert l'image, le flou. Nous prenons aussi le temps de portraits plus composés, en couleur ou en noir et blanc."
    ],
    gallery:[
      {t:"wide", img:ph("couple-bain","Un couple habillé s'enlace dans une baignoire, dans une salle de bains en pierre","Hors du temps")},
      {t:"duo", imgs:[ph("couple-plage","Un couple rit face à face sur la plage, au pied d'une falaise","Au bord de l'eau"),ph("couple-regard","Elle pose la main sur la joue de son compagnon, sous un ciel bleu","Un regard")]},
      {t:"offset", img:ph("couple-lumiere","Un couple assis au bord d'une piscine baignée de lumière dorée","Lumière dorée")},
      {t:"duo", imgs:[ph("couple-chemin","Un couple marche sur un chemin près d'une chapelle de pierre","Le chemin"),ph("couple-chemin-nb","Le même couple sur le chemin, en noir et blanc","Le même instant, en noir et blanc")]},
      {t:"offset", left:true, img:ph("couple-crepuscule","Un couple marche au bord de la mer au crépuscule, en noir et blanc","Au crépuscule")},
      {t:"duo", imgs:[ph("couple-enlaces","Un couple enlacé, de dos, en noir et blanc","Enlacés"),{...P.vignes, cap:"Dans les vignes"}]},
      {t:"wide", img:ph("couple-rire","Un couple rit, joue contre joue, devant les vignes au coucher du soleil","Un fou rire")},
      {t:"duo", imgs:[ph("couple-vignes-soleil","Un couple enlacé dans les vignes, dans la lumière du soir","Lumière du soir"),ph("couple-vignes","Un couple pose, elle appuyée contre lui, au milieu des vignes","Dans les vignes")]},
      {t:"offset", img:ph("couple-mer","Un couple enlacé dans la mer, sous un ciel bleu","Dans la mer")},
      {t:"duo", imgs:[ph("couple-contre-jour","Une silhouette dans l'eau à contre-jour, devant de grandes fenêtres","À contre-jour"),ph("couple-piscine","Un couple accoudé au bord d'une piscine, face à face","Face à face")]},
      {t:"small", text:"Ces images ont été faites lors de séances différentes, dans des lieux différents. Le lieu de la vôtre se choisit ensemble."}
    ],
    steps:[
      ["Nous échangeons","Par message ou lors d'un échange de 30 minutes, par téléphone ou en visio : ce que vous aimez, les images qui vous parlent."],
      ["Nous choisissons le lieu","En extérieur ou chez vous, selon votre projet."],
      ["Je vous guide","Des indications simples, du mouvement, puis quelques portraits plus posés."],
      ["Vous choisissez vos photographies","Dans une galerie en ligne, selon les modalités de l'offre."]
    ],
    price:{value:"180 €", label:"la séance couple, 30 photographies retouchées", status:"ok"},
    facts:[
      {label:"Photos incluses", value:"30 photographies retouchées", status:"ok"},
      {label:"Galerie complète", value:"150 € en plus, si vous souhaitez toutes les photographies de la séance", status:"ok"},
      {label:"Lieux", value:"En extérieur ou chez vous", status:"ok"},
      {label:"Déplacements", value:"Inclus jusqu'à 20 km autour de Chamery, puis 0,60 € par kilomètre supplémentaire", status:"ok"},
      {label:"Sélection", value:"Vous choisissez vos photographies dans une galerie en ligne", status:"ok"}
    ],
    faq:[
      ["Faut-il une occasion particulière ?","Non. Une séance couple peut se faire simplement pour vous, à n'importe quel moment de votre histoire."],
      ["Nous ne sommes pas à l'aise devant l'objectif.","C'est très courant. Je vous donne des indications précises tout au long de la séance, et nous commençons par des choses simples : marcher, se parler, se rapprocher."]
    ],
    cta:{title:"Parlons de votre séance à <em>deux</em>", type:"Couple"},
    next:[["mariage","Le jour J"]],
    check:{
      infos:[
        "Confirmer le tarif de 180 € pour la séance couple.",
        "Durée, nombre de photographies incluses, fonctionnement de la sélection : ne pas reprendre ceux de Famille sans confirmation.",
        "Lieux proposés pour le couple ; frais de déplacement.",
        "Délai de livraison ; conditions de réservation."
      ],
      photos:[
        "Photos ajoutées : accord de publication de chaque couple.",
        "Plusieurs photos font 900 px de large : des versions plus grandes rendraient mieux sur ordinateur."
      ]
    }
  },

  grossesse: {
    share:"img/partage/grossesse.jpg",
    status:"ready", statusText:"",
    meta:{title:"Séance photo grossesse près de Reims · Maëlys Lainé", desc:"Séance photo grossesse avec Maëlys Lainé, photographe à Chamery près de Reims : des portraits guidés, des gestes et des détails, en couleur et en noir et blanc."},
    coverStyle:"inset",
    kicker:"Grossesse", title:"Séance photo <em>grossesse</em>",
    phrase:"Un portrait de vous à ce moment-là, tel que vous le vivez.",
    place:"Chamery · Reims · Champagne",
    cover:{...P.grossesse, pos:"50% 35%"},
    lead:"Je photographie votre façon d'être à ce moment-là : la complicité, l'impatience, la fierté, le calme aussi.",
    body:[
      "Je vous guide dans chaque position, à votre rythme, avec des indications précises. Nous alternons des portraits composés et des moments plus libres, des gestes et des détails.",
      "Les images peuvent être douces ou plus affirmées, en couleur ou en noir et blanc. Nous en parlons ensemble avant la séance."
    ],
    gallery:[
      {t:"full", img:ph("grossesse-joie","Une future maman danse, bras levés, en noir et blanc","La joie")},
      {t:"duo", imgs:[ph("grossesse-1","Futurs parents front contre front près d'une fenêtre","Front contre front"),ph("grossesse-2","Futurs parents face à face dans une cuisine baignée de lumière","À la lumière du jour")]},
      {t:"offset", img:ph("grossesse-assis","Futurs parents assis au sol, elle pose la main sur son ventre","Tout près")},
      {t:"duo", imgs:[ph("grossesse-fenetre","Un futur papa enlace la future maman, mains sur le ventre","Les mains"),ph("grossesse-baiser","Un baiser sur la joue de la future maman, dans un intérieur blanc","Un baiser")]},
      {t:"duo", imgs:[ph("grossesse-geste","Futurs parents assis face à face, en lumière douce","Le geste"),ph("grossesse-mouvement","Futurs parents enlacés, en mouvement léger","En mouvement")]},
      {t:"offset", left:true, img:ph("grossesse-lumiere","Futurs parents enlacés, un rai de lumière sur leurs visages","Un rai de lumière")},
      {t:"small", text:"Images issues de plusieurs séances grossesse."}
    ],
    steps:[
      ["Nous échangeons","Par message ou lors d'un échange de 30 minutes, par téléphone ou en visio : vos envies, le style d'images qui vous ressemble."],
      ["Nous préparons","Le lieu et le déroulement, selon votre projet."],
      ["Je vous guide","Des indications précises, des portraits composés et des moments plus libres."],
      ["Vous choisissez vos photographies","Dans une galerie en ligne, selon les modalités de l'offre."]
    ],
    price:{value:"180 €", label:"la séance grossesse, 30 photographies retouchées", status:"ok"},
    facts:[
      {label:"Photos incluses", value:"30 photographies retouchées", status:"ok"},
      {label:"Galerie complète", value:"150 € en plus, si vous souhaitez toutes les photographies de la séance", status:"ok"},
      {label:"Lieux", value:"En extérieur ou chez vous", status:"ok"},
      {label:"Déplacements", value:"Inclus jusqu'à 20 km autour de Chamery, puis 0,60 € par kilomètre supplémentaire", status:"ok"},
      {label:"Sélection", value:"Vous choisissez vos photographies dans une galerie en ligne", status:"ok"}
    ],
    faq:[
      ["Je ne sais pas comment me placer.","C'est normal. Je vous guide position par position, et nous ajustons ensemble à votre rythme."]
    ],
    cta:{title:"Parlons de votre séance <em>grossesse</em>", type:"Grossesse"},
    next:[["naissance","Les premiers jours de votre bébé"],["famille","Grandir ensemble"]],
    check:{
      infos:[
        "Confirmer le tarif de 180 €.",
        "Qui peut participer : seule, en couple, avec les aînés ?",
        "Lieux proposés pour la grossesse (extérieur, domicile).",
        "Durée, nombre de photographies, sélection, délai : ne pas reprendre ceux de Famille sans confirmation.",
        "Proposez-vous des tenues, un maquillage ou des accessoires ? Ne rien écrire tant que ce n'est pas confirmé.",
        "Période conseillée : à n'écrire que si vous en recommandez une."
      ],
      photos:[
        "Photos ajoutées : accord de publication des futurs parents."
      ]
    }
  },

  naissance: {
    status:"ready", statusText:"",
    meta:{title:"Séance photo naissance près de Reims · Maëlys Lainé", desc:"Séance photo naissance avec Maëlys Lainé, photographe à Chamery près de Reims : la proximité, les gestes des parents et la vie de famille autour de bébé."},
    coverStyle:"inset",
    cover:{...P.naissance, pos:"50% 40%"},
    kicker:"Naissance", title:"Séance photo <em>naissance</em>",
    phrase:"Les premiers temps avec votre bébé : les bras, les gestes, la vie de famille autour de lui.",
    place:"Chamery · Reims · Champagne",
    lead:"Avec un nouveau-né, tout se fait à son rythme.",
    body:[
      "Je photographie la proximité : bébé dans vos bras, les mains qui le soutiennent, les regards de ceux qui le découvrent, et les petits détails qui changent si vite.",
      "Je vous guide avec des indications simples, et je m'adapte aux besoins de votre bébé."
    ],
    perso:"Depuis que je suis maman, je mesure combien ces premiers temps passent vite.",
    gallery:[
      {t:"full", img:{...P.respMains, cap:"Les mains"}},
      {t:"duo", imgs:[ph("naissance-bras","Un bébé en grenouillère tricotée blotti dans les bras de sa maman","Dans vos bras"),ph("naissance-face","Deux mamans assises face à face, leurs bébés dans les bras","Face à face")]},
      {t:"note", text:"Les premiers temps passent vite : une main qui soutient, un regard, de tout petits pieds."},
      {t:"wide", img:ph("naissance-maman","Une maman sourit à son bébé, en noir et blanc","Tout contre vous")}
    ], steps:[], price:{value:"180 €", label:"la séance naissance, 30 photographies retouchées", status:"ok"}, facts:[
      {label:"Photos incluses", value:"30 photographies retouchées", status:"ok"},
      {label:"Galerie complète", value:"150 € en plus, si vous souhaitez toutes les photographies de la séance", status:"ok"},
      {label:"Lieux", value:"En extérieur ou chez vous", status:"ok"},
      {label:"Déplacements", value:"Inclus jusqu'à 20 km autour de Chamery, puis 0,60 € par kilomètre supplémentaire", status:"ok"},
      {label:"Sélection", value:"Vous choisissez vos photographies dans une galerie en ligne", status:"ok"}
    ], faq:[],
    cta:{title:"Parlons de l'arrivée de votre <em>bébé</em>", type:"Naissance"},
    next:[["famille","Grandir ensemble"]],
    check:{
      infos:[
        "Quelle(s) formule(s) proposez-vous réellement : reportage à domicile, autre ?",
        "Âge ou période du bébé, uniquement si c'est une condition de votre offre.",
        "Tarif, durée, nombre de photographies, sélection, délai.",
        "Posing spécialisé, emmaillotage, accessoires : ne rien écrire sans confirmation."
      ],
      photos:[
        "Photos ajoutées : accord de publication des parents (bébés compris).",
        "Si possible plus tard : un portrait de bébé seul, une fratrie, une scène de vie à la maison."
      ]
    }
  },

  mariage: {
    status:"ready", statusText:"",
    meta:{title:"Photographe de mariage près de Reims · Maëlys Lainé", desc:"Photographe de mariage à Chamery près de Reims : les personnes, leurs relations, des portraits et des détails, avec une approche discrète et guidée."},
    coverStyle:"inset",
    kicker:"Mariage", title:"Photographe de <em>mariage</em>",
    phrase:"Les personnes, ce qui se passe entre elles, et les détails de votre journée.",
    place:"Chamery · Reims · Champagne",
    cover:{...P.mariage, pos:"50% 30%"},
    lead:"Un mariage, c'est une suite de moments : des portraits, des scènes d'ensemble, des détails, et tout ce qui se passe entre les deux.",
    body:[
      "Je photographie les relations : un regard sous le voile, une main posée, vos proches autour de vous. Pendant les temps forts, je reste discrète. Pour les photos de couple et de groupe, je vous guide en quelques minutes.",
      "Les moments que vous souhaitez garder se décident avec vous, lors de notre échange."
    ],
    gallery:[
      {t:"full", img:ph("mariage-voiture","Des invités en costume clair, autour d'une voiture ancienne devant le portail de la demeure","Les invités")},
      {t:"duo", imgs:[ph("mariage-voutes","Les mariés en tenue blanche sous une voûte éclairée, la nuit","Sous les voûtes"),ph("mariage-tunnel","Les mariés marchent dans un tunnel éclairé d'une ligne de lumière","Le passage")]},
      {t:"offset", img:ph("mariage-coupes","Le service d'une pyramide de coupes de champagne","Les coupes")},
      {t:"duo", imgs:[ph("mariage-soiree","Deux invitées dansent pendant la soirée","La soirée"),{...P.respDemeure, cap:"La demeure, à la tombée du jour"}]},
      {t:"duo", imgs:[{...P.voile, cap:"Sous le voile"},ph("mariage-couverture","La mariée blottie contre le marié, sous le voile","Tout contre lui")]},
      {t:"offset", img:ph("mariage-escalier","Les mariés en haut d'un grand escalier blanc","L'escalier")},
      {t:"duo", imgs:[ph("mariage-robe","Le dos en dentelle de la robe de mariée, en noir et blanc","La robe"),ph("mariage-preparatifs","La mariée pendant les préparatifs, vue à travers un reflet","Les préparatifs")]},
      {t:"offset", left:true, img:ph("mariage-sortie","La sortie des mariés sous une pluie de pétales","La sortie")},
      {t:"duo", imgs:[ph("mariage-baiser","La mariée embrasse le marié sur la joue, sous un arbre","Un baiser"),ph("mariage-arrivee","Les mariés face à face devant une voiture, avant la cérémonie","L'arrivée")]}
    ],
    steps:[
      ["Nous échangeons","Votre journée, vos priorités, les moments que vous voulez garder."],
      ["Nous préparons","Les moments à photographier et le déroulement de la journée."],
      ["Le jour J","Discrète pendant les temps forts, je vous guide pour les portraits et les photos de groupe."],
      ["Vos images","Dans une galerie en ligne, selon les modalités convenues."]
    ],
    price:{value:"Sur devis", label:"selon les moments couverts", status:"ok"},
    facts:[
      {label:"Déplacements", value:"Inclus jusqu'à 20 km autour de Chamery, puis 0,60 € par kilomètre supplémentaire", status:"ok"}
    ],
    faq:[
      ["Nous ne sommes pas à l'aise pour les photos de couple.","Je vous guide pas à pas, en quelques minutes, avec des indications simples. Le reste de la journée, je photographie sans vous interrompre."]
    ],
    cta:{title:"Parlons de votre <em>mariage</em>", type:"Mariage"},
    next:[["couple","Une séance à deux"],["bapteme","Une autre journée en famille"]],
    check:{
      infos:[
        "Confirmer « sur devis » ou une formule standard (un ancien devis ne constitue pas une formule).",
        "Moments couverts possibles (préparatifs, cérémonie, cocktail, soirée) : n'écrire que ceux que vous proposez.",
        "Durée, nombre d'images, délai, déplacements, conditions de réservation."
      ],
      photos:[
        "Photos ajoutées (plusieurs mariages, dont le plus récent mis en avant) : accord de publication des mariés et des invités reconnaissables.",
        "Confirmer que les photos du haut de la galerie (voiture, voûtes, tunnel, coupes, soirée, demeure) viennent bien du même mariage que la couverture."
      ]
    }
  },

  portrait: {
    status:"ready", statusText:"",
    meta:{title:"Séance portrait et comédiens près de Reims · Maëlys Lainé", desc:"Séance portrait avec Maëlys Lainé, photographe à Chamery près de Reims : portrait personnel, artistique ou pour les comédiens, et portrait professionnel."},
    coverStyle:"split",
    cover:{...P.portrait, pos:"50% 25%"},
    kicker:"Portrait", title:"Séance <em>portrait</em>",
    phrase:"Pour vous, pour votre métier, ou pour explorer une autre facette de vous-même.",
    place:"Chamery · Reims · Champagne",
    lead:"Je vous guide pour trouver une attitude qui vous ressemble, sans vous figer.",
    body:["Selon l'usage, la séance ne se prépare pas de la même façon. Nous en parlons avant, pour choisir le lieu, la lumière et le style des images."],
    usages:[
      ["Portrait personnel","Pour vous, simplement : des images sincères, dans lesquelles vous vous reconnaissez."],
      ["Portrait artistique et comédiens","Des images plus créatives, inspirées de la mode et de l'éditorial. Pour les comédiens, des portraits sobres et variés, qui montrent votre visage et votre jeu."],
      ["Portrait professionnel","Des portraits soignés et authentiques, pour valoriser votre activité ou votre univers professionnel."]
    ],
    gallery:[
      {t:"wide", img:ph("portrait-duo","Deux jeunes femmes en tenue de sport assises sur un tapis, dans un intérieur lumineux","Portrait professionnel")},
      {t:"duo", imgs:[ph("portrait-regard","Portrait d'une jeune femme aux cheveux longs, robe rouge, regard vers le haut","Regard"),ph("portrait-face","La même jeune femme, de face","De face")]},
      {t:"offset", img:ph("portrait-sourire","Portrait d'un jeune homme aux cheveux bouclés, sur fond clair","Sur fond clair")},
      {t:"duo", imgs:[ph("portrait-sport","Une sportive assise en tailleur, sur fond blanc","Sur fond blanc"),ph("portrait-sport-2","La même sportive, mains sur les hanches","Attitude")]},
      {t:"offset", left:true, img:ph("portrait-exterieur","Une jeune femme sourit, assise sur un rocher, en extérieur","En extérieur")},
      {t:"duo", imgs:[ph("portrait-studio","Une jeune femme sourit, tenue noire, sur fond blanc","Spontané"),ph("portrait-serre","Portrait serré d'un jeune homme aux cheveux bouclés","Portrait serré")]},
      {t:"offset", img:ph("portrait-nb","Portrait d'une jeune femme en noir et blanc, lumière de soirée","En noir et blanc")},
      {t:"duo", imgs:[ph("portrait-sport-3","Une sportive assise en tailleur, une ombre de feuillage sur le mur","Ombre et lumière"),ph("portrait-assise","Une jeune femme assise sur un banc, tenue noire, sur fond blanc","Posé")]}
    ], steps:[],
    price:{value:"180 €", label:"la séance portrait, 30 photographies retouchées", status:"ok"},
    facts:[
      {label:"Photos incluses", value:"30 photographies retouchées", status:"ok"},
      {label:"Galerie complète", value:"150 € en plus, si vous souhaitez toutes les photographies de la séance", status:"ok"},
      {label:"Lieux", value:"En extérieur ou chez vous", status:"ok"},
      {label:"Déplacements", value:"Inclus jusqu'à 20 km autour de Chamery, puis 0,60 € par kilomètre supplémentaire", status:"ok"},
      {label:"Sélection", value:"Vous choisissez vos photographies dans une galerie en ligne", status:"ok"}
    ], faq:[],
    cta:{title:"Parlons de votre <em>portrait</em>", type:"Portrait"},
    next:[{href:"#a-propos", title:"À propos", txt:"Ma façon de travailler"}],
    check:{
      infos:[
        "Tarif ou fourchette pour chaque usage, ou confirmer « sur demande ».",
        "Formule comédiens : nombre de tenues, retouches, droits d'usage.",
        "Valider le texte sur les comédiens."
      ],
      photos:[
        "Photos ajoutées : accord de publication des personnes photographiées.",
        "Préciser si certaines sont des portraits de comédiens : la légende pourra alors le dire."
      ]
    }
  },

  bapteme: {
    status:"ready", statusText:"",
    meta:{title:"Photographe de baptême près de Reims · Maëlys Lainé", desc:"Photographe de baptême à Chamery près de Reims : la cérémonie, votre enfant dans vos bras et vos proches réunis."},
    coverStyle:"inset",
    kicker:"Baptême", title:"Photographe de <em>baptême</em>",
    phrase:"Une journée entourée de ceux que vous aimez, des petits détails aux grandes émotions.",
    place:"Chamery · Reims · Champagne",
    cover:{...P.bapteme, pos:"50% 35%"},
    lead:"Je photographie le geste de la cérémonie, mais aussi tout ce qui l'entoure : votre enfant dans vos bras, vos proches, les retrouvailles.",
    body:["Pendant la cérémonie, je reste discrète. Les moments couverts et la place des photos de famille et de groupe se décident avec vous."],
    gallery:[
      {t:"duo", imgs:[ph("bapteme-ceremonie","L'allée d'une église pendant la cérémonie de baptême","La cérémonie"),ph("bapteme-lumiere","Une table nappée et un bouquet près d'une fenêtre","La lumière")]},
      {t:"offset", left:true, img:{...P.baptemeGeste, cap:"Le geste"}},
      {t:"duo", imgs:[ph("bapteme-details","Un pot de lavande et des verres sur une table dressée","Les détails"),ph("bapteme-apres","Des invités trinquent avec des coupes de champagne","Après la cérémonie")]},
      {t:"offset", img:ph("bapteme-lieu","Une façade et sa porte ornée, en noir et blanc","Le lieu")}
    ],
    steps:[],
    price:{value:"À partir de 350 €", label:"selon votre projet", status:"ok"},
    facts:[
      {label:"Déplacements", value:"Inclus jusqu'à 20 km autour de Chamery, puis 0,60 € par kilomètre supplémentaire", status:"ok"}
    ], faq:[],
    cta:{title:"Parlons du baptême de votre <em>enfant</em>", type:"Baptême"},
    next:[["famille","Grandir ensemble"]],
    check:{
      infos:[
        "Confirmer « à partir de 350 € » (repris de l'ancien site).",
        "Moments couverts, place des photos de famille et de groupe, durée, images livrées, déplacements."
      ],
      photos:[
        "Photos ajoutées (baptême de Lucie) : accord de publication de la famille.",
        "Ne pas afficher le prénom de l'enfant sans accord."
      ]
    }
  }
};

/* ---------- 9. Journal : un reportage = une seule séance ou un seul événement réel ----------
   ready:true seulement quand : même séance confirmée, contexte connu, publication autorisée. */
const JOURNAL = [
  { id:"journal-mariage", ready:false, category:"Mariage", chapter:"mariage",
    title:"Un mariage", titleTodo:"[Prénoms des mariés, lieu]",
    intro:"[Deux ou trois phrases de contexte : qui, où, l'ambiance de la journée.]",
    cover:{...P.mariage},
    rows:[ {t:"offset", img:{...P.voile, cap:"[Légende]"}} ],
    conditions:[
      "Confirmer que les mariés de l'escalier blanc et ceux sous le voile sont bien le même couple, le même jour.",
      "Prénoms (ou anonymat), lieu, contexte de la journée.",
      "Accord de publication des mariés.",
      "Compléter la séquence : 10 à 15 images du même mariage (début, développement, conclusion)."
    ]}
];

/* ---------- 10. À propos ---------- */
const ABOUT = {
  photo:P.maelysPortrait,
  lead:"Je m'appelle Maëlys Lainé. Je suis photographe professionnelle depuis 2020, installée à Chamery, près de Reims.",
  text:[
    "Je photographie en extérieur ou chez vous, selon votre projet : des familles, des couples, des futurs parents, des mariages, des baptêmes et des portraits, notamment de comédiens.",
    "Je suis aussi maman. Cela a changé ma façon de regarder les souvenirs de famille. Ma façon de photographier un couple, un mariage ou un portrait reste la même : avec attention pour ce qui se passe entre les personnes."
  ],
  accompany:[
    ["Je vous guide","Je vous aide à vous placer, je vous propose de marcher, de parler, de vous rapprocher… Vous n'avez pas à savoir poser."],
    ["Je laisse venir le spontané","Entre deux indications, je photographie ce qui arrive : un rire, un enfant qui s'échappe, un regard."],
    ["Je prends le temps du portrait","Nous faisons aussi des images plus composées, dans le cadre et la lumière."]
  ],
  observe:["Les <em>liens</em> entre les personnes","Les <em>gestes</em> spontanés","Le <em>mouvement</em>, et parfois le flou","Le <em>noir et blanc</em>","Des <em>compositions</em> soignées, presque éditoriales"],
  backstage:[
    ph("maelys-coulisses-1","Maëlys règle son appareil photo"),
    ph("coulisses-vignes","Maëlys photographie un couple dans les vignes, au coucher du soleil"),
    ph("maelys-coulisses-4","Maëlys en train de photographier, l'œil dans le viseur"),
    ph("coulisses-riviere","Maëlys accroupie dans l'herbe pour photographier au bord de l'eau"),
    ph("maelys-coulisses-2","Maëlys assise au sol entourée de ses appareils photo"),
    ph("coulisses-vignes-3","Maëlys et un couple dans les vignes, pendant une séance")
  ]   // photos de coulisses : {src, alt} — la section apparaît dès qu'il y en a
};

/* ---------- 11. Questionnaire « Trouver sa séance » ---------- */
const MOMENTS=[["famille","Nous, en famille",P.famille],["couple","Nous deux",P.couple],["grossesse","L'attente d'un bébé",P.grossesse],["naissance","Les premiers jours",P.naissance],["mariage","Notre mariage",P.voile],["bapteme","Un baptême",P.bapteme],["portrait","Un portrait",P.portrait],["conseil","Je ne sais pas encore",null]];
const WHY={
  famille:"Vous voulez garder une trace de votre famille telle qu'elle est aujourd'hui : c'est l'objet de la séance famille.",
  couple:"Une séance à deux, pour vous, sans attendre une occasion particulière.",
  grossesse:"La séance grossesse est pensée pour cette période. Nous définissons ensemble qui sera sur les photos.",
  naissance:"La séance naissance est pensée pour les premiers temps avec votre bébé.",
  mariage:"Pour un mariage, nous définissons ensemble les moments de la journée à photographier.",
  bapteme:"Le baptême a sa propre prestation, centrée sur la cérémonie et votre famille réunie.",
  portrait:"La séance portrait s'adapte à l'usage : personnel, artistique et comédiens, ou professionnel.",
  conseil:"Décrivez-moi simplement ce que vous aimeriez garder : je vous orienterai vers la séance la plus adaptée."
};
const WHEN=[["vite","Dans le mois"],["plus-tard","Dans quelques mois"],["date","À une date précise"],["sais-pas","Je ne sais pas encore"]];
