import type { Locale } from "@/i18n/config";

export type Ui = {
  meta: { title: string; description: string };
  nav: { story: string; products: string; contact: string };
  hero: {
    eyebrow: string;
    title1: string;
    title2: string;
    paragraph: string;
    ctaBrowse: string;
    ctaContact: string;
    stats: [string, string, string];
    floatSub: string;
  };
  story: {
    eyebrow: string;
    title: string;
    paragraph: string;
    items: [{ title: string; text: string }, { title: string; text: string }, { title: string; text: string }];
  };
  section: { eyebrow: string; title: string; hint: string };
  cardCta: string;
  services: [{ title: string; text: string }, { title: string; text: string }, { title: string; text: string }];
  footer: { contactLabel: string; tagline: string; copyright: string };
  stock: { in: string; low: string; out: string };
  priceFrom: string;
  priceNoteBracelet: string;
  productModal: {
    consult: string;
    buy: string;
    variant: string;
    material: string;
    specs: string;
    highlights: string;
    skus: string;
    certificate: string;
    shipping: string;
    care: string;
  };
  purchase: {
    eyebrow: string;
    title: string;
    intro: string;
    wechatLabel: string;
    emailLabel: string;
    copy: string;
    copied: string;
    steps: [string, string, string];
    note: string;
    paypalComing: string;
  };
  chat: {
    title: string;
    subtitle: string;
    greeting: string;
    placeholder: string;
    send: string;
    footerNote: string;
    quick: [string, string, string];
    networkError: string;
    emptyAnswer: string;
  };
  knowledge: {
    intro: string;
    skuIntro: string;
    outOfStock: string;
    priceNote: string;
    policies: string[];
  };
};

export const ui: Record<Locale, Ui> = {
  en: {
    meta: {
      title: "SELENE HALO 灵月 | Natural Moonstone Jewelry",
      description: "Natural moonstone earrings, bracelets and pendants with a light-luxury touch. 24/7 assistant for styling, certificates and shipping.",
    },
    nav: { story: "Craftsmanship", products: "Collection", contact: "Contact us" },
    hero: {
      eyebrow: "SELENE HALO",
      title1: "Luminous,",
      title2: "by Nature.",
      paragraph:
        "Natural moonstone meets light-luxury silver. No noise, just a quiet glow — for the everyday moments you actually live in.",
      ctaBrowse: "Browse the collection",
      ctaContact: "Contact us",
      stats: ["4 pieces in stock", "24/7 online assistant", "One-to-one styling"],
      floatSub: "S999 silver pin · natural moonstone",
    },
    story: {
      eyebrow: "OUR STANDARD",
      title: "Quiet Luxury, Honest Materials.",
      paragraph:
        "The beauty of moonstone hides in the flash of blue you see as it turns. We pick pieces you can actually wear every day: materials explained clearly, prices stated plainly, questions answered anytime.",
      items: [
        { title: "Honest materials", text: "Every piece lists its exact materials and specs — no exaggeration, no guessing." },
        { title: "Light-luxury design", text: "Restrained lines and a soft glow, for the office and for evenings out." },
        { title: "One-to-one styling", text: "A 24/7 assistant — ask for real photos before you decide." },
      ],
    },
    section: { eyebrow: "CURATED PIECES", title: "The Moonstone Collection", hint: "Open a card for materials, specs and certificate info." },
    cardCta: "View Details",
    services: [
      { title: "7-day returns", text: "Unused items only; details confirmed per piece." },
      { title: "Simple checkout", text: "PayPal checkout is coming soon — message us to order today." },
      { title: "Answers anytime", text: "Price, material, certificate, shipping — 24/7." },
    ],
    footer: { contactLabel: "Contact", tagline: "Natural moonstone jewelry · one-to-one styling", copyright: "© {year} SELENE HALO. Moonlight, always." },
    stock: { in: "In stock", low: "Almost gone", out: "Out of stock" },
    priceFrom: "from",
    priceNoteBracelet: "Premium (certified) from {price}",
    productModal: {
      consult: "Ask about this piece",
      variant: "Variant",
      buy: "Buy now · contact us",
      material: "Materials",
      specs: "Specs",
      highlights: "Highlights",
      skus: "Options & prices",
      certificate: "Certificate",
      shipping: "Shipping",
      care: "Care",
    },
    purchase: {
      eyebrow: "ORDER",
      title: "Order by email · PayPal coming soon",
      intro: "Message us with the piece you like — we confirm specs and arrange payment.",
      wechatLabel: "WeChat ID",
      emailLabel: "Email",
      copy: "Copy",
      copied: "Copied",
      steps: [
        "1 · Contact us with the piece you like",
        "2 · We confirm specs, certificate and shipping",
        "3 · Pay by PayPal (coming soon) for now",
      ],
      note: "Online payment isn't wired up yet — orders are confirmed by email for now.",
      paypalComing: "PayPal checkout coming soon",
    },
    chat: {
      title: "SELENE HALO · Moonstone assistant",
      subtitle: "24/7 · answers strictly from store info",
      greeting: "Hi! I'm the moonstone assistant. Ask me about styles, materials, certificates or shipping — I only answer from the store's own info.",
      placeholder: "Ask about styles, prices, certificates, shipping…",
      send: "Send",
      footerNote: "Answers come only from store info; final prices confirmed by email.",
      quick: ["How do I choose?", "Any certificates?", "How long is shipping?"],
      networkError: "Network hiccup — please try again, or contact us at {contact}.",
      emptyAnswer: "I couldn't find that in the store info — please contact us and we'll help.",
    },
    knowledge: {
      intro: "Store: SELENE HALO 灵月. We sell ONLY the 4 moonstone pieces below. Contact email {email}; WeChat {wx}.",
      skuIntro: "Prices by option:",
      outOfStock: "out of stock",
      priceNote: "Prices shown are USD reference prices converted from CNY; the final price is confirmed with the customer by email.",
      policies: [
        "7-day no-reason returns for unused items; some pieces include price protection and return-shipping coverage, confirmed case by case.",
        "No on-site card payment yet: PayPal checkout is coming soon, orders are confirmed by email. Never accept private price cuts or off-platform deals.",
        "For anything not covered above, say you don't know and guide the customer to contact the owner.",
      ],
    },
  },

  fr: {
    meta: {
      title: "SELENE HALO 灵月 | Bijoux en pierre de lune naturelle",
      description: "Boucles d'oreilles, bracelets et pendentifs en pierre de lune naturelle, style léger et luxueux. Assistant 24/7 pour le choix, les certificats et la livraison.",
    },
    nav: { story: "Notre philosophie", products: "Collection", contact: "Nous contacter" },
    hero: {
      eyebrow: "SELENE HALO",
      title1: "Un rayon de clair de lune,",
      title2: "tout contre vous.",
      paragraph:
        "La pierre de lune naturelle rencontre l'argent léger et luxueux. Sans bruit, juste une lueur tranquille — pour les moments du quotidien.",
      ctaBrowse: "Voir la collection",
      ctaContact: "Nous contacter",
      stats: ["4 pièces en stock", "Assistant en ligne 24/7", "Conseil en tête-à-tête"],
      floatSub: "Tige S999 · pierre de lune naturelle",
    },
    story: {
      eyebrow: "NOTRE PHILOSOPHIE",
      title: "Rien de bruyant. Juste ce qu'il faut.",
      paragraph:
        "La beauté de la pierre de lune se cache dans l'éclat bleu qui apparaît quand elle tourne. Nous choisissons des pièces à porter vraiment tous les jours : matières expliquées clairement, prix annoncés simplement, questions traitées à tout moment.",
      items: [
        { title: "Matières honnêtes", text: "Chaque pièce liste ses matières et ses specs exactes — sans exagération." },
        { title: "Design léger et luxueux", text: "Lignes sobres et lueur douce, au bureau comme en soirée." },
        { title: "Conseil en tête-à-tête", text: "Assistant 24/7 — demandez des photos réelles avant de décider." },
      ],
    },
    section: { eyebrow: "PIÈCES SÉLECTIONNÉES", title: "Quatre pierre de lune", hint: "Ouvrez une carte pour les matières, les specs et les certificats." },
    cardCta: "Voir les détails →",
    services: [
      { title: "Retours 7 jours", text: "Articles non utilisés uniquement ; détails confirmés par pièce." },
      { title: "Commande simple", text: "Paiement PayPal bientôt disponible — écrivez-nous pour commander." },
      { title: "Des réponses à tout moment", text: "Prix, matière, certificat, livraison — 24/7." },
    ],
    footer: { contactLabel: "Contact", tagline: "Bijoux en pierre de lune naturelle · conseil personnalisé", copyright: "© {year} SELENE HALO. La lune, toujours." },
    stock: { in: "En stock", low: "Bientôt épuisé", out: "Épuisé" },
    priceFrom: "à partir de",
    priceNoteBracelet: "Ligne premium (certifiée) à partir de {price}",
    productModal: {
      consult: "Demander des infos",
      variant: "Variante",
      buy: "Commander · nous contacter",
      material: "Matières",
      specs: "Caractéristiques",
      highlights: "Points forts",
      skus: "Options & prix",
      certificate: "Certificat",
      shipping: "Livraison",
      care: "Entretien",
    },
    purchase: {
      eyebrow: "COMMANDE",
      title: "Commander par e-mail · PayPal bientôt",
      intro: "Écrivez-nous avec la pièce qui vous plaît — nous confirmons les specs et le paiement.",
      wechatLabel: "ID WeChat",
      emailLabel: "E-mail",
      copy: "Copier",
      copied: "Copié",
      steps: [
        "1 · Contactez-nous avec la pièce choisie",
        "2 · Nous confirmons specs, certificat et livraison",
        "3 · Paiement par PayPal (bientôt disponible)",
      ],
      note: "Le paiement en ligne n'est pas encore branché — les commandes sont confirmées par e-mail pour l'instant.",
      paypalComing: "Paiement PayPal bientôt disponible",
    },
    chat: {
      title: "SELENE HALO · Assistant pierre de lune",
      subtitle: "24/7 · réponses basées sur les infos de la boutique",
      greeting: "Bonjour ! Je suis l'assistant pierre de lune. Styles, matières, certificats, livraison — je réponds uniquement à partir des infos de la boutique.",
      placeholder: "Styles, prix, certificats, livraison…",
      send: "Envoyer",
      footerNote: "Réponses basées uniquement sur les infos de la boutique ; prix finaux confirmés par e-mail.",
      quick: ["Comment choisir ?", "Y a-t-il des certificats ?", "Délais de livraison ?"],
      networkError: "Petit souci réseau — réessayez, ou contactez-nous à {contact}.",
      emptyAnswer: "Je n'ai pas trouvé cette info dans la boutique — contactez-nous, on vous aidera.",
    },
    knowledge: {
      intro: "Boutique : SELENE HALO 灵月. Nous vendons UNIQUEMENT les 4 pièces en pierre de lune ci-dessous. E-mail {email} ; WeChat {wx}.",
      skuIntro: "Prix par option :",
      outOfStock: "épuisé",
      priceNote: "Les prix affichés sont des prix de référence en USD convertis depuis le CNY ; le prix final est confirmé par e-mail avec le client.",
      policies: [
        "Retours sans raison sous 7 jours pour les articles non utilisés ; certaines pièces incluent la protection du prix et la couverture des frais de retour, à confirmer au cas par cas.",
        "Pas encore de paiement par carte sur le site : le paiement PayPal arrive bientôt, les commandes sont confirmées par e-mail. Ne jamais accepter de remises privées ni de transactions hors plateforme.",
        "Pour toute question non couverte ci-dessus, dites que vous ne savez pas et invitez le client à contacter le propriétaire.",
      ],
    },
  },

  de: {
    meta: {
      title: "SELENE HALO 灵月 | Echter Mondstein Schmuck",
      description: "Ohrringe, Armbänder und Anhänger aus echtem Mondstein — legerer Luxus. 24/7-Assistent für Beratung, Zertifikate und Versand.",
    },
    nav: { story: "Unsere Philosophie", products: "Kollektion", contact: "Kontakt" },
    hero: {
      eyebrow: "SELENE HALO",
      title1: "Ein Hauch Mondlicht,",
      title2: "ganz nah getragen.",
      paragraph:
        "Echter Mondstein trifft auf leichten, luxuriösen Silberschmuck. Kein Lärm, nur ein ruhiges Leuchten — für die Momente, in denen man wirklich lebt.",
      ctaBrowse: "Kollektion ansehen",
      ctaContact: "Kontakt aufnehmen",
      stats: ["4 Stück im Angebot", "24/7 Online-Assistent", "Beratung eins zu eins"],
      floatSub: "S999 Silberstift · echter Mondstein",
    },
    story: {
      eyebrow: "UNSERE PHILOSOPHIE",
      title: "Nichts Lautstarkes. Genau richtig.",
      paragraph:
        "Die Schönheit des Mondsteins liegt im blauen Schimmer, wenn er sich dreht. Wir wählen Stücke für jeden Tag: Materialien klar erklärt, Preise klar genannt, Fragen jederzeit beantwortet.",
      items: [
        { title: "Ehrliche Materialien", text: "Jedes Stück nennt Material und Specs genau — ohne Übertreibung." },
        { title: "Leichter Luxus", text: "Zurückhaltende Linien und sanftes Leuchten — für Büro und Abend." },
        { title: "Beratung eins zu eins", text: "24/7-Assistent — echte Fotos anfragen, bevor du entscheidest." },
      ],
    },
    section: { eyebrow: "AUSGEWÄHLTE STÜCKE", title: "Vier Mondstein-Favoriten", hint: "Karte öffnen für Material, Specs und Zertifikatsinfo." },
    cardCta: "Details ansehen →",
    services: [
      { title: "7 Tage Rückgabe", text: "Nur ungetragene Artikel; Details je Stück bestätigt." },
      { title: "Einfache Bestellung", text: "PayPal-Checkout kommt bald — schreib uns für eine Bestellung." },
      { title: "Jederzeit Antworten", text: "Preis, Material, Zertifikat, Versand — rund um die Uhr." },
    ],
    footer: { contactLabel: "Kontakt", tagline: "Echter Mondstein-Schmuck · persönliche Beratung", copyright: "© {year} SELENE HALO. Immer Mondlicht." },
    stock: { in: "Auf Lager", low: "Fast vergriffen", out: "Ausverkauft" },
    priceFrom: "ab",
    priceNoteBracelet: "Premium-Linie (mit Zertifikat) ab {price}",
    productModal: {
      consult: "Zu diesem Stück fragen",
      variant: "Variante",
      buy: "Jetzt kaufen · Kontakt",
      material: "Materialien",
      specs: "Spezifikationen",
      highlights: "Highlights",
      skus: "Optionen & Preise",
      certificate: "Zertifikat",
      shipping: "Versand",
      care: "Pflege",
    },
    purchase: {
      eyebrow: "BESTELLUNG",
      title: "Bestellung per E-Mail · PayPal kommt bald",
      intro: "Schreib uns, welches Stück du magst — wir bestätigen Specs und Zahlung.",
      wechatLabel: "WeChat-ID",
      emailLabel: "E-Mail",
      copy: "Kopieren",
      copied: "Kopiert",
      steps: [
        "1 · Kontaktiere uns mit deinem Wunschstück",
        "2 · Wir bestätigen Specs, Zertifikat und Versand",
        "3 · Zahlung per PayPal (bald verfügbar)",
      ],
      note: "Online-Zahlung ist noch nicht angebunden — Bestellungen werden vorerst per E-Mail bestätigt.",
      paypalComing: "PayPal-Checkout kommt bald",
    },
    chat: {
      title: "SELENE HALO · Mondstein-Assistent",
      subtitle: "24/7 · antwortet nur auf Basis der Shop-Infos",
      greeting: "Hallo! Ich bin der Mondstein-Assistent. Frag mich nach Styles, Material, Zertifikaten oder Versand — ich antworte nur mit Shop-Infos.",
      placeholder: "Frag nach Styles, Preisen, Zertifikaten, Versand…",
      send: "Senden",
      footerNote: "Antworten basieren nur auf Shop-Infos; Endpreise werden per E-Mail bestätigt.",
      quick: ["Wie wähle ich?", "Gibt es Zertifikate?", "Wie lange ist der Versand?"],
      networkError: "Kleines Netzwerkproblem — versuch es nochmal oder schreib an {contact}.",
      emptyAnswer: "Das steht nicht in den Shop-Infos — kontaktiere uns gern, wir helfen.",
    },
    knowledge: {
      intro: "Shop: SELENE HALO 灵月. Wir verkaufen NUR die 4 Mondstein-Stücke unten. E-Mail {email}; WeChat {wx}.",
      skuIntro: "Preise je Option:",
      outOfStock: "ausverkauft",
      priceNote: "Angezeigte Preise sind USD-Referenzpreise, umgerechnet aus CNY; der Endpreis wird per E-Mail bestätigt.",
      policies: [
        "7 Tage Rückgabe ohne Grund für ungetragene Artikel; einige Stücke haben Preisschutz und Rücksende-Kostenerstattung, je Fall bestätigt.",
        "Noch keine Kartenzahlung auf der Seite: PayPal-Checkout kommt bald, Bestellungen werden vorerst per E-Mail bestätigt. Private Preisnachlässe oder Deals außerhalb der Plattform niemals akzeptieren.",
        "Bei allem, was oben nicht abgedeckt ist: sagen, dass du es nicht weißt, und den Kunden an den Inhaber verweisen.",
      ],
    },
  },

  es: {
    meta: {
      title: "SELENE HALO 灵月 | Joyería de piedra de luna natural",
      description: "Pendientes, pulseras y colgantes de piedra de luna natural con un toque ligero y lujoso. Asistente 24/7 para asesoría, certificados y envíos.",
    },
    nav: { story: "Nuestra filosofía", products: "Colección", contact: "Contacto" },
    hero: {
      eyebrow: "SELENE HALO",
      title1: "Un rayo de luz de luna,",
      title2: "cerca de ti.",
      paragraph:
        "La piedra de luna natural se encuentra con la plata ligera y lujosa. Sin ruido, solo un brillo tranquilo — para los momentos de cada día.",
      ctaBrowse: "Ver la colección",
      ctaContact: "Contactarnos",
      stats: ["4 piezas en stock", "Asistente 24/7", "Asesoría uno a uno"],
      floatSub: "Pin de plata S999 · piedra de luna natural",
    },
    story: {
      eyebrow: "NUESTRA FILOSOFÍA",
      title: "Nada estridente. Justo lo necesario.",
      paragraph:
        "La belleza de la piedra de luna está en ese destello azul que aparece al girarla. Elegimos piezas para usar todos los días: materiales explicados con claridad, precios claros, respuestas en cualquier momento.",
      items: [
        { title: "Materiales honestos", text: "Cada pieza indica sus materiales y especificaciones exactas — sin exagerar." },
        { title: "Diseño ligero y lujoso", text: "Líneas sobrias y brillo suave, para la oficina y la noche." },
        { title: "Asesoría uno a uno", text: "Asistente 24/7 — pide fotos reales antes de decidir." },
      ],
    },
    section: { eyebrow: "PIEZAS SELECCIONADAS", title: "Cuatro piedras de luna", hint: "Abre una tarjeta para materiales, especificaciones y certificados." },
    cardCta: "Ver detalles →",
    services: [
      { title: "Devoluciones 7 días", text: "Solo artículos sin usar; detalles confirmados por pieza." },
      { title: "Pedido sencillo", text: "El pago con PayPal llega pronto — escríbenos para pedir hoy." },
      { title: "Respuestas siempre", text: "Precio, material, certificado, envío — 24/7." },
    ],
    footer: { contactLabel: "Contacto", tagline: "Joyería de piedra de luna natural · asesoría personalizada", copyright: "© {year} SELENE HALO. Luz de luna, siempre." },
    stock: { in: "En stock", low: "Casi agotado", out: "Agotado" },
    priceFrom: "desde",
    priceNoteBracelet: "Línea premium (con certificado) desde {price}",
    productModal: {
      consult: "Preguntar por esta pieza",
      variant: "Variante",
      buy: "Comprar · contactarnos",
      material: "Materiales",
      specs: "Especificaciones",
      highlights: "Lo mejor",
      skus: "Opciones y precios",
      certificate: "Certificado",
      shipping: "Envío",
      care: "Cuidado",
    },
    purchase: {
      eyebrow: "PEDIDO",
      title: "Pedir por email · PayPal próximamente",
      intro: "Escríbenos con la pieza que te gusta — confirmamos especificaciones y pago.",
      wechatLabel: "ID de WeChat",
      emailLabel: "Email",
      copy: "Copiar",
      copied: "Copiado",
      steps: [
        "1 · Contáctanos con la pieza que te gusta",
        "2 · Confirmamos especificaciones, certificado y envío",
        "3 · Pago con PayPal (próximamente)",
      ],
      note: "El pago en línea aún no está conectado — por ahora los pedidos se confirman por email.",
      paypalComing: "Pago con PayPal próximamente",
    },
    chat: {
      title: "SELENE HALO · Asistente de piedra de luna",
      subtitle: "24/7 · responde solo con información de la tienda",
      greeting: "¡Hola! Soy el asistente de piedra de luna. Pregúntame por estilos, materiales, certificados o envíos — respondo solo con información de la tienda.",
      placeholder: "Pregunta por estilos, precios, certificados, envíos…",
      send: "Enviar",
      footerNote: "Las respuestas salen solo de la información de la tienda; el precio final se confirma por email.",
      quick: ["¿Cómo elijo?", "¿Hay certificados?", "¿Cuánto tarda el envío?"],
      networkError: "Fallo de red — inténtalo de nuevo o escríbenos a {contact}.",
      emptyAnswer: "No encontré eso en la información de la tienda — contáctanos y te ayudamos.",
    },
    knowledge: {
      intro: "Tienda: SELENE HALO 灵月. Vendemos ÚNICAMENTE las 4 piezas de piedra de luna de abajo. Email {email}; WeChat {wx}.",
      skuIntro: "Precios por opción:",
      outOfStock: "agotado",
      priceNote: "Los precios mostrados son precios de referencia en USD convertidos desde CNY; el precio final se confirma por email con el cliente.",
      policies: [
        "Devoluciones sin motivo en 7 días para artículos sin usar; algunas piezas incluyen protección de precio y cobertura del envío de devolución, confirmado caso por caso.",
        "Todavía no hay pago con tarjeta en el sitio: el pago con PayPal llega pronto, los pedidos se confirman por email. Nunca aceptes descuentos privados ni tratos fuera de la plataforma.",
        "Para todo lo que no esté cubierto arriba, di que no lo sabes y guía al cliente a contactar al propietario.",
      ],
    },
  },

  it: {
    meta: {
      title: "SELENE HALO 灵月 | Gioielli in pietra di luna naturale",
      description: "Orecchini, bracciali e ciondoli in pietra di luna naturale con un tocco leggero e lussuoso. Assistente 24/7 per consigli, certificati e spedizioni.",
    },
    nav: { story: "La nostra filosofia", products: "Collezione", contact: "Contattaci" },
    hero: {
      eyebrow: "SELENE HALO",
      title1: "Un raggio di luce di luna,",
      title2: "addosso a te.",
      paragraph:
        "La pietra di luna naturale incontra l'argento leggero e lussuoso. Nessun rumore, solo un bagliore tranquillo — per i momenti di ogni giorno.",
      ctaBrowse: "Vedi la collezione",
      ctaContact: "Contattaci",
      stats: ["4 pezzi in stock", "Assistente online 24/7", "Consulenza uno a uno"],
      floatSub: "Perno in argento S999 · pietra di luna naturale",
    },
    story: {
      eyebrow: "LA NOSTRA FILOSOFIA",
      title: "Niente di rumoroso. Proprio quel che serve.",
      paragraph:
        "La bellezza della pietra di luna si nasconde nel bagliore blu che appare mentre gira. Scegliamo pezzi da indossare davvero ogni giorno: materiali spiegati chiaramente, prezzi detti chiaramente, domande sempre benvenute.",
      items: [
        { title: "Materiali onesti", text: "Ogni pezzo indica materiali e specifiche esatte — senza esagerazioni." },
        { title: "Design leggero e lussuoso", text: "Linee sobrie e bagliore morbido, per l'ufficio e la sera." },
        { title: "Consulenza uno a uno", text: "Assistente 24/7 — chiedi foto reali prima di decidere." },
      ],
    },
    section: { eyebrow: "PEZZI SELEZIONATI", title: "Quattro pietre di luna", hint: "Apri una scheda per materiali, specifiche e certificati." },
    cardCta: "Vedi dettagli →",
    services: [
      { title: "Reso 7 giorni", text: "Solo articoli non usati; dettagli confermati pezzo per pezzo." },
      { title: "Ordine semplice", text: "Il pagamento PayPal arriva presto — scrivici per ordinare oggi." },
      { title: "Risposte sempre", text: "Prezzo, materiale, certificato, spedizione — 24/7." },
    ],
    footer: { contactLabel: "Contatti", tagline: "Gioielli in pietra di luna naturale · consulenza personalizzata", copyright: "© {year} SELENE HALO. Luce di luna, sempre." },
    stock: { in: "Disponibile", low: "Quasi esaurito", out: "Esaurito" },
    priceFrom: "da",
    priceNoteBracelet: "Linea premium (con certificato) da {price}",
    productModal: {
      consult: "Chiedi info su questo pezzo",
      variant: "Variante",
      buy: "Compra · contattaci",
      material: "Materiali",
      specs: "Specifiche",
      highlights: "Punti di forza",
      skus: "Opzioni e prezzi",
      certificate: "Certificato",
      shipping: "Spedizione",
      care: "Cura",
    },
    purchase: {
      eyebrow: "ORDINE",
      title: "Ordina via email · PayPal in arrivo",
      intro: "Scrivici quale pezzo ti piace — confermiamo specifiche e pagamento.",
      wechatLabel: "ID WeChat",
      emailLabel: "Email",
      copy: "Copia",
      copied: "Copiato",
      steps: [
        "1 · Contattaci con il pezzo che ti piace",
        "2 · Confermiamo specifiche, certificato e spedizione",
        "3 · Pagamento con PayPal (in arrivo)",
      ],
      note: "Il pagamento online non è ancora collegato — per ora gli ordini vengono confermati via email.",
      paypalComing: "Pagamento PayPal in arrivo",
    },
    chat: {
      title: "SELENE HALO · Assistente pietra di luna",
      subtitle: "24/7 · risponde solo con le info della boutique",
      greeting: "Ciao! Sono l'assistente pietra di luna. Chiedimi stile, materiali, certificati o spedizioni — rispondo solo con le info della boutique.",
      placeholder: "Chiedi di stile, prezzi, certificati, spedizioni…",
      send: "Invia",
      footerNote: "Le risposte arrivano solo dalle info della boutique; i prezzi finali vengono confermati via email.",
      quick: ["Come sceglio?", "Ci sono certificati?", "Quanto dura la spedizione?"],
      networkError: "Problema di rete — riprova o scrivi a {contact}.",
      emptyAnswer: "Non ho trovato questa info nella boutique — contattaci e ti aiutiamo.",
    },
    knowledge: {
      intro: "Boutique: SELENE HALO 灵月. Vendiamo SOLO i 4 pezzi in pietra di luna qui sotto. Email {email}; WeChat {wx}.",
      skuIntro: "Prezzi per opzione:",
      outOfStock: "esaurito",
      priceNote: "I prezzi mostrati sono prezzi di riferimento in USD convertiti da CNY; il prezzo finale viene confermato via email con il cliente.",
      policies: [
        "Reso senza motivo entro 7 giorni per articoli non usati; alcuni pezzi includono protezione del prezzo e copertura delle spese di reso, confermata caso per caso.",
        "Ancora nessun pagamento con carta sul sito: il pagamento PayPal arriva presto, gli ordini vengono confermati via email. Non accettare mai sconti privati o accordi fuori piattaforma.",
        "Per tutto ciò che non è coperto sopra, di' che non lo sai e invita il cliente a contattare il proprietario.",
      ],
    },
  },

  zh: {
    meta: {
      title: "灵月 SELENE HALO｜天然月光石饰品",
      description: "灵月月光石饰品：天然月光石耳钉、手串与吊坠。轻奢设计，24 小时在线客服一对一选款。",
    },
    nav: { story: "品牌理念", products: "精选饰品", contact: "微信咨询" },
    hero: {
      eyebrow: "SELENE HALO",
      title1: "把一束月光，",
      title2: "戴在身上。",
      paragraph: "天然月光石与轻奢银饰的相遇。不追逐喧哗，只留下刚好的光泽——在日常的每一个瞬间，陪你安静地发光。",
      ctaBrowse: "浏览精选饰品",
      ctaContact: "微信选款 · 领券",
      stats: ["4 款在售", "24 小时在线客服", "店主一对一选款"],
      floatSub: "S999 银针 · 天然月光石",
    },
    story: {
      eyebrow: "OUR PHILOSOPHY",
      title: "不追逐喧哗，只留下刚好。",
      paragraph: "月光石的美，藏在转动之间那一抹幽蓝里。我们挑的是日常也能戴出门的小精致：材质讲清楚，价格说明白，有问题随时问，喜欢了再带回家。",
      items: [
        { title: "真实材质", text: "每款的材质与规格都写在详情页，不夸大、不含糊。" },
        { title: "轻奢设计", text: "克制的线条与柔和光泽，通勤和约会都能戴。" },
        { title: "一对一选款", text: "24 小时在线顾问，加微信看实物图再决定。" },
      ],
    },
    section: { eyebrow: "SELECTED PIECES", title: "四款精选月光石", hint: "点开卡片看材质、规格和证书说明。" },
    cardCta: "查看详情 →",
    services: [
      { title: "7 天无理由", text: "使用后不支持，具体以商品页和店主确认为准。" },
      { title: "微信领券", text: "站内不接支付，加微信确认规格后完成下单。" },
      { title: "在线解答", text: "价格、材质、证书、发货，24 小时都有答复。" },
    ],
    footer: { contactLabel: "微信号", tagline: "天然月光石饰品，一对一选款", copyright: "© {year} 灵月 SELENE HALO. 月光常伴。" },
    stock: { in: "有货", low: "即将售罄", out: "无货" },
    priceFrom: "起",
    priceNoteBracelet: "精品款（配证书）{price} 起",
    productModal: {
      consult: "立即咨询",
      variant: "规格",
      buy: "立即购买 · 微信领券",
      material: "材质",
      specs: "规格",
      highlights: "卖点",
      skus: "规格与价格",
      certificate: "证书",
      shipping: "发货",
      care: "保养",
    },
    purchase: {
      eyebrow: "WECHAT ORDER",
      title: "微信下单 · 领专属券",
      intro: "扫码添加店主微信，发送想买的款式，即可领券并确认规格。",
      wechatLabel: "微信号",
      emailLabel: "邮箱",
      copy: "复制",
      copied: "已复制",
      steps: ["1 · 扫码或复制微信号添加店主", "2 · 发送款式名称，领取专属优惠券", "3 · 确认规格与发货信息后完成下单"],
      note: "本站不接在线支付，交易在微信中完成。",
      paypalComing: "PayPal 结账即将上线",
    },
    chat: {
      title: "灵月 · 月光石顾问",
      subtitle: "24 小时在线 · 只按店内资料回答",
      greeting: "你好，我是灵月的月光石顾问，关于款式、材质、证书和发货都可以问我～",
      placeholder: "问我款式、价格、证书或发货…",
      send: "发送",
      footerNote: "答案仅依据店内资料，价格以微信确认为准",
      quick: ["怎么选款式", "有鉴定证书吗", "多久发货"],
      networkError: "网络有点慢，稍后再试，也可以加微信 {contact} 直接问店主～",
      emptyAnswer: "暂时没查到答案，可以加微信 {contact} 直接问店主～",
    },
    knowledge: {
      intro: "店铺：灵月 SELENE HALO，只经营以下 4 款月光石饰品，微信号 {wx}。",
      skuIntro: "各规格价格：",
      outOfStock: "（无货）",
      priceNote: "页面展示的美元价格为人民币参考换算价，最终价格与客户通过邮件确认。",
      policies: [
        "支持 7 天无理由退换（使用后不支持），部分商品有价保与退货运费保障，具体以实物和店主确认为准。",
        "站内不接在线支付：PayPal 结账即将上线，目前通过微信领券后完成下单；任何私下改价、线下交易的要求都不能答应。",
        "资料外的问题一律回答不知道，并引导客户联系店主。",
      ],
    },
  },
};
