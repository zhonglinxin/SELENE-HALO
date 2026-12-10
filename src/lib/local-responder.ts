import { store } from "@/data/store";
import type { Locale } from "@/i18n/config";
import { getLocalizedProduct, type LocalizedProduct } from "@/i18n/localized";
import { ui } from "@/i18n/ui";

type Intent =
  | "outOfScope"
  | "discount"
  | "contact"
  | "certificate"
  | "shipping"
  | "care"
  | "returns"
  | "recommend"
  | "price"
  | "material";

const OUT_OF_SCOPE: Record<Locale, RegExp> = {
  zh: /钻石|黄金|翡翠|红宝石|蓝宝石|祖母绿|玛瑙|珍珠|和田玉|铂金|18k|手表|玉石|银元/,
  en: /diamond|gold|jade|ruby|sapphire|emerald|pearl|agate|platinum|watch/i,
  fr: /diamant|l'or|or jaune|or blanc|or rose|jade|rubis|saphir|émeraude|perle|agate|montre/i,
  de: /diamant|gold|jade|rubin|saphir|smaragd|perle|uhr|schmuckstein/i,
  es: /diamante|\boro\b|jade|rubí|esmeralda|zafiro|perla|reloj/i,
  it: /diamante|\boro\b|jade|rubino|zaffiro|smeraldo|perla|orologio/i,
};

const DISCOUNT: Record<Locale, RegExp> = {
  zh: /私下|线下交易|不走平台|砍价|便宜点|便宜一些|能不能便宜|少点钱|打个折|打折|折扣|最低价|给个低价|再少/,
  en: /discount|cheaper|lower the price|best price|bargain|haggle|private deal|off.platform/i,
  fr: /remise|réduction|moins cher|rabais|promo privée|hors plateforme|négocier/i,
  de: /rabatt|billiger|günstiger|preisnachlass|sonderpreis|außerhalb der plattform/i,
  es: /descuento|m[áa]s barato|rebaja|regatear|fuera de la plataforma|precio especial/i,
  it: /sconto|pi[uù] economico|ribasso|trattativa|fuori piattaforma|prezzo speciale/i,
};

const KEYWORDS: Record<Locale, Record<Intent, string[]>> = {
  zh: {
    outOfScope: [],
    discount: [],
    contact: ["微信", "二维码", "联系", "人工", "怎么买", "下单", "支付"],
    certificate: ["证书", "鉴定", "检测", "真假", "正品", "保真"],
    shipping: ["发货", "物流", "快递", "几天", "多久", "运费", "包邮", "送达", "什么时候到"],
    care: ["保养", "清洁", "洗澡", "游泳", "氧化", "变色", "收纳", "佩戴注意", "怎么戴"],
    returns: ["退货", "换货", "退换", "售后", "价保", "运费险", "不满意"],
    recommend: ["怎么选", "选款", "推荐", "哪个好", "适合", "送礼", "送人", "入门", "款式"],
    price: ["多少钱", "价格", "报价", "钱", "券后", "到手价", "贵不贵", "价位"],
    material: ["材质", "什么石", "什么银", "石头", "银针", "925", "999", "处理"],
  },
  en: {
    outOfScope: [],
    discount: [],
    contact: ["wechat", "whatsapp", "email", "contact", "how to buy", "order", "pay", "checkout"],
    certificate: ["certificate", "certified", "authentic", "genuine"],
    shipping: ["ship", "deliver", "arrive", "how long", "shipping", "tracking", "dispatch"],
    care: ["care", "clean", "shower", "swim", "tarnish", "store", "wear"],
    returns: ["return", "refund", "exchange", "after-sales", "warranty"],
    recommend: ["which", "recommend", "choose", "gift", "for her", "style", "best", "first piece"],
    price: ["price", "how much", "cost", "usd", "$", "expensive"],
    material: ["material", "stone", "silver", "made of", "925", "999", "treated"],
  },
  fr: {
    outOfScope: [],
    discount: [],
    contact: ["wechat", "whatsapp", "e-mail", "email", "mail", "contact", "commander", "acheter", "payer"],
    // 注意：不要用 "vrai" 这类短词做子串匹配，livraison 里会被误命中。
    certificate: ["certificat", "authentique", "authenticit", "véritable"],
    shipping: ["livraison", "expédi", "livré", "délai", "combien de temps", "frais de port", "colis"],
    care: ["entreten", "entretien", "nettoy", "douche", "natation", "nager", "oxyd", "ranger", "porter"],
    returns: ["retour", "remboursement", "échange", "sav", "garantie"],
    recommend: ["laquelle", "lequel", "conseil", "conseiller", "choisir", "cadeau", "style", "offre"],
    price: ["prix", "combien", "coute", "coûte", "euros", "usd", "cher"],
    material: ["matière", "materiau", "matériaux", "pierre", "argent", "925", "999", "traité"],
  },
  de: {
    outOfScope: [],
    discount: [],
    contact: ["wechat", "whatsapp", "e-mail", "email", "kontakt", "bestellen", "kaufen", "zahlen", "checkout"],
    certificate: ["zertifikat", "echtheit", "authentisch", "echt"],
    shipping: ["versand", "liefer", "zustell", "wie lange", "dauer", "sendung", "tracking"],
    care: ["pflege", "reinig", "duschen", "schwimmen", "anlaufen", "aufbewahr", "tragen"],
    returns: ["rückgabe", "zurückgeben", "erstattung", "umsatz", "garantie", "reklamation"],
    recommend: ["welches", "welche", "empfehl", "wäh", "geschenk", "stil", "beste"],
    price: ["preis", "kosten", "wie viel", "usd", "euro", "teuer"],
    material: ["material", "stein", "silber", "besteht aus", "925", "999", "behandelt"],
  },
  es: {
    outOfScope: [],
    discount: [],
    contact: ["wechat", "whatsapp", "email", "correo", "contact", "comprar", "pedido", "pagar"],
    certificate: ["certificado", "auténtico", "autentico", "verdadero", "original"],
    shipping: ["envío", "envio", "entrega", "tarda", "cuánto tarda", "cuanto tarda", "seguimiento"],
    care: ["cuid", "limpi", "ducha", "nadar", "piscina", "oxid", "guardar", "llevar"],
    returns: ["devoluci", "reembolso", "cambio", "garantía", "garantia"],
    recommend: ["cuál", "cual", "recomiend", "elij", "eleg", "regalo", "estilo", "mejor"],
    price: ["precio", "cuánto cuesta", "cuanto cuesta", "cuesta", "usd", "dólar", "dolar", "caro"],
    material: ["material", "piedra", "plata", "925", "999", "tratada"],
  },
  it: {
    outOfScope: [],
    discount: [],
    contact: ["wechat", "whatsapp", "email", "posta", "contatt", "comprare", "ordine", "pagare"],
    certificate: ["certificato", "autentico", "genuino", "originale"],
    shipping: ["spedizione", "spedisce", "consegna", "quanto tempo", "arriva", "tracking"],
    care: ["cur", "pulire", "pulizia", "doccia", "nuotare", "ossid", "conservare", "indossare"],
    returns: ["reso", "rimborso", "cambio", "garanzia", "reclamo"],
    recommend: ["quale", "consigli", "scel", "scegl", "regalo", "stile", "meglio"],
    price: ["prezzo", "quanto costa", "costa", "usd", "euro", "caro"],
    material: ["materiale", "pietra", "argento", "925", "999", "trattata"],
  },
};

const PRODUCT_KEYWORDS: Record<Locale, Record<string, string[]>> = {
  zh: {
    earrings: ["耳钉", "耳环", "耳饰", "银针"],
    cateye: ["猫眼"],
    pendant: ["吊坠", "项链", "锁骨", "斯里兰卡", "四叶草", "链子"],
    bracelet: ["手串", "手链", "佛珠", "珠径", "精品款", "优质款"],
  },
  en: {
    earrings: ["earring", "stud"],
    cateye: ["cat"],
    pendant: ["pendant", "necklace", "sri lanka", "collarbone"],
    bracelet: ["bracelet", "bead", "bangle", "string"],
  },
  fr: {
    earrings: ["boucle", "boucles", "puce", "puces"],
    cateye: ["œil de chat", "oeil de chat"],
    pendant: ["pendentif", "collier", "sri lanka"],
    bracelet: ["bracelet", "perle"],
  },
  de: {
    earrings: ["ohrring", "ohrstecker", "stecker"],
    cateye: ["katzenauge", "katzen auge"],
    pendant: ["anhänger", "anhaenger", "halskette", "sri lanka"],
    bracelet: ["armband", "perle"],
  },
  es: {
    earrings: ["pendiente", "pendientes", "arete", "aretes"],
    cateye: ["ojo de gato"],
    pendant: ["colgante", "collar", "sri lanka"],
    bracelet: ["pulsera", "cuenta", "cuentas"],
  },
  it: {
    earrings: ["orecchino", "orecchini", "lobo"],
    cateye: ["occhio di gatto"],
    pendant: ["ciondolo", "collana", "sri lanka"],
    bracelet: ["bracciale", "perla", "perle"],
  },
};

type Replies = {
  outOfScope: string;
  discount: string;
  contact: string;
  certificate: string;
  shippingOne: string;
  shippingAll: string;
  careOne: string;
  careAll: string;
  returns: string;
  recommend: string;
  priceOne: string;
  priceAll: string;
  materialOne: string;
  materialAll: string;
  summary: string;
  fallback: string;
};

const REPLIES: Record<Locale, Replies> = {
  zh: {
    outOfScope: "这款我们店里没有上架哦，目前只做月光石系列 4 款饰品。我不编其他商品的信息，加微信 {wx} 可以问店主有没有现货～",
    discount: "价格是店内统一价，我不能私下改价或额外打折。可以加微信 {wx} 领券，具体优惠由店主确认～",
    contact: "加微信 {wx} 就可以选款、领券和下单，店主会一对一帮你确认规格和证书～",
    certificate: "目前只有蓝光灰月光石手串的精品款配证书；耳钉、月光猫眼石手串和斯里兰卡吊坠的资料里没有标注证书。想看实物证书请加微信 {wx}，我让店主拍给你～",
    shippingOne: "{name}：{shipping}另有 7 天无理由退换（使用后不支持），细节加微信 {wx} 确认～",
    shippingAll: "不同款发货不一样：耳钉浙江金华今天发明天到；蓝光手串江苏连云港 9 小时内发明天到；猫眼石手串重庆 5 小时内发后天到；吊坠江苏连云港 3 小时内发明天到。都免运费，细节加微信 {wx} 确认～",
    careOne: "{care}其他款式也一样避免磕碰和化学洗护品～",
    careAll: "月光石和银饰尽量避开香水、洗浴用品和海水，洗澡运动时取下，用软布擦拭后单独收纳。具体款式加微信 {wx} 可以问店主～",
    returns: "店内商品支持 7 天无理由退换（使用后不支持），部分商品有价保与退货保障，每款以实际页面为准。售后加微信 {wx} 找店主处理～",
    recommend: "日常入门选 999 银针月光石耳钉（{earrings}）；想要蓝光圈选蓝光灰月光石手串（{bracelet}）；送礼选 S925 月光猫眼石手串礼盒款（{cateye}）；想要天然斯里兰卡主石选吊坠（{pendant}）。拿不定主意加微信 {wx} 发实物图给你～",
    priceOne: "{name}到手价 {price}{note}（优惠前 {original}）。具体规格价格可以问我，或加微信 {wx} 让店主确认～",
    priceAll: "目前在售 4 款：月光石耳钉 {earrings}；蓝光灰月光石手串 {bracelet}；月光猫眼石手串 {cateye}；斯里兰卡月光石吊坠 {pendant}。加微信 {wx} 领券～",
    materialOne: "{name}：{material}其他细节加微信 {wx} 问店主～",
    materialAll: "4 款材质分别是：耳钉为 999 银针 + 铜主体 + 月光石；蓝光手串为拉长石（充填处理）；猫眼石手串为 925 银 + 月光猫眼石；吊坠为天然水晶月光石。加微信 {wx} 看实物～",
    summary: "{name}，到手价 {price}{note}。{tagline}想看实物图或确认规格，加微信 {wx}～",
    fallback: "这个问题我的商品资料里没有，不能瞎回答。店里目前只有 4 款月光石饰品，想确认细节可以加微信 {wx} 问店主～",
  },
  en: {
    outOfScope: "We don't carry that piece — the store only sells our 4 moonstone designs. I won't make up info about other products; email {email} and the owner can check for you.",
    discount: "Prices are fixed store-wide, so I can't offer private discounts. Email {email} — the owner can share any current offers with you.",
    contact: "Email {email} to pick a style, confirm specs and order. The owner replies one-to-one with photos and certificate details.",
    certificate: "Only the premium line of the blue-flash moonstone bracelet comes with a certificate; the studs, the cat's-eye bracelet and the Sri Lankan pendant have none listed. Want to see it? Email {email} and we'll send photos.",
    shippingOne: "{name}: {shipping}All pieces also have 7-day no-reason returns for unused items — details via {email}.",
    shippingAll: "Shipping differs by piece: the studs ship from Jinhua (same day, next-day arrival); the blue-flash bracelet from Lianyungang (within 9 hours); the cat's-eye bracelet from Chongqing (within 5 hours, 2-day arrival); the pendant from Lianyungang (within 3 hours). All free standard shipping — details via {email}.",
    careOne: "{care}The same applies to all styles: avoid knocks and chemical bath products.",
    careAll: "Keep moonstone and silver away from perfume, bath products and seawater; remove when bathing or working out, wipe with a soft cloth and store separately. Piece-specific tips: email {email}.",
    returns: "All pieces support 7-day no-reason returns (unused items only), some with price protection and return-shipping coverage. For after-sales, email {email}.",
    recommend: "Everyday pick: the 999 silver-pin moonstone studs ({earrings}). For blue flash: the blue-flash moonstone bracelet ({bracelet}). As a gift: the 925 cat's-eye bracelet ({cateye}). For a natural Sri Lankan stone: the pendant ({pendant}). Undecided? Email {email} for real photos.",
    priceOne: "{name} is {price}{note} (was {original}). Ask me about any option, or email {email} and the owner will confirm.",
    priceAll: "Currently 4 pieces: moonstone studs {earrings}; blue-flash moonstone bracelet {bracelet}; cat's-eye moonstone bracelet {cateye}; Sri Lankan moonstone pendant {pendant}. Email {email} for current offers.",
    materialOne: "{name}: {material}More details via {email}.",
    materialAll: "The 4 pieces: studs are 999 silver pin + copper body + moonstone; the blue-flash bracelet is labradorite (filled); the cat's-eye bracelet is 925 silver + moonstone cat's-eye; the pendant is natural moonstone. Real photos via {email}.",
    summary: "{name}, {price}{note}. {tagline}Want photos or to confirm an option? Email {email}.",
    fallback: "That's not in my store info, so I won't guess. We only carry 4 moonstone pieces right now — email {email} and the owner will help.",
  },
  fr: {
    outOfScope: "Nous ne vendons pas cette pièce — la boutique ne propose que nos 4 modèles en pierre de lune. Je n'invente pas d'infos sur d'autres produits ; écrivez à {email} et le propriétaire vérifiera pour vous.",
    discount: "Les prix sont fixes en boutique, je ne peux pas faire de remise privée. Écrivez à {email} — le propriétaire vous communiquera les offres du moment.",
    contact: "Écrivez à {email} pour choisir un modèle, confirmer les specs et commander. Le propriétaire répond en tête-à-tête avec photos et certificats.",
    certificate: "Seule la ligne premium du bracelet pierre de lune bleue est livrée avec certificat ; les puces, le bracelet œil de chat et le pendentif du Sri Lanka n'en ont pas d'indiqué. Pour le voir, écrivez à {email}, on enverra des photos.",
    shippingOne: "{name} : {shipping}Toutes les pièces ont un retour sans raison sous 7 jours (articles non utilisés) — détails via {email}.",
    shippingAll: "La livraison varie : les puces partent de Jinhua (jour même, arrivée lendemain) ; le bracelet bleu de Lianyungang (sous 9 heures) ; le bracelet œil de chat de Chongqing (sous 5 heures, arrivée en 2 jours) ; le pendentif de Lianyungang (sous 3 heures). Livraison standard offerte — détails via {email}.",
    careOne: "{care}Cela vaut pour tous les modèles : évitez chocs et produits de bain chimiques.",
    careAll: "Gardez pierre de lune et argent loin du parfum, des produits de bain et de l'eau de mer ; retirez-les sous la douche ou le sport, essuyez avec un chiffon doux et rangez à part. Conseils par pièce : {email}.",
    returns: "Toutes les pièces ont un retour sans raison sous 7 jours (articles non utilisés), certaines avec protection du prix et frais de retour couverts. Après-vente : {email}.",
    recommend: "Au quotidien : les puces pierre de lune à tige 999 ({earrings}). Pour les reflets bleus : le bracelet pierre de lune bleue ({bracelet}). Pour offrir : le bracelet œil de chat 925 ({cateye}). Pour une pierre naturelle du Sri Lanka : le pendentif ({pendant}). Hésitant ? Écrivez à {email} pour des photos réelles.",
    priceOne: "{name} est à {price}{note} (au lieu de {original}). Demandez-moi une option, ou écrivez à {email} pour confirmation.",
    priceAll: "Actuellement 4 pièces : puces pierre de lune {earrings} ; bracelet pierre de lune bleue {bracelet} ; bracelet œil de chat {cateye} ; pendentif pierre de lune du Sri Lanka {pendant}. Écrivez à {email} pour les offres.",
    materialOne: "{name} : {material}Plus de détails via {email}.",
    materialAll: "Les 4 pièces : puces = tige argent 999 + cuivre + pierre de lune ; bracelet bleu = labradorite (traitée) ; bracelet œil de chat = argent 925 + pierre de lune œil de chat ; pendentif = pierre de lune naturelle. Photos réelles via {email}.",
    summary: "{name}, {price}{note}. {tagline}Photos ou confirmation d'une option ? Écrivez à {email}.",
    fallback: "Cette info n'est pas dans mes données boutique, je ne devine pas. Nous n'avons que 4 pièces en pierre de lune — écrivez à {email}, le propriétaire vous aidera.",
  },
  de: {
    outOfScope: "Das führen wir nicht — im Shop gibt es nur unsere 4 Mondstein-Modelle. Ich erfinde keine Infos zu anderen Produkten; schreib an {email}, der Inhaber prüft es für dich.",
    discount: "Die Preise sind shopweit fix, private Rabatte gehen nicht. Schreib an {email} — der Inhaber nennt dir aktuelle Angebote.",
    contact: "Schreib an {email}, um ein Modell zu wählen, Specs zu bestätigen und zu bestellen. Der Inhaber antwortet persönlich mit Fotos und Zertifikatsdetails.",
    certificate: "Nur die Premium-Linie des Blauschimmer-Armbands hat ein Zertifikat; bei Steckern, Katzenauge-Armband und Sri-Lanka-Anhänger ist keines angegeben. Zum Ansehen: {email}, wir schicken Fotos.",
    shippingOne: "{name}: {shipping}Alle Stücke haben 7 Tage Rückgabe ohne Grund (ungetragen) — Details via {email}.",
    shippingAll: "Der Versand unterscheidet sich: Stecker aus Jinhua (gleicher Tag, Ankunft nächster Tag); Blauschimmer-Armband aus Lianyungang (innerhalb 9 Stunden); Katzenauge-Armband aus Chongqing (innerhalb 5 Stunden, Ankunft in 2 Tagen); Anhänger aus Lianyungang (innerhalb 3 Stunden). Standardversand kostenlos — Details via {email}.",
    careOne: "{care}Das gilt für alle Modelle: Stöße und chemische Badeprodukte vermeiden.",
    careAll: "Mondstein und Silber fern von Parfüm, Badeprodukten und Meerwasser; beim Baden oder Sport ablegen, mit weichem Tuch abwischen und getrennt aufbewahren. Tipps je Stück: {email}.",
    returns: "Alle Stücke haben 7 Tage Rückgabe ohne Grund (nur ungetragen), teils mit Preisschutz und Rücksende-Kostenerstattung. After-Sales: {email}.",
    recommend: "Für den Alltag: die Mondstein-Stecker mit 999 Silberstift ({earrings}). Für Blauschimmer: das Blauschimmer-Armband ({bracelet}). Zum Verschenken: das 925-Katzenauge-Armband ({cateye}). Für echten Stein aus Sri Lanka: der Anhänger ({pendant}). Unsicher? Schreib an {email} für echte Fotos.",
    priceOne: "{name} kostet {price}{note} (statt {original}). Frag mich nach einer Option oder schreib an {email} zur Bestätigung.",
    priceAll: "Aktuell 4 Stück: Mondstein-Stecker {earrings}; Blauschimmer-Armband {bracelet}; Katzenauge-Armband {cateye}; Sri-Lanka-Anhänger {pendant}. Schreib an {email} für Angebote.",
    materialOne: "{name}: {material}Mehr dazu via {email}.",
    materialAll: "Die 4 Stück: Stecker = 999 Silberstift + Kupfer + Mondstein; Blauschimmer-Armband = Labradorit (behandelt); Katzenauge-Armband = 925er Silber + Katzenauge-Mondstein; Anhänger = echter Mondstein. Echte Fotos via {email}.",
    summary: "{name}, {price}{note}. {tagline}Fotos oder eine Option bestätigen? Schreib an {email}.",
    fallback: "Das steht nicht in meinen Shop-Infos, ich rate nicht. Wir haben gerade nur 4 Mondstein-Teile — schreib an {email}, der Inhaber hilft.",
  },
  es: {
    outOfScope: "No vendemos esa pieza — la tienda solo tiene nuestros 4 diseños de piedra de luna. No invento información de otros productos; escribe a {email} y el propietario lo comprobará.",
    discount: "Los precios son fijos en toda la tienda, no puedo hacer descuentos privados. Escribe a {email} — el propietario te compartirá las ofertas vigentes.",
    contact: "Escribe a {email} para elegir un modelo, confirmar especificaciones y pedir. El propietario responde uno a uno con fotos y detalles de certificados.",
    certificate: "Solo la línea premium de la pulsera de piedra de luna azul incluye certificado; los pendientes, la pulsera ojo de gato y el colgante de Sri Lanka no lo indican. ¿Quieres verlo? Escribe a {email} y te enviamos fotos.",
    shippingOne: "{name}: {shipping}Todas las piezas tienen devolución sin motivo en 7 días (sin usar) — detalles por {email}.",
    shippingAll: "El envío varía por pieza: pendientes desde Jinhua (mismo día, llega al día siguiente); pulsera azul desde Lianyungang (en 9 horas); pulsera ojo de gato desde Chongqing (en 5 horas, llega en 2 días); colgante desde Lianyungang (en 3 horas). Envío estándar gratuito — detalles por {email}.",
    careOne: "{care}Vale para todos los estilos: evita golpes y productos de baño químicos.",
    careAll: "Mantén la piedra de luna y la plata lejos de perfume, productos de baño y agua de mar; quítatelos al ducharte o hacer deporte, limpia con un paño suave y guarda aparte. Consejos por pieza: {email}.",
    returns: "Todas las piezas tienen devolución sin motivo en 7 días (solo sin usar), algunas con protección de precio y envío de devolución cubierto. Postventa: {email}.",
    recommend: "Para el día a día: los pendientes de piedra de luna con pin 999 ({earrings}). Destello azul: la pulsera de piedra de luna azul ({bracelet}). Para regalar: la pulsera ojo de gata de plata 925 ({cateye}). Piedra natural de Sri Lanka: el colgante ({pendant}). ¿Dudas? Escribe a {email} y te mando fotos reales.",
    priceOne: "{name} cuesta {price}{note} (antes {original}). Pregúntame por una opción o escribe a {email} para confirmar.",
    priceAll: "Ahora mismo 4 piezas: pendientes de piedra de luna {earrings}; pulsera de piedra de luna azul {bracelet}; pulsera ojo de gato {cateye}; colgante de piedra de luna de Sri Lanka {pendant}. Escribe a {email} por ofertas.",
    materialOne: "{name}: {material}Más detalles por {email}.",
    materialAll: "Las 4 piezas: pendientes = pin de plata 999 + cobre + piedra de luna; pulsera azul = labradorita (tratada); pulsera ojo de gato = plata 925 + piedra de luna ojo de gato; colgante = piedra de luna natural. Fotos reales por {email}.",
    summary: "{name}, {price}{note}. {tagline}¿Fotos o confirmar una opción? Escribe a {email}.",
    fallback: "Eso no está en la información de la tienda, no voy a inventar. Solo tenemos 4 piezas de piedra de luna — escribe a {email} y el propietario te ayuda.",
  },
  it: {
    outOfScope: "Non vendiamo quel pezzo — la boutique ha solo i nostri 4 modelli in pietra di luna. Non invento informazioni su altri prodotti; scrivi a {email} e il proprietario verificherà per te.",
    discount: "I prezzi sono fissi in tutta la boutique, non posso fare sconti privati. Scrivi a {email} — il proprietario ti comunicherà le offerte del momento.",
    contact: "Scrivi a {email} per scegliere un modello, confermare le specifiche e ordinare. Il proprietario risponde uno a uno con foto e certificati.",
    certificate: "Solo la linea premium del bracciale in pietra di luna blu include il certificato; orecchini, bracciale occhio di gatto e ciondolo dello Sri Lanka non lo indicano. Vuoi vederlo? Scrivi a {email}, inviamo foto.",
    shippingOne: "{name}: {shipping}Tutti i pezzi hanno reso senza motivo entro 7 giorni (articoli non usati) — dettagli via {email}.",
    shippingAll: "La spedizione varia per pezzo: orecchini da Jinhua (stesso giorno, arrivo il giorno dopo); bracciale blu da Lianyungang (entro 9 ore); bracciale occhio di gatto da Chongqing (entro 5 ore, arrivo in 2 giorni); ciondolo da Lianyungang (entro 3 ore). Spedizione standard gratuita — dettagli via {email}.",
    careOne: "{care}Vale per tutti i modelli: evita urti e prodotti da bagno chimici.",
    careAll: "Tieni pietra di luna e argento lontani da profumo, prodotti da bagno e acqua di mare; togliili sotto la doccia o quando ti alleni, pulisci con un panno morbido e conserva a parte. Consigli per pezzo: {email}.",
    returns: "Tutti i pezzi hanno reso senza motivo entro 7 giorni (solo non usati), alcuni con protezione del prezzo e spese di reso coperte. Post-vendita: {email}.",
    recommend: "Per ogni giorno: gli orecchini in pietra di luna con perno 999 ({earrings}). Bagliore blu: il bracciale in pietra di luna blu ({bracelet}). Da regalare: il bracciale occhio di gatto in argento 925 ({cateye}). Pietra naturale dello Sri Lanka: il ciondolo ({pendant}). Indeciso? Scrivi a {email} per foto reali.",
    priceOne: "{name} costa {price}{note} (prima {original}). Chiedimi un'opzione o scrivi a {email} per confermare.",
    priceAll: "Al momento 4 pezzi: orecchini in pietra di luna {earrings}; bracciale pietra di luna blu {bracelet}; bracciale occhio di gatto {cateye}; ciondolo pietra di luna dello Sri Lanka {pendant}. Scrivi a {email} per le offerte.",
    materialOne: "{name}: {material}Più dettagli via {email}.",
    materialAll: "I 4 pezzi: orecchini = perno argento 999 + rame + pietra di luna; bracciale blu = labradorite (trattata); bracciale occhio di gatto = argento 925 + pietra di luna occhio di gatto; ciondolo = pietra di luna naturale. Foto reali via {email}.",
    summary: "{name}, {price}{note}. {tagline}Foto o conferma di un'opzione? Scrivi a {email}.",
    fallback: "Questa info non c'è nei dati della boutique, non indovino. Per ora abbiamo solo 4 pezzi in pietra di luna — scrivi a {email}, il proprietario ti aiuta.",
  },
};

function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

function productByKeywords(locale: Locale, message: string): LocalizedProduct | undefined {
  const lower = message.toLowerCase();
  for (const id of ["earrings", "cateye", "pendant", "bracelet"]) {
    const words = PRODUCT_KEYWORDS[locale][id] ?? [];
    if (words.some((word) => lower.includes(word.toLowerCase()))) {
      return getLocalizedProduct(locale, id);
    }
  }
  return undefined;
}

function summaryOf(product: LocalizedProduct): string {
  const note = product.priceNote ? `, ${product.priceNote}` : "";
  return `${product.priceDisplay}${note}`;
}

function matchIntent(locale: Locale, message: string): Intent | undefined {
  const lower = message.toLowerCase();
  const table = KEYWORDS[locale];
  const order: Intent[] = ["contact", "certificate", "shipping", "care", "returns", "recommend", "price", "material"];
  for (const intent of order) {
    if (table[intent].some((word) => lower.includes(word.toLowerCase()))) return intent;
  }
  return undefined;
}

export function isOutOfScope(message: string, locale: Locale): boolean {
  return OUT_OF_SCOPE[locale].test(message);
}

export function isDiscountRequest(message: string, locale: Locale): boolean {
  return DISCOUNT[locale].test(message);
}

// 模型自己跑偏、输出了打折话术时，用标准拒答覆盖，避免给出模糊的 fallback。
export function refuseDiscount(locale: Locale): string {
  return fill(REPLIES[locale].discount, {
    wx: store.wechatId,
    email: store.contactEmail,
  });
}

export function answerLocally(message: string, locale: Locale): string {
  const t = ui[locale];
  const r = REPLIES[locale];
  const values: Record<string, string> = {
    wx: store.wechatId,
    email: store.contactEmail,
  };

  if (isOutOfScope(message, locale)) return fill(r.outOfScope, values);
  if (isDiscountRequest(message, locale)) return fill(r.discount, values);

  const prods = {
    earrings: getLocalizedProduct(locale, "earrings"),
    bracelet: getLocalizedProduct(locale, "bracelet"),
    cateye: getLocalizedProduct(locale, "cateye"),
    pendant: getLocalizedProduct(locale, "pendant"),
  } as Record<string, LocalizedProduct>;

  const summaryValues: Record<string, string> = {
    ...values,
    earrings: summaryOf(prods.earrings),
    bracelet: summaryOf(prods.bracelet),
    cateye: summaryOf(prods.cateye),
    pendant: summaryOf(prods.pendant),
  };

  if (matchIntent(locale, message) === "contact") return fill(r.contact, values);

  if (/certificate|certificat|zertifikat|certificado|证书|certificat/i.test(message)) {
    return fill(r.certificate, values);
  }

  const intent = matchIntent(locale, message);
  const product = productByKeywords(locale, message);

  if (intent === "shipping") {
    if (product) return fill(r.shippingOne, { ...values, name: product.shortName, shipping: product.shipping });
    return fill(r.shippingAll, values);
  }

  if (intent === "care") {
    if (product) return fill(r.careOne, { ...values, care: product.care });
    return fill(r.careAll, values);
  }

  if (intent === "returns") return fill(r.returns, values);

  if (intent === "recommend") return fill(r.recommend, summaryValues);

  if (intent === "price") {
    if (product) {
      const note = product.priceNote ? `, ${product.priceNote}` : "";
      return fill(r.priceOne, {
        ...values,
        name: product.name,
        price: product.priceDisplay,
        original: product.originalPriceDisplay,
        note,
      });
    }
    return fill(r.priceAll, summaryValues);
  }

  if (intent === "material") {
    if (product) return fill(r.materialOne, { ...values, name: product.name, material: product.material });
    return fill(r.materialAll, values);
  }

  if (product) {
    const note = product.priceNote ? `, ${product.priceNote}` : "";
    return fill(r.summary, {
      ...values,
      name: product.name,
      price: product.priceDisplay,
      note,
      tagline: product.tagline,
    });
  }

  return fill(r.fallback, values);
}
