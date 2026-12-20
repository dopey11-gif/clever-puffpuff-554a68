(() => {
  /* ---------- Traductions (FR = texte d'origine des pages) ---------- */
  const T = {
    // Navigation & interface
    "Accueil": ["Home", "Startseite"],
    "À propos": ["About", "Über uns"],
    "Services": ["Services", "Leistungen"],
    "Destinations": ["Destinations", "Zielländer"],
    "Comment ça marche": ["How it works", "So funktioniert's"],
    "Contact": ["Contact", "Kontakt"],
    "Navigation principale": ["Main navigation", "Hauptnavigation"],
    "Ouvrir le menu": ["Open menu", "Menü öffnen"],
    "Fermer le menu": ["Close menu", "Menü schließen"],

    // Accueil
    "Votre partenaire de confiance pour le transport international.": ["Your trusted partner for international transport.", "Ihr zuverlässiger Partner für internationale Transporte."],
    "ZK Global Shipping & Logistics vous accompagne dans vos opérations d'expédition avec une approche fondée sur le sérieux, la fiabilité et l'engagement.": ["ZK Global Shipping & Logistics supports your shipping operations with an approach built on professionalism, reliability and commitment.", "ZK Global Shipping & Logistics begleitet Ihre Versandvorhaben mit einem Ansatz, der auf Seriosität, Zuverlässigkeit und Engagement beruht."],
    "✉ Envoyer un e-mail": ["✉ \u00a0 Send an email", "✉ \u00a0 E-Mail senden"],
    "◉ Contacter sur WhatsApp": ["◉ \u00a0 Contact us on WhatsApp", "◉ \u00a0 Über WhatsApp kontaktieren"],
    "Une approche engagée": ["A committed approach", "Ein engagierter Ansatz"],
    "Un accompagnement orienté vers vos besoins d'expédition.": ["Support focused on your shipping needs.", "Eine Begleitung, die sich an Ihrem Versandbedarf orientiert."],
    "Des solutions adaptées": ["Tailored solutions", "Passende Lösungen"],
    "Des prestations pour véhicules, conteneurs et marchandises.": ["Services for vehicles, containers and goods.", "Leistungen für Fahrzeuge, Container und Waren."],
    "Une vision internationale": ["An international vision", "Eine internationale Vision"],
    "Une passerelle logistique entre l'Europe et l'Afrique.": ["A logistics bridge between Europe and Africa.", "Eine logistische Brücke zwischen Europa und Afrika."],
    "NOS DOMAINES D'ACTIVITÉ": ["OUR AREAS OF ACTIVITY", "UNSERE TÄTIGKEITSBEREICHE"],
    "Des solutions pour vos": ["Solutions for your", "Lösungen für Ihre"],
    "expéditions.": ["shipments.", "Sendungen."],
    "Découvrez les principaux services proposés par ZK Global Shipping & Logistics.": ["Discover the main services offered by ZK Global Shipping & Logistics.", "Entdecken Sie die wichtigsten Leistungen von ZK Global Shipping & Logistics."],
    "Exportation de véhicules": ["Vehicle export", "Fahrzeugexport"],
    "Exportation de voitures, SUV, camions et autres types de véhicules.": ["Export of cars, SUVs, trucks and other types of vehicles.", "Export von Pkw, SUVs, Lkw und anderen Fahrzeugtypen."],
    "Découvrir le service": ["Discover the service", "Leistung entdecken"],
    "Transport de conteneurs": ["Container shipping", "Containertransport"],
    "Solutions en conteneurs 20 et 40 pieds, LCL et FCL.": ["20 ft and 40 ft container solutions, LCL and FCL.", "Lösungen mit 20- und 40-Fuß-Containern, LCL und FCL."],
    "04 / FRET": ["04 / FREIGHT", "04 / FRACHT"],
    "Transport RoRo": ["RoRo shipping", "RoRo-Transport"],
    "Transport maritime de véhicules et d'équipements roulants.": ["Sea transport of vehicles and rolling equipment.", "Seetransport von Fahrzeugen und rollendem Gerät."],
    "Marchandises générales": ["General cargo", "Stückgut"],
    "Effets personnels, biens ménagers et marchandises professionnelles.": ["Personal effects, household goods and business goods.", "Persönliche Gegenstände, Hausrat und gewerbliche Waren."],

    // Pied de page
    "Votre cargaison, notre engagement.": ["Your cargo, our commitment.", "Ihre Fracht, unser Engagement."],
    "Parlons de votre expédition": ["Let's talk about your shipment", "Sprechen wir über Ihre Sendung"],
    "Un véhicule, un conteneur ou des marchandises à expédier vers l'Afrique ? Échangeons sur votre projet.": ["A vehicle, a container or goods to ship to Africa? Let's discuss your project.", "Ein Fahrzeug, ein Container oder Waren für Afrika? Sprechen wir über Ihr Vorhaben."],
    "Coordonnées": ["Contact details", "Kontaktdaten"],
    "Informations légales": ["Legal information", "Rechtliche Angaben"],
    "Nom commercial :": ["Trade name:", "Handelsname:"],
    "Forme juridique :": ["Legal form:", "Rechtsform:"],
    "Entreprise Individuelle (EI) – Micro-entrepreneur": ["Sole proprietorship (EI) – Micro-entrepreneur", "Einzelunternehmen (EI) – Kleinunternehmer (Micro-entrepreneur)"],
    "SIREN :": ["SIREN:", "SIREN:"],
    "SIRET :": ["SIRET:", "SIRET:"],
    "APE :": ["APE code:", "APE-Code:"],
    "Adresse :": ["Address:", "Adresse:"],
    "E-mail :": ["Email:", "E-Mail:"],
    "WhatsApp :": ["WhatsApp:", "WhatsApp:"],
    "ZK GLOBAL SHIPPING & LOGISTICS. Tous droits réservés.": ["ZK GLOBAL SHIPPING & LOGISTICS. All rights reserved.", "ZK GLOBAL SHIPPING & LOGISTICS. Alle Rechte vorbehalten."],

    // À propos
    "À PROPOS": ["ABOUT", "ÜBER"],
    "DE NOUS": ["US", "UNS"],
    "Une vision internationale. Un engagement professionnel.": ["An international vision. A professional commitment.", "Eine internationale Vision. Ein professionelles Engagement."],
    "QUI SOMMES-NOUS ?": ["WHO ARE WE?", "WER SIND WIR?"],
    "Une entreprise française tournée vers": ["A French company with an", "Ein französisches Unternehmen mit"],
    "l'international.": ["international outlook.", "internationaler Ausrichtung."],
    "ZK Global Shipping & Logistics est une entreprise française spécialisée dans l'organisation et la coordination de solutions de transport international.": ["ZK Global Shipping & Logistics is a French company specialising in the organisation and coordination of international transport solutions.", "ZK Global Shipping & Logistics ist ein französisches Unternehmen, das sich auf die Organisation und Koordination internationaler Transportlösungen spezialisiert hat."],
    "Notre activité consiste à accompagner les particuliers et les entreprises dans leurs projets d'expédition entre l'Europe et l'Afrique, en travaillant avec des partenaires spécialisés dans le transport maritime et la logistique.": ["We support individuals and businesses with their shipping projects between Europe and Africa, working with partners specialised in sea freight and logistics.", "Wir begleiten Privatpersonen und Unternehmen bei ihren Versandprojekten zwischen Europa und Afrika und arbeiten dabei mit Partnern zusammen, die auf Seefracht und Logistik spezialisiert sind."],
    "Nous accordons une importance particulière à la qualité du service, à la transparence des échanges et au suivi de chaque demande.": ["We place particular importance on service quality, transparent communication and the follow-up of every request.", "Besonderen Wert legen wir auf Servicequalität, transparente Kommunikation und die Betreuung jeder Anfrage."],
    "NOTRE MISSION": ["OUR MISSION", "UNSERE MISSION"],
    "Faciliter vos expéditions avec": ["Making your shipments easier with", "Ihre Sendungen erleichtern – mit"],
    "professionnalisme.": ["professionalism.", "Professionalität."],
    "Faciliter l'accès aux solutions de transport international en proposant un accompagnement professionnel, une communication claire et une coordination adaptée aux besoins de chaque client.": ["To make international transport solutions more accessible by offering professional support, clear communication and coordination tailored to each client's needs.", "Den Zugang zu internationalen Transportlösungen erleichtern – durch professionelle Begleitung, klare Kommunikation und eine Koordination, die auf die Bedürfnisse jedes Kunden abgestimmt ist."],
    "NOTRE VISION": ["OUR VISION", "UNSERE VISION"],
    "Construire des relations durables et": ["Building lasting and", "Dauerhafte und"],
    "fiables.": ["reliable relationships.", "verlässliche Beziehungen aufbauen."],
    "Développer un réseau international de partenaires fiables et contribuer à simplifier les échanges commerciaux et logistiques entre l'Europe et l'Afrique.": ["To develop an international network of reliable partners and help simplify trade and logistics between Europe and Africa.", "Ein internationales Netzwerk zuverlässiger Partner aufbauen und dazu beitragen, Handel und Logistik zwischen Europa und Afrika zu vereinfachen."],
    "NOS VALEURS": ["OUR VALUES", "UNSERE WERTE"],
    "Les principes qui guident": ["The principles that guide", "Die Grundsätze, die"],
    "notre approche.": ["our approach.", "unser Handeln leiten."],
    "Professionnalisme": ["Professionalism", "Professionalität"],
    "Une approche sérieuse et structurée dans l'étude et la coordination de chaque demande.": ["A serious, structured approach to reviewing and coordinating every request.", "Ein seriöser und strukturierter Ansatz bei der Prüfung und Koordination jeder Anfrage."],
    "Transparence": ["Transparency", "Transparenz"],
    "Des informations claires à chaque étape et des échanges fondés sur la confiance.": ["Clear information at every step and communication built on trust.", "Klare Informationen in jeder Phase und ein Austausch, der auf Vertrauen beruht."],
    "Engagement": ["Commitment", "Engagement"],
    "Une attention particulière portée aux demandes de nos clients et à la qualité du suivi.": ["Close attention to our clients' requests and to the quality of follow-up.", "Besondere Aufmerksamkeit für die Anliegen unserer Kunden und die Qualität der Betreuung."],
    "Coopération": ["Cooperation", "Zusammenarbeit"],
    "Un réseau de partenaires spécialisés mobilisé en fonction de la nature des opérations et des possibilités de transport.": ["A network of specialised partners, engaged according to the nature of each operation and the transport options available.", "Ein Netzwerk spezialisierter Partner, das je nach Art des Auftrags und den Transportmöglichkeiten eingesetzt wird."],

    // Services
    "NOS SOLUTIONS LOGISTIQUES": ["OUR LOGISTICS SOLUTIONS", "UNSERE LOGISTIKLÖSUNGEN"],
    "NOS": ["OUR", "UNSERE"],
    "SERVICES": ["SERVICES", "LEISTUNGEN"],
    "Des solutions de transport adaptées à vos besoins.": ["Transport solutions tailored to your needs.", "Transportlösungen, die zu Ihrem Bedarf passen."],
    "CE QUE NOUS PROPOSONS": ["WHAT WE OFFER", "WAS WIR ANBIETEN"],
    "Une coordination adaptée à": ["Coordination tailored to", "Eine Koordination, abgestimmt auf"],
    "chaque cargaison.": ["every cargo.", "jede Fracht."],
    "Nous mettons en relation les particuliers et les professionnels avec des partenaires spécialisés dans le transport maritime et la logistique internationale.": ["We connect individuals and businesses with partners specialised in sea freight and international logistics.", "Wir bringen Privat- und Geschäftskunden mit Partnern zusammen, die auf Seefracht und internationale Logistik spezialisiert sind."],
    "SERVICE 01": ["SERVICE 01", "LEISTUNG 01"],
    "SERVICE 02": ["SERVICE 02", "LEISTUNG 02"],
    "SERVICE 03": ["SERVICE 03", "LEISTUNG 03"],
    "SERVICE 04": ["SERVICE 04", "LEISTUNG 04"],
    "Nous coordonnons les demandes d'expédition de véhicules depuis l'Europe vers différentes destinations africaines, selon les itinéraires et les disponibilités de nos partenaires.": ["We coordinate vehicle shipping requests from Europe to various African destinations, depending on our partners' routes and availability.", "Wir koordinieren Anfragen für den Fahrzeugversand von Europa in verschiedene afrikanische Zielländer – je nach Routen und Verfügbarkeit unserer Partner."],
    "Véhicules particuliers": ["Passenger vehicles", "Pkw"],
    "Voitures utilitaires": ["Commercial vehicles", "Nutzfahrzeuge"],
    "Véhicules d'occasion": ["Used vehicles", "Gebrauchtfahrzeuge"],
    "Expédition en conteneur ou par RoRo, selon disponibilité": ["Shipping by container or RoRo, subject to availability", "Versand per Container oder RoRo, je nach Verfügbarkeit"],
    "Nous accompagnons vos projets d'expédition en conteneurs de différentes capacités, selon le volume et la nature des marchandises.": ["We support your shipping projects with containers of different capacities, depending on the volume and type of goods.", "Wir begleiten Ihre Versandprojekte mit Containern unterschiedlicher Größe – je nach Volumen und Art der Waren."],
    "Conteneurs 20 pieds": ["20 ft containers", "20-Fuß-Container"],
    "Conteneurs 40 pieds": ["40 ft containers", "40-Fuß-Container"],
    "FCL — conteneur complet": ["FCL — full container load", "FCL — Komplettcontainer"],
    "LCL — groupage maritime, selon disponibilité": ["LCL — groupage sea freight, subject to availability", "LCL — Sammelcontainer, je nach Verfügbarkeit"],
    "Le transport RoRo (Roll-on/Roll-off) permet l'embarquement de véhicules sur des navires spécialement conçus pour ce type de transport. Nous coordonnons les demandes et réservations avec nos partenaires spécialisés.": ["RoRo (Roll-on/Roll-off) shipping means vehicles are driven onto vessels specially designed for this type of transport. We coordinate requests and bookings with our specialised partners.", "Beim RoRo-Transport (Roll-on/Roll-off) werden Fahrzeuge auf eigens dafür gebaute Schiffe gefahren. Wir koordinieren Anfragen und Buchungen mit unseren spezialisierten Partnern."],
    "Nous accompagnons l'organisation du transport de différentes catégories de marchandises :": ["We help organise the transport of various categories of goods:", "Wir unterstützen die Organisation des Transports verschiedener Warenarten:"],
    "Effets personnels": ["Personal effects", "Persönliche Gegenstände"],
    "Meubles et articles ménagers": ["Furniture and household items", "Möbel und Haushaltswaren"],
    "Pneumatiques": ["Tyres", "Reifen"],
    "Marchandises commerciales": ["Commercial goods", "Handelswaren"],
    "Colis et autres marchandises acceptées par les transporteurs partenaires": ["Parcels and other goods accepted by partner carriers", "Pakete und andere von den Partnerspediteuren akzeptierte Waren"],
    "ACCOMPAGNEMENT": ["SUPPORT", "BEGLEITUNG"],
    "Préparation et coordination": ["Preparation and coordination", "Vorbereitung und Koordination"],
    "De la première demande à la coordination avec le partenaire chargé du transport, nous vous accompagnons dans la préparation de votre dossier et la compréhension des prochaines étapes.": ["From your first request to coordination with the transport partner, we help you prepare your file and understand the next steps.", "Von der ersten Anfrage bis zur Abstimmung mit dem Transportpartner unterstützen wir Sie bei der Vorbereitung Ihrer Unterlagen und erklären Ihnen die nächsten Schritte."],
    "Chaque demande est étudiée selon la nature de la marchandise, le trajet, les exigences documentaires et les possibilités de transport. Les prestations et disponibilités doivent être confirmées par les partenaires concernés.": ["Each request is assessed according to the type of goods, the route, documentation requirements and transport options. Services and availability must be confirmed by the partners concerned.", "Jede Anfrage wird nach Art der Ware, Strecke, Dokumentenanforderungen und Transportmöglichkeiten geprüft. Leistungen und Verfügbarkeiten müssen von den jeweiligen Partnern bestätigt werden."],

    // Destinations
    "NOTRE COUVERTURE GÉOGRAPHIQUE": ["OUR GEOGRAPHIC COVERAGE", "UNSERE GEOGRAFISCHE ABDECKUNG"],
    "DESTINATIONS": ["DESTINATIONS", "ZIELLÄNDER"],
    "L'Europe connectée à l'Afrique.": ["Europe connected to Africa.", "Europa verbunden mit Afrika."],
    "EUROPE → AFRIQUE": ["EUROPE → AFRICA", "EUROPA → AFRIKA"],
    "Des demandes d'expédition vers": ["Shipping requests to", "Versandanfragen in"],
    "plusieurs marchés africains.": ["several African markets.", "mehrere afrikanische Märkte."],
    "Nous coordonnons des demandes d'expédition depuis la France et d'autres pays européens vers plusieurs destinations en Afrique de l'Ouest et en Afrique centrale.": ["We coordinate shipping requests from France and other European countries to several destinations in West and Central Africa.", "Wir koordinieren Versandanfragen aus Frankreich und anderen europäischen Ländern in mehrere Zielländer in West- und Zentralafrika."],
    "Afrique de l'Ouest": ["West Africa", "Westafrika"],
    "Afrique centrale": ["Central Africa", "Zentralafrika"],
    "Bénin": ["Benin", "Benin"],
    "Côte d'Ivoire": ["Côte d'Ivoire", "Elfenbeinküste"],
    "Guinée": ["Guinea", "Guinea"],
    "Sénégal": ["Senegal", "Senegal"],
    "Port de Cotonou": ["Port of Cotonou", "Hafen Cotonou"],
    "Port de Lomé": ["Port of Lomé", "Hafen Lomé"],
    "Port d'Abidjan": ["Port of Abidjan", "Hafen Abidjan"],
    "Port de Tema": ["Port of Tema", "Hafen Tema"],
    "Port de Lagos": ["Port of Lagos", "Hafen Lagos"],
    "Port de Conakry": ["Port of Conakry", "Hafen Conakry"],
    "Port de Libreville": ["Port of Libreville", "Hafen Libreville"],
    "Port de Dakar": ["Port of Dakar", "Hafen Dakar"],
    "Les itinéraires, ports de départ, compagnies maritimes, tarifs et délais dépendent de la disponibilité et de la confirmation de nos partenaires. La présence d'une destination dans cette liste ne constitue pas une confirmation de départ immédiat ou de desserte permanente.": ["Routes, ports of departure, shipping lines, rates and lead times depend on our partners' availability and confirmation. The presence of a destination on this list does not confirm an immediate departure or a permanent service.", "Routen, Abfahrtshäfen, Reedereien, Preise und Laufzeiten hängen von der Verfügbarkeit und Bestätigung unserer Partner ab. Die Nennung eines Ziellandes in dieser Liste bedeutet keine Bestätigung einer sofortigen Abfahrt oder einer dauerhaften Verbindung."],

    // Comment ça marche
    "VOTRE EXPÉDITION, ÉTAPE PAR ÉTAPE": ["YOUR SHIPMENT, STEP BY STEP", "IHRE SENDUNG, SCHRITT FÜR SCHRITT"],
    "COMMENT ÇA": ["HOW IT", "SO"],
    "MARCHE ?": ["WORKS", "FUNKTIONIERT'S"],
    "Un processus simple en quelques étapes.": ["A simple process in a few steps.", "Ein einfacher Ablauf in wenigen Schritten."],
    "VOTRE PARCOURS CLIENT": ["YOUR CUSTOMER JOURNEY", "IHR WEG ALS KUNDE"],
    "De votre première demande à la": ["From your first request to", "Von Ihrer ersten Anfrage bis zur"],
    "coordination de l'expédition.": ["shipment coordination.", "Koordination des Versands."],
    "Nous recueillons les informations utiles, étudions les possibilités auprès de nos partenaires et vous communiquons les étapes à suivre.": ["We gather the relevant information, review the options with our partners and tell you the steps to follow.", "Wir sammeln die nötigen Informationen, prüfen die Möglichkeiten mit unseren Partnern und teilen Ihnen die nächsten Schritte mit."],
    "Contactez-nous": ["Contact us", "Kontaktieren Sie uns"],
    "Envoyez votre demande sur WhatsApp en indiquant votre ville de départ, votre destination et le type de marchandise.": ["Send your request on WhatsApp with your departure city, your destination and the type of goods.", "Senden Sie Ihre Anfrage per WhatsApp mit Abfahrtsort, Zielort und Art der Ware."],
    "Étude de votre demande": ["Review of your request", "Prüfung Ihrer Anfrage"],
    "Nous examinons les informations communiquées et consultons nos partenaires afin d'identifier les solutions de transport possibles.": ["We review the information provided and consult our partners to identify possible transport solutions.", "Wir prüfen Ihre Angaben und beraten uns mit unseren Partnern, um mögliche Transportlösungen zu finden."],
    "Proposition de transport": ["Transport proposal", "Transportangebot"],
    "Nous vous communiquons les options disponibles, les conditions et le tarif proposé, après confirmation des informations nécessaires.": ["We share the available options, terms and proposed rate once the necessary information has been confirmed.", "Nach Bestätigung der nötigen Angaben teilen wir Ihnen die verfügbaren Optionen, Bedingungen und den angebotenen Preis mit."],
    "Confirmation de la réservation": ["Booking confirmation", "Buchungsbestätigung"],
    "Après votre accord, les modalités de réservation et les prochaines étapes vous sont communiquées.": ["Once you agree, we send you the booking terms and the next steps.", "Nach Ihrer Zustimmung erhalten Sie die Buchungsmodalitäten und die nächsten Schritte."],
    "Coordination de l'expédition": ["Shipment coordination", "Koordination des Versands"],
    "Nous coordonnons votre dossier avec le partenaire chargé du transport et vous informons des étapes prévues.": ["We coordinate your file with the transport partner and keep you informed of the planned steps.", "Wir koordinieren Ihren Auftrag mit dem Transportpartner und informieren Sie über die geplanten Schritte."],
    "Les tarifs, itinéraires, délais, réservations et modalités opérationnelles sont communiqués après étude de votre dossier et confirmation par les partenaires concernés.": ["Rates, routes, lead times, bookings and operational terms are provided after your file has been reviewed and confirmed by the partners concerned.", "Preise, Routen, Laufzeiten, Buchungen und betriebliche Modalitäten werden nach Prüfung Ihres Auftrags und Bestätigung durch die jeweiligen Partner mitgeteilt."],

    // Contact
    "CONTACTEZ-": ["CONTACT ", "KONTAKTIEREN SIE "],
    "NOUS": ["US", "UNS"],
    "Parlons de votre projet d'expédition.": ["Let's talk about your shipping project.", "Sprechen wir über Ihr Versandvorhaben."],
    "NOUS SOMMES À VOTRE ÉCOUTE": ["WE ARE HERE TO LISTEN", "WIR SIND FÜR SIE DA"],
    "Décrivons ensemble votre": ["Let's define your", "Beschreiben wir gemeinsam Ihren"],
    "besoin de transport.": ["transport needs together.", "Transportbedarf."],
    "Vous souhaitez expédier un véhicule, un conteneur ou des marchandises vers l'Afrique ? Notre équipe est à votre disposition pour étudier votre demande et vous orienter vers une solution adaptée.": ["Want to ship a vehicle, a container or goods to Africa? Our team is available to review your request and guide you towards a suitable solution.", "Sie möchten ein Fahrzeug, einen Container oder Waren nach Afrika versenden? Unser Team prüft gerne Ihre Anfrage und zeigt Ihnen eine passende Lösung auf."],
    "Téléphone": ["Phone", "Telefon"],
    "Appelez notre agence": ["Call our agency", "Rufen Sie uns an"],
    "E-mail": ["Email", "E-Mail"],
    "Écrivez-nous": ["Write to us", "Schreiben Sie uns"],
    "Adresse professionnelle": ["Business address", "Geschäftsadresse"],
    "Notre adresse": ["Our address", "Unsere Adresse"],
    "Envoyer un e-mail ↗": ["Send an email ↗", "E-Mail senden ↗"],
    "Contacter sur WhatsApp ↗": ["Contact us on WhatsApp ↗", "Über WhatsApp kontaktieren ↗"],

    // Attributs (alt, descriptions)
    "Conteneurs maritimes empilés dans un terminal portuaire": ["Shipping containers stacked in a port terminal", "Gestapelte Seecontainer in einem Hafenterminal"],
    "ZK Global Shipping & Logistics : solutions d’expédition et de transport international entre l’Europe et l’Afrique.": ["ZK Global Shipping & Logistics: shipping and international transport solutions between Europe and Africa.", "ZK Global Shipping & Logistics: Versand- und internationale Transportlösungen zwischen Europa und Afrika."],
    "Découvrez ZK Global Shipping & Logistics, entreprise française spécialisée dans la coordination du transport international entre l’Europe et l’Afrique.": ["Discover ZK Global Shipping & Logistics, a French company specialising in coordinating international transport between Europe and Africa.", "Lernen Sie ZK Global Shipping & Logistics kennen, ein französisches Unternehmen für die Koordination internationaler Transporte zwischen Europa und Afrika."],
    "Exportation de véhicules, transport de conteneurs, RoRo et marchandises générales.": ["Vehicle export, container shipping, RoRo and general cargo.", "Fahrzeugexport, Containertransport, RoRo und Stückgut."],
    "Destinations africaines proposées sous réserve des itinéraires et disponibilités des partenaires.": ["African destinations offered subject to partner routes and availability.", "Afrikanische Zielländer, vorbehaltlich der Routen und Verfügbarkeit unserer Partner."],
    "Découvrez les étapes de prise de contact, étude, proposition, réservation et coordination de votre expédition.": ["Discover the steps: first contact, review, proposal, booking and coordination of your shipment.", "Die Schritte im Überblick: Kontakt, Prüfung, Angebot, Buchung und Koordination Ihrer Sendung."],
    "Contactez ZK Global Shipping & Logistics pour étudier votre projet d’expédition de l’Europe vers l’Afrique.": ["Contact ZK Global Shipping & Logistics to discuss your shipping project from Europe to Africa.", "Kontaktieren Sie ZK Global Shipping & Logistics, um Ihr Versandvorhaben von Europa nach Afrika zu besprechen."]
  };

  const LANGS = ['fr', 'en', 'de'];
  const STORE = 'zk-lang';
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const tr = (fr, lang) => {
    if (lang === 'fr') return fr;
    const e = T[norm(fr)];
    return e ? e[LANGS.indexOf(lang) - 1] : fr;
  };

  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => (n.parentElement && /^(SCRIPT|STYLE|OPTION)$/.test(n.parentElement.tagName)) || !T[norm(n.nodeValue)]
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  let node;
  while ((node = walker.nextNode())) textNodes.push({ node, fr: node.nodeValue });

  const attrTargets = [];
  document.querySelectorAll('[alt],[aria-label]').forEach(el => ['alt', 'aria-label'].forEach(a => {
    const v = el.getAttribute(a);
    if (v && T[norm(v)]) attrTargets.push({ el, a, fr: v });
  }));
  const meta = document.querySelector('meta[name="description"]');
  const metaFr = meta ? meta.content : '';
  const titleFr = document.title;

  let current = 'fr';
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const select = document.getElementById('site-language');

  const setToggleLabel = open => {
    if (toggle) toggle.setAttribute('aria-label', tr(open ? 'Fermer le menu' : 'Ouvrir le menu', current));
  };

  const apply = lang => {
    if (!LANGS.includes(lang)) lang = 'fr';
    current = lang;
    document.documentElement.lang = lang;
    textNodes.forEach(({ node, fr }) => {
      if (lang === 'fr') { node.nodeValue = fr; return; }
      const lead = fr.match(/^\s*/)[0], trail = fr.match(/\s*$/)[0];
      node.nodeValue = lead + tr(fr, lang) + trail;
    });
    attrTargets.forEach(({ el, a, fr }) => el.setAttribute(a, tr(fr, lang)));
    if (meta) meta.content = tr(metaFr, lang);
    const parts = titleFr.split(' | ');
    document.title = [tr(parts[0], lang)].concat(parts.slice(1)).join(' | ');
    setToggleLabel(toggle && toggle.getAttribute('aria-expanded') === 'true');
    if (select) select.value = lang;
  };

  let saved = 'fr';
  try { saved = localStorage.getItem(STORE) || 'fr'; } catch (e) {}
  apply(saved);

  if (select) select.addEventListener('change', () => {
    apply(select.value);
    try { localStorage.setItem(STORE, current); } catch (e) {}
  });

  /* ---------- Menu mobile ---------- */
  if (toggle && nav) {
    const close = () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      setToggleLabel(false);
    };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
      setToggleLabel(!open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 1080) close(); });
  }

  /* ---------- Année automatique ---------- */
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
