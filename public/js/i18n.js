/* =====================================================================
   SK Humanity — traductions FR / EN (source unique)
   Chaque texte du site a une clé et ses deux versions côte à côte.
   - Ajouter un texte : ajouter une clé ici, puis data-i18n="clé" sur l'élément HTML.
   - Variables entre accolades : {n}, {d}, {r}, {b}, {p}, {url}.
   - Noms propres et références officielles (SIREN, RNA, JOAFE, El Habib, CotizUp)
     ne sont jamais traduits.
   ===================================================================== */
(function () {
  'use strict';
  const S = {
    "nav.aller-au-contenu": {
      fr: "Aller au contenu",
      en: "Skip to content"
    },
    "nav.aria-navigation-principale": {
      fr: "Navigation principale",
      en: "Main navigation"
    },
    "nav.le-projet": {
      fr: "Le projet",
      en: "The project"
    },
    "nav.transparence": {
      fr: "Transparence",
      en: "Transparency"
    },
    "nav.faire-un-don": {
      fr: "Faire un don",
      en: "Donate"
    },
    "nav.contact": {
      fr: "Contact",
      en: "Contact"
    },
    "nav.aria-navigation-barre-fixe": {
      fr: "Navigation (barre fixe)",
      en: "Navigation (sticky bar)"
    },
    "nav.aria-menu-mobile": {
      fr: "Menu mobile",
      en: "Mobile menu"
    },
    "hero.projet-bangladesh-avec-l": {
      fr: "Projet Bangladesh, avec l'ONG El Habib",
      en: "Bangladesh project, with NGO El Habib"
    },
    "hero.une-aumone-qui-continue": {
      fr: "Une aumône qui <span class=\"soft\">continue de grandir</span> après vous",
      en: "Charity that <span class=\"soft\">keeps growing</span> long after you"
    },
    "hero.suleyman-kabir-humanity-construit": {
      fr: "Suleyman & Kabir Humanity construit, avec l'ONG El Habib, un orphelinat pour 60 enfants, une mosquée et un puits d'eau potable au Bangladesh. Chaque don est tracé, du premier euro jusqu'à la dernière brique.",
      en: "Suleyman & Kabir Humanity is working with our partner NGO El Habib to build an orphanage for 60 children, a mosque and a drinking-water well in Bangladesh. Every donation is traced, from the first euro to the last brick."
    },
    "hero.decouvrir-le-projet": {
      fr: "Découvrir le projet",
      en: "Discover the project"
    },
    "hero.association-loi-1901": {
      fr: "Association loi 1901",
      en: "French non-profit (1901 Act)"
    },
    "hero.journal-officiel": {
      fr: "Journal officiel",
      en: "Official Journal"
    },
    "hero.des-dons-sur-le": {
      fr: "des dons sur le terrain",
      en: "of donations go to the project"
    },
    "hero.100": {
      fr: "100 %",
      en: "100%"
    },
    "hero.alt-fideles-en-priere-devant": {
      fr: "Fidèles en prière devant une mosquée achevée par l'ONG El Habib au Bangladesh",
      en: "Worshippers praying in front of a mosque completed by NGO El Habib in Bangladesh"
    },
    "hero.une-mosquee-achevee-par": {
      fr: "Une mosquée achevée par l'ONG El Habib, déjà au service de tout un village",
      en: "A mosque completed by NGO El Habib, already serving an entire village"
    },
    "hero.collectes": {
      fr: "collectés",
      en: "raised"
    },
    "hero.sur": {
      fr: "sur",
      en: "of"
    },
    "hero.voir-le-chantier": {
      fr: "Voir le chantier",
      en: "See the build"
    },
    "cagnotte.campagne-en-cours": {
      fr: "Campagne en cours",
      en: "Ongoing campaign"
    },
    "cagnotte.bangladesh": {
      fr: "Bangladesh",
      en: "Bangladesh"
    },
    "cagnotte.il-reste": {
      fr: "Il reste",
      en: "Only"
    },
    "cagnotte.a-reunir-pour-lancer": {
      fr: "à réunir pour achever le projet",
      en: "left to raise to complete the project"
    },
    "cagnotte.personnes-ont-deja-donne": {
      fr: "{d} personnes ont déjà donné. ",
      en: "{d} people have already donated. "
    },
    "cagnotte.si-personnes-de-plus": {
      fr: "L'orphelinat et sa madrassa de hifz du Coran sont financés, alhamdulillah. Il reste les kits d'hygiène des orphelins, puis la mosquée et son puits : si {n} personnes de plus offrent 5 € chacune, tout sera financé. Inch'Allah, soyez l'une d'elles.",
      en: "The orphanage and its Quran memorisation madrasa are fully funded, alhamdulillah. Next come the orphans' hygiene kits, then the mosque and its well: if {n} more people give €5 each, everything will be funded. Be one of them, insha’Allah."
    },
    "cagnotte.votre-brique": {
      fr: "Votre brique",
      en: "Your brick"
    },
    "cagnotte.chaque-brique-represente-1": {
      fr: "Chaque brique représente 1 % du chantier, soit {b}.",
      en: "Each brick represents 1% of the build, or {b}."
    },
    "cagnotte.collectes-sur-un-objectif": {
      fr: "collectés sur un objectif de",
      en: "raised towards a goal of"
    },
    "cagnotte.je-pose-ma-brique": {
      fr: "Je pose ma brique",
      en: "Add my brick"
    },
    "cagnotte.voir-le-montant-en": {
      fr: "Voir le montant en direct sur la cagnotte officielle",
      en: "See the live total on our official fundraising page"
    },
    "cagnotte.vous-ne-pouvez-pas": {
      fr: "Vous ne pouvez pas donner ? Partagez",
      en: "Can’t give right now? Share the campaign"
    },
    "cagnotte.aria-partager-sur-whatsapp": {
      fr: "Partager sur WhatsApp",
      en: "Share on WhatsApp"
    },
    "cagnotte.enfants-accueillis-dans-l": {
      fr: "enfants accueillis dans l'orphelinat-madrassa",
      en: "children housed in the orphanage-madrassa"
    },
    "cagnotte.fideles-accueillis-dans-la": {
      fr: "fidèles accueillis dans la future mosquée",
      en: "worshippers the future mosque will hold"
    },
    "cagnotte.puits-d-eau-potable": {
      fr: "puits d'eau potable pour les ablutions et le village",
      en: "drinking-water well for ablutions and the whole village"
    },
    "projet.le-projet-bangladesh": {
      fr: "Le projet Bangladesh",
      en: "The Bangladesh project"
    },
    "projet.un-orphelinat-une-mosquee": {
      fr: "Un orphelinat, une mosquée, un puits",
      en: "An orphanage, a mosque, a well"
    },
    "projet.en-partenariat-avec-l": {
      fr: "En partenariat avec l'ONG El Habib, chaque euro collecté est fléché vers l'un de ces postes, détaillés et chiffrés avec précision.",
      en: "Working with NGO El Habib, we allocate every euro raised to one of these budget lines, each one detailed and precisely costed."
    },
    "projet.budget-total-du-projet": {
      fr: "Budget total du projet",
      en: "Total project budget"
    },
    "projet.aria-repartition-du-budget-orphelinat": {
      fr: "Répartition du budget : orphelinat 12 000 €, mosquée et puits 11 150 €, pack hygiène 2 100 €.",
      en: "Budget split: orphanage €12,000, mosque and well €11,150, hygiene pack €2,100."
    },
    "projet.orphelinat-madrassa-huffaz-al": {
      fr: "Orphelinat & Madrassa Huffaz al-Qur'an",
      en: "Orphanage & Huffaz al-Qur'an Madrassa"
    },
    "projet.un-lieu-de-vie": {
      fr: "Un lieu de vie et d'éducation coranique pour 60 enfants orphelins qui mémoriseront le Livre d'Allah.",
      en: "A home and a Qur’anic school for 60 orphans who will memorise the Book of Allah."
    },
    "projet.47-5-du-budget": {
      fr: "47,5 % du budget",
      en: "47.5% of the budget"
    },
    "projet.mosquee-puits-du-village": {
      fr: "Mosquée & puits du village",
      en: "Village mosque & water well"
    },
    "projet.une-mosquee-de-160": {
      fr: "Une mosquée de 160 à 200 places, équipée de matériel neuf, avec un puits pour les ablutions et l'usage quotidien.",
      en: "A mosque for 160 to 200 worshippers, fitted with new equipment, with a well for ablutions and everyday use."
    },
    "projet.44-2-du-budget": {
      fr: "44,2 % du budget",
      en: "44.2% of the budget"
    },
    "projet.pack-hygiene-confort": {
      fr: "Pack hygiène & confort",
      en: "Hygiene & comfort pack"
    },
    "projet.matelas-oreiller-draps-et": {
      fr: "Matelas, oreiller, draps et produits d'hygiène pour chacun des 60 enfants, soit 35 € par enfant.",
      en: "A mattress, pillow, bedding and hygiene products for each of the 60 children: €35 per child."
    },
    "projet.8-3-du-budget": {
      fr: "8,3 % du budget",
      en: "8.3% of the budget"
    },
    "projet.construction-en-2-a": {
      fr: "Construction en 2 à 3 mois. Photos et vidéos de l'avancement envoyées régulièrement, jusqu'à l'inauguration.",
      en: "Construction takes 2 to 3 months, with regular photo and video updates until the inauguration."
    },
    "terrain.preuves-terrain-ong-el": {
      fr: "Preuves terrain, ONG El Habib",
      en: "Proof from the field, NGO El Habib"
    },
    "terrain.ce-que-l-ong": {
      fr: "Ce que l'ONG El Habib a déjà construit",
      en: "What NGO El Habib has already built"
    },
    "terrain.ces-realisations-sont-le": {
      fr: "Ces réalisations sont le fruit du travail de terrain de l'ONG El Habib, notre partenaire pour le projet Bangladesh : des mosquées achevées et inaugurées par leurs équipes, la preuve qu'une sadaqa jariya peut prendre forme, brique après brique.",
      en: "These projects are the work of NGO El Habib, our field partner for the Bangladesh project: mosques completed and inaugurated by their teams, proof that a sadaqa jariyah can take shape, brick by brick."
    },
    "terrain.alt-vue-aerienne-d-une": {
      fr: "Vue aérienne d'une mosquée terminée et inaugurée avec la communauté",
      en: "Aerial view of a completed mosque inaugurated with the community"
    },
    "terrain.inauguration-d-une-mosquee": {
      fr: "Inauguration d'une mosquée",
      en: "Mosque inauguration"
    },
    "terrain.un-precedent-projet-mene": {
      fr: "Un précédent projet mené à terme par l'ONG El Habib",
      en: "A previous project completed by NGO El Habib"
    },
    "terrain.alt-communaute-entiere-reunie-en": {
      fr: "Communauté entière réunie en prière devant une mosquée nouvellement construite",
      en: "An entire community gathered in prayer in front of a newly built mosque"
    },
    "terrain.premiere-priere-collective": {
      fr: "Première prière collective",
      en: "First congregational prayer"
    },
    "recompenses.celui-qui-initie-une": {
      fr: "« Celui qui initie une bonne pratique en Islam aura sa récompense et la récompense de tous ceux qui la pratiquent après lui, sans que cela ne diminue quoi que ce soit de leurs récompenses. »",
      en: "“Whoever introduces a good practice in Islam will have its reward and the reward of all those who practise it after him, without that diminishing their rewards in any way.”"
    },
    "recompenses.hadith-authentique-sahih-muslim": {
      fr: "Hadith authentique, Sahih Muslim n° 1017",
      en: "Authentic hadith, Sahih Muslim no. 1017"
    },
    "recompenses.un-don-plusieurs-recompenses": {
      fr: "Un don, plusieurs récompenses",
      en: "One donation, multiple rewards"
    },
    "recompenses.pourquoi-ce-projet-cumule": {
      fr: "Pourquoi ce projet cumule des récompenses rares",
      en: "Why this project brings together rare rewards"
    },
    "recompenses.la-sadaqa-jariya": {
      fr: "La Sadaqa Jariya",
      en: "Sadaqa Jariyah"
    },
    "recompenses.une-recompense-qui-continue": {
      fr: "Une récompense qui continue après la mort",
      en: "A reward that continues after death"
    },
    "recompenses.le-soutien-aux-orphelins": {
      fr: "Le soutien aux orphelins",
      en: "Supporting orphans"
    },
    "recompenses.un-foyer-et-une": {
      fr: "Un foyer et une éducation pour 60 enfants",
      en: "A home and an education for 60 children"
    },
    "recompenses.la-construction-d-une": {
      fr: "La construction d'une mosquée et d'un puits",
      en: "Building a mosque and a well"
    },
    "recompenses.un-lieu-de-priere": {
      fr: "Un lieu de prière et de l'eau pour tout un village",
      en: "A place of prayer and water for a whole village"
    },
    "etapes.comment-ca-marche": {
      fr: "Comment ça marche",
      en: "How it works"
    },
    "etapes.de-votre-don-a": {
      fr: "De votre don à la première pierre",
      en: "From your donation to the first stone"
    },
    "etapes.un-circuit-simple-tracable": {
      fr: "Un circuit simple, traçable, et conforme à la réglementation française sur les associations.",
      en: "A simple, traceable process that complies with French non-profit regulations."
    },
    "etapes.vous-donnez": {
      fr: "Vous donnez",
      en: "You donate"
    },
    "etapes.en-ligne-par-carte": {
      fr: "En ligne par carte bancaire, sur notre cagnotte officielle CotizUp, quel que soit le montant.",
      en: "Online by card, whatever the amount, on our official CotizUp fundraising page."
    },
    "etapes.nous-collectons": {
      fr: "Nous collectons",
      en: "We collect"
    },
    "etapes.les-fonds-arrivent-sur": {
      fr: "Les fonds arrivent sur le compte officiel de Suleyman & Kabir Humanity, SIREN 106 087 125.",
      en: "Funds are received in the official account of Suleyman & Kabir Humanity, SIREN 106 087 125."
    },
    "etapes.nous-transferons": {
      fr: "Nous transférons",
      en: "We transfer"
    },
    "etapes.virement-sepa-trace-vers": {
      fr: "Virement SEPA tracé vers l'ONG El Habib, encadré par une convention de partenariat signée.",
      en: "Traceable SEPA bank transfer to NGO El Habib, governed by a signed partnership agreement."
    },
    "etapes.le-terrain-agit": {
      fr: "Le terrain agit",
      en: "Work begins on the ground"
    },
    "etapes.construction-sur-place-avec": {
      fr: "Construction sur place, avec photos, justificatifs et rapports d'avancement partagés avec vous.",
      en: "Construction on site, with photos, receipts and progress reports shared with you."
    },
    "etapes.nos-engagements-envers-vous": {
      fr: "Nos engagements envers vous",
      en: "Our commitments to you"
    },
    "etapes.photos-videos-de-l": {
      fr: "Photos & vidéos de l'avancement",
      en: "Progress photos & videos"
    },
    "etapes.nous-nous-engageons-a": {
      fr: "Nous nous engageons à vous envoyer des photos et vidéos de l'avancement du chantier tout au long de la construction.",
      en: "We will send you photos and videos of the construction throughout the project."
    },
    "etapes.chaque-etape-annoncee": {
      fr: "Chaque étape annoncée",
      en: "Every stage shared"
    },
    "etapes.vous-serez-informe-de": {
      fr: "Vous serez informé de chaque étape de la construction, des fondations aux finitions, au fur et à mesure.",
      en: "You will be kept informed at every stage of construction, from the foundations to the finishing touches."
    },
    "etapes.inauguration-en-direct": {
      fr: "Inauguration en direct",
      en: "Live inauguration"
    },
    "etapes.vous-serez-invite-a": {
      fr: "Vous serez invité à l'inauguration pour accueillir les enfants par vidéo, puis recevrez un rapport complet à la fin du projet.",
      en: "You will be invited to welcome the children by video at the inauguration, and will receive a full report at the end of the project."
    },
    "transparence.votre-confiance-se-verifie": {
      fr: "Votre confiance se vérifie, elle ne se demande pas",
      en: "Trust you can check, not just take our word for"
    },
    "transparence.chaque-virement-vers-l": {
      fr: "Chaque virement vers l'ONG El Habib est documenté. Aucune commission n'est prélevée sur vos dons de sadaqa jariya, seuls les frais de fonctionnement strictement nécessaires sont couverts séparément.",
      en: "Every transfer to NGO El Habib is documented. No commission is deducted from your sadaqa jariyah donations; only strictly necessary running costs are covered separately."
    },
    "transparence.recepisse-prefectoral": {
      fr: "Récépissé préfectoral",
      en: "Prefecture registration receipt"
    },
    "transparence.sous-prefecture-de-mantes": {
      fr: "Sous-préfecture de Mantes-la-Jolie, 3 juin 2026",
      en: "Sub-prefecture of Mantes-la-Jolie, 3 June 2026"
    },
    "transparence.convention-ong-el-habib": {
      fr: "Convention ONG El Habib",
      en: "Partnership agreement with NGO El Habib"
    },
    "transparence.modalites-de-transfert-et": {
      fr: "Modalités de transfert et reporting encadrées",
      en: "Sets out the transfer and reporting terms"
    },
    "transparence.rapport-d-avancement": {
      fr: "Rapport d'avancement",
      en: "Progress report"
    },
    "transparence.publie-a-chaque-etape": {
      fr: "Publié à chaque étape clé du chantier",
      en: "Published at every key construction milestone"
    },
    "transparence.fiche-d-identite-de": {
      fr: "Fiche d'identité de l'association",
      en: "Association fact sheet"
    },
    "transparence.informations-publiques-et-verifiables": {
      fr: "Informations publiques et vérifiables",
      en: "Public, verifiable information"
    },
    "transparence.nom": {
      fr: "Nom",
      en: "Name"
    },
    "transparence.statut": {
      fr: "Statut",
      en: "Status"
    },
    "transparence.annonce-n-2091-9": {
      fr: "Annonce n° 2091, 9 juin 2026",
      en: "Notice no. 2091, 9 June 2026"
    },
    "transparence.pays": {
      fr: "Pays",
      en: "Country"
    },
    "transparence.partenaire-terrain": {
      fr: "Partenaire terrain",
      en: "Field partner"
    },
    "transparence.ong-el-habib": {
      fr: "ONG El Habib",
      en: "NGO El Habib"
    },
    "transparence.president": {
      fr: "Président",
      en: "President"
    },
    "don.faire-un-don": {
      fr: "Faire un don",
      en: "Make a donation"
    },
    "don.chaque-montant-a-un": {
      fr: "Chaque montant a un impact concret",
      en: "Every amount has a real impact"
    },
    "don.choisissez-le-montant-qui": {
      fr: "Choisissez le montant qui vous parle. 100 % est destiné aux trois constructions du projet Bangladesh.",
      en: "Choose the amount that is right for you. 100% goes to the three construction projects in Bangladesh."
    },
    "don.le-don-qui-multiplie": {
      fr: "Le don qui, multiplié par {n} personnes, finance tout le projet.",
      en: "The donation that, multiplied by {n} people, funds the whole project."
    },
    "don.je-donne-5": {
      fr: "Je donne 5 €",
      en: "I give €5"
    },
    "don.de-quoi-financer-des": {
      fr: "De quoi financer des matériaux de construction pour le puits.",
      en: "Enough to fund construction materials for the well."
    },
    "don.je-donne-20": {
      fr: "Je donne 20 €",
      en: "I give €20"
    },
    "don.une-contribution-significative-a": {
      fr: "Une contribution significative à l'orphelinat des 60 enfants.",
      en: "A meaningful contribution to the orphanage for 60 children."
    },
    "don.je-donne-50": {
      fr: "Je donne 50 €",
      en: "I give €50"
    },
    "don.don-en-ligne": {
      fr: "Don en ligne",
      en: "Online donation"
    },
    "don.montant-libre": {
      fr: "Montant libre",
      en: "Any amount"
    },
    "don.choisissez-votre-propre-montant": {
      fr: "Choisissez votre propre montant, chaque euro compte.",
      en: "Choose your own amount: every euro counts."
    },
    "don.paiement-securise-par-carte": {
      fr: "Paiement sécurisé par carte bancaire sur notre cagnotte officielle CotizUp, qui s'ouvre dans un nouvel onglet.",
      en: "Secure card payment on our official CotizUp fundraising page, which opens in a new tab."
    },
    "final.chaque-euro-donne-construit": {
      fr: "Chaque euro donné construit une mosquée, éduque un orphelin, creuse un puits",
      en: "Every euro given builds a mosque, educates an orphan, digs a well"
    },
    "final.que-allah-accepte-de": {
      fr: "Que Allah accepte de chaque donateur et en fasse une lumière pour lui le Jour du Jugement. Amine. En collaboration avec l'ONG El Habib.",
      en: "May Allah accept from every donor and make it a light for them on the Day of Judgement. Ameen. In partnership with NGO El Habib."
    },
    "final.faire-un-don-aujourd": {
      fr: "Faire un don aujourd'hui",
      en: "Donate today"
    },
    "final.nous-contacter": {
      fr: "Nous contacter",
      en: "Contact us"
    },
    "pied.association-humanitaire-loi-1901": {
      fr: "Association humanitaire loi 1901, en collaboration avec l'ONG El Habib, au service des populations vulnérables à travers le monde.",
      en: "French humanitarian non-profit (1901 Act), working with NGO El Habib to serve vulnerable communities around the world."
    },
    "pied.association": {
      fr: "Association",
      en: "Association"
    },
    "pied.informations-legales": {
      fr: "Informations légales",
      en: "Legal information"
    },
    "pied.publiee-au-joafe-annonce": {
      fr: "Publiée au JOAFE, annonce n° 2091<br>Association loi 1901, France",
      en: "Published in the Official Journal (JOAFE), notice no. 2091<br>French non-profit association (1901 Act)"
    },
    "pied.mentions-legales-et-confidentialite": {
      fr: "Mentions légales et confidentialité",
      en: "Legal notice and privacy"
    },
    "pied.lun-ven-9-h": {
      fr: "Lun – Ven, 9 h – 18 h",
      en: "Mon – Fri, 9 am – 6 pm"
    },
    "pied.2026-suleyman-kabir-humanity": {
      fr: "© 2026 Suleyman & Kabir Humanity. Tous droits réservés.",
      en: "© 2026 Suleyman & Kabir Humanity. All rights reserved."
    },
    "pied.qu-allah-accepte-de": {
      fr: "Qu'Allah accepte de chacun d'entre nous",
      en: "May Allah accept from each of us"
    },
    "dock.collectes-sur": {
      fr: "collectés sur",
      en: "raised of"
    },

    /* ---------- Métadonnées SEO ---------- */
    "meta.title": {
      fr: "Suleyman & Kabir Humanity — Orphelinat, mosquée et puits au Bangladesh",
      en: "Suleyman & Kabir Humanity — Orphanage, mosque and well in Bangladesh"
    },
    "meta.desc": {
      fr: "Suleyman & Kabir Humanity construit, avec l'ONG El Habib, un orphelinat pour 60 enfants, une mosquée et un puits d'eau potable au Bangladesh. Chaque don est tracé.",
      en: "Suleyman & Kabir Humanity is working with NGO El Habib to build an orphanage for 60 children, a mosque and a drinking-water well in Bangladesh. Every donation is traced."
    },
    "meta.og-title": {
      fr: "Une aumône qui continue de grandir après vous",
      en: "Charity that keeps growing long after you"
    },
    "legal.meta.title": {
      fr: "Mentions légales et confidentialité · Suleyman & Kabir Humanity",
      en: "Legal notice and privacy · Suleyman & Kabir Humanity"
    },
    "legal.meta.desc": {
      fr: "Mentions légales et politique de confidentialité du site de l'association Suleyman & Kabir Humanity.",
      en: "Legal notice and privacy policy for the website of the Suleyman & Kabir Humanity association."
    },
    "legal.retour": {
      fr: "Retour au site",
      en: "Back to the website"
    },

    /* ---------- Suivi du chantier : lien dans les menus et bandeau de l'accueil ---------- */
    "nav.le-chantier": {
      fr: "Le chantier",
      en: "Construction"
    },
    "pied.suivi-du-chantier": {
      fr: "Suivi du chantier",
      en: "Construction updates"
    },
    "accueil-chantier.kicker": {
      fr: "En direct du chantier",
      en: "Live from the site"
    },
    "accueil-chantier.titre": {
      fr: "Le chantier de Dar As Sakina a commencé",
      en: "Construction of Dar As Sakina has begun"
    },
    "accueil-chantier.texte": {
      fr: "Par la grâce d'Allah, l'orphelinat commence à sortir de terre à Rangpur. Nous partageons chaque étape du chantier en photos et en vidéos, envoyées directement du terrain, pour que chacun puisse suivre avec nous la naissance de cette maison.",
      en: "By the grace of Allah, the orphanage is beginning to rise in Rangpur. We share every stage of the construction in photos and videos, sent straight from the site, so that everyone can follow with us as this home comes to life."
    },
    "accueil-chantier.bouton": {
      fr: "Suivre le chantier",
      en: "Follow the construction"
    },
    "accueil-chantier.derniere": {
      fr: "Dernière étape publiée : {x}",
      en: "Latest stage published: {x}"
    },

    /* ---------- Page Suivi du chantier (/chantier) ---------- */
    "chantier.meta.title": {
      fr: "Suivi du chantier Dar As Sakina · Suleyman & Kabir Humanity",
      en: "Dar As Sakina construction updates · Suleyman & Kabir Humanity"
    },
    "chantier.meta.desc": {
      fr: "Photos et vidéos de chaque étape de la construction de l'orphelinat Dar As Sakina à Rangpur, au Bangladesh, financé par les dons de chacun.",
      en: "Photos and videos of every stage in the construction of the Dar As Sakina orphanage in Rangpur, Bangladesh, funded by the donations of many."
    },
    "chantier.meta.og": {
      fr: "Dar As Sakina : suivez le chantier, étape par étape",
      en: "Dar As Sakina: follow the construction, stage by stage"
    },
    "chantier.kicker": {
      fr: "Suivi du chantier · Rangpur, Bangladesh",
      en: "Construction updates · Rangpur, Bangladesh"
    },
    "chantier.h1": {
      fr: "Dar As Sakina, <span class=\"soft\">brique après brique</span>",
      en: "Dar As Sakina, <span class=\"soft\">brick by brick</span>"
    },
    "chantier.lead": {
      fr: "Par la grâce d'Allah, puis par la générosité de chacun, l'orphelinat Dar As Sakina prend forme. Nous partageons ici chaque étape, en photos et en vidéos venues du terrain, jusqu'au jour où les 60 enfants pousseront la porte de leur nouvelle maison, inch'Allah.",
      en: "By the grace of Allah, and through the generosity of many, the Dar As Sakina orphanage is taking shape. We share every stage here, in photos and videos from the site, until the day the 60 children open the door to their new home, insha'Allah."
    },
    "chantier.voir-derniere": {
      fr: "Voir la dernière étape",
      en: "See the latest stage"
    },
    "chantier.reg-avancement": {
      fr: "Avancement",
      en: "Progress"
    },
    "chantier.reg-medias": {
      fr: "Publiés depuis le terrain",
      en: "Published from the site"
    },
    "chantier.reg-maj": {
      fr: "Dernière mise à jour",
      en: "Last update"
    },
    "chantier.etape-sur": {
      fr: "Étape {n} sur {t}",
      en: "Stage {n} of {t}"
    },
    "chantier.etape": {
      fr: "Étape {n}",
      en: "Stage {n}"
    },
    "chantier.photo-1": {
      fr: "{n} photo",
      en: "{n} photo"
    },
    "chantier.photos": {
      fr: "{n} photos",
      en: "{n} photos"
    },
    "chantier.video-1": {
      fr: "{n} vidéo",
      en: "{n} video"
    },
    "chantier.videos": {
      fr: "{n} vidéos",
      en: "{n} videos"
    },
    "chantier.prochaine": {
      fr: "Prochaine étape : {x}",
      en: "Next stage: {x}"
    },
    "chantier.tout-termine": {
      fr: "Toutes les étapes sont terminées. Alhamdoulillah.",
      en: "Every stage is complete. Alhamdulillah."
    },
    "chantier.statut.terminee": {
      fr: "Terminée",
      en: "Complete"
    },
    "chantier.statut.en-cours": {
      fr: "En cours",
      en: "In progress"
    },
    "chantier.statut.a-venir": {
      fr: "À venir",
      en: "Coming up"
    },
    "chantier.maintenant": {
      fr: "En ce moment",
      en: "Right now"
    },
    "chantier.derniere": {
      fr: "Dernière étape terminée",
      en: "Latest completed stage"
    },
    "chantier.voir-etape": {
      fr: "Voir cette étape en images",
      en: "See this stage in pictures"
    },
    "chantier.tache-faite": {
      fr: "fait",
      en: "done"
    },
    "chantier.avancement.kicker": {
      fr: "Avancement",
      en: "Progress"
    },
    "chantier.avancement.titre": {
      fr: "Où en est le chantier ?",
      en: "How far along is the construction?"
    },
    "chantier.avancement.texte": {
      fr: "Le dessin de l'orphelinat se complète à chaque étape. En blanc, ce qui est terminé ; en doré, ce qui se construit en ce moment ; en pointillés, ce qu'il reste à faire, inch'Allah.",
      en: "The drawing of the orphanage fills in stage by stage. White shows what is finished, gold what is being built right now, and dotted lines what is still to come, insha'Allah."
    },
    "chantier.aria-dessin": {
      fr: "Dessin de l'orphelinat : {p} étape(s) terminée(s) sur {t}.",
      en: "Drawing of the orphanage: {p} of {t} stage(s) complete."
    },
    "chantier.pancarte.kicker": {
      fr: "Notre repère de transparence",
      en: "Our mark of transparency"
    },
    "chantier.pancarte.titre": {
      fr: "Cette pancarte vous accompagne jusqu'à l'inauguration",
      en: "This banner stays with you until opening day"
    },
    "chantier.pancarte.texte": {
      fr: "Elle apparaît sur les photos et les vidéos de chaque étape, du premier coup de pelle jusqu'à l'arrivée des enfants. Quand vous la voyez, vous savez que l'image vient bien du chantier Dar As Sakina.",
      en: "It appears in the photos and videos of every stage, from the first spade of earth to the day the children arrive. When you see it, you know the picture really comes from the Dar As Sakina site."
    },
    "chantier.pancarte.p1-titre": {
      fr: "La même pancarte, à chaque étape",
      en: "The same banner at every stage"
    },
    "chantier.pancarte.p1": {
      fr: "Un repère visuel unique, pour reconnaître le chantier au premier coup d'œil.",
      en: "One visual marker, so you can recognise the site at a glance."
    },
    "chantier.pancarte.p2-titre": {
      fr: "Des images envoyées du terrain",
      en: "Pictures sent from the site"
    },
    "chantier.pancarte.p2": {
      fr: "Photos et vidéos transmises par l'ONG El Habib, notre partenaire sur place.",
      en: "Photos and videos sent by NGO El Habib, our partner on the ground."
    },
    "chantier.pancarte.p3-titre": {
      fr: "Un journal ouvert à tous",
      en: "A journal open to everyone"
    },
    "chantier.pancarte.p3": {
      fr: "Chaque étape reste en ligne, du premier jour jusqu'à l'inauguration.",
      en: "Every stage stays online, from day one until opening day."
    },
    "chantier.pancarte.alt": {
      fr: "Pancarte officielle du chantier : dessin de l'orphelinat Dar As Sakina, « La Maison de la Sérénité », Rangpur, Bangladesh, avec le logo Suleyman & Kabir Humanity",
      en: "Official construction banner: drawing of the Dar As Sakina orphanage, “The House of Serenity”, Rangpur, Bangladesh, with the Suleyman & Kabir Humanity logo"
    },
    "chantier.pancarte.legende": {
      fr: "La pancarte officielle du chantier",
      en: "The official construction banner"
    },
    "chantier.journal.kicker": {
      fr: "Journal du chantier",
      en: "Construction journal"
    },
    "chantier.journal.titre": {
      fr: "Chaque étape, en photos et en vidéos",
      en: "Every stage, in photos and videos"
    },
    "chantier.journal.texte": {
      fr: "De la plus récente à la plus ancienne. Touchez une photo pour l'agrandir.",
      en: "From the most recent to the oldest. Tap a photo to enlarge it."
    },
    "chantier.chargement": {
      fr: "Chargement du journal du chantier…",
      en: "Loading the construction journal…"
    },
    "chantier.vide": {
      fr: "Les premières photos du chantier arrivent très bientôt, inch'Allah.",
      en: "The first photos from the site are coming very soon, insha'Allah."
    },
    "chantier.plus-photos": {
      fr: "+{n}",
      en: "+{n}"
    },
    "chantier.voir-tout": {
      fr: "Voir les {n} photos",
      en: "See all {n} photos"
    },
    "chantier.agrandir": {
      fr: "Agrandir la photo : {x}",
      en: "Enlarge photo: {x}"
    },
    "chantier.agrandir-sans": {
      fr: "Agrandir la photo {i} sur {n}",
      en: "Enlarge photo {i} of {n}"
    },
    "chantier.lire-video": {
      fr: "Lire la vidéo",
      en: "Play the video"
    },
    "chantier.video-youtube": {
      fr: "Vidéo hébergée sur YouTube : elle se charge quand vous la lancez.",
      en: "Video hosted on YouTube: it only loads when you press play."
    },
    "chantier.partager-etape": {
      fr: "Partager cette étape",
      en: "Share this stage"
    },
    "chantier.share-msg": {
      fr: "Dar As Sakina, {x} : suivez la construction d'un orphelinat pour 60 enfants au Bangladesh. {url}",
      en: "Dar As Sakina, {x}: follow the construction of an orphanage for 60 children in Bangladesh. {url}"
    },
    "chantier.a-venir.kicker": {
      fr: "La suite",
      en: "What comes next"
    },
    "chantier.a-venir.titre": {
      fr: "Les prochaines étapes",
      en: "The next stages"
    },
    "chantier.a-venir.texte": {
      fr: "Elles seront publiées ici, avec leurs photos et leurs vidéos, au fil de la construction.",
      en: "They will be published here, with their photos and videos, as construction progresses."
    },
    "chantier.cta.titre": {
      fr: "Que chaque brique soit une sadaqa jariya",
      en: "May every brick be a lasting charity"
    },
    "chantier.cta.texte": {
      fr: "La phase 1 est financée, alhamdulillah. Chacun, selon ses moyens, peut maintenant prendre part à la suite : les kits d'hygiène des 60 enfants, puis la mosquée et le puits du village.",
      en: "Phase 1 is funded, alhamdulillah. Everyone, according to their means, can now take part in what comes next: hygiene kits for the 60 children, then the village mosque and well."
    },
    "chantier.cta.projet": {
      fr: "Découvrir tout le projet",
      en: "Discover the whole project"
    },
    "chantier.dock": {
      fr: "Chantier : étape {n} sur {t}",
      en: "Construction: stage {n} of {t}"
    },
    "chantier.lb.aria": {
      fr: "Visionneuse de photos",
      en: "Photo viewer"
    },
    "chantier.lb.fermer": {
      fr: "Fermer",
      en: "Close"
    },
    "chantier.lb.prec": {
      fr: "Photo précédente",
      en: "Previous photo"
    },
    "chantier.lb.suiv": {
      fr: "Photo suivante",
      en: "Next photo"
    },
    "chantier.noscript": {
      fr: "Le journal du chantier a besoin de JavaScript pour afficher les photos et les vidéos.",
      en: "The construction journal needs JavaScript to show the photos and videos."
    },

    /* ---------- Textes générés par le script ---------- */
    "js.donors": {
      fr: "{n} donateurs déjà mobilisés",
      en: "{n} donors have already given"
    },
    "js.copy": {
      fr: "Copier le lien",
      en: "Copy link"
    },
    "js.copied": {
      fr: "Lien copié",
      en: "Link copied"
    },
    "js.copy-fail": {
      fr: "Copie impossible : copiez l’adresse du navigateur",
      en: "Couldn’t copy: please copy the address from your browser"
    },
    "js.releve": {
      fr: "Montant relevé sur la cagnotte officielle le {d}",
      en: "Amount taken from the official fundraising page on {d}"
    },
    "js.wall": {
      fr: "Mur de 100 briques : {p} % financé, il reste {r}.",
      en: "Wall of 100 bricks: {p}% funded, {r} still to raise."
    },
    "js.share": {
      fr: "{n} dons de 5 € suffisent pour boucler cette Sadaqa Jariya (orphelinat, mosquée et puits au Bangladesh). Chaque euro compte : {url}",
      en: "Just {n} donations of €5 will complete this Sadaqa Jariyah (orphanage, mosque and well in Bangladesh). Every euro counts: {url}"
    },
    "js.menu-open": {
      fr: "Ouvrir le menu",
      en: "Open menu"
    },
    "js.menu-close": {
      fr: "Fermer le menu",
      en: "Close menu"
    }
  };

  const LANGS = ['fr', 'en'];
  const STORE = 'skh-lang';

  /* Texte d'une clé dans une langue, avec variables {x} ; repli sur le français si la clé manque. */
  function t(key, lang, vars) {
    const entry = S[key];
    let s = entry ? (entry[lang] != null ? entry[lang] : entry.fr) : '';
    if (!entry && window.console) console.warn('[i18n] clé manquante :', key);
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }

  /* Langue de départ : ?lang= dans l'adresse, sinon choix mémorisé, sinon langue du navigateur. */
  function initialLang() {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (LANGS.includes(fromUrl)) return fromUrl;
    try { const saved = localStorage.getItem(STORE); if (LANGS.includes(saved)) return saved; } catch (e) { /* stockage indisponible */ }
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'fr';
    return /^fr\b/i.test(nav) ? 'fr' : 'en';
  }
  function saveLang(lang) { try { localStorage.setItem(STORE, lang); } catch (e) { /* stockage indisponible */ } }

  /* Applique une langue à toute la page : textes, libellés d'accessibilité, alt, lang, métadonnées.
     Les éléments à gabarit ({n}…) sont laissés au script de la page (data-i18n-template). */
  function apply(lang, meta) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      if (!el.hasAttribute('data-i18n-template')) el.innerHTML = t(el.dataset.i18n, lang);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria, lang)));
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => el.setAttribute('alt', t(el.dataset.i18nAlt, lang)));
    document.querySelectorAll('.lang button[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    if (meta) {
      if (meta.title) document.title = t(meta.title, lang);
      const set = (sel, val) => { const el = document.querySelector(sel); if (el && val) el.setAttribute('content', val); };
      if (meta.desc) set('meta[name="description"]', t(meta.desc, lang));
      if (meta.ogTitle) set('meta[property="og:title"]', t(meta.ogTitle, lang));
      if (meta.desc) set('meta[property="og:description"]', t(meta.desc, lang));
      set('meta[property="og:locale"]', lang === 'en' ? 'en_GB' : 'fr_FR');
      set('meta[property="og:locale:alternate"]', lang === 'en' ? 'fr_FR' : 'en_GB');
    }
  }

  window.SKH_I18N = { strings: S, langs: LANGS, t, initialLang, saveLang, apply };
})();
