// ===================================================================
//  Initium³ — generateur de l'apercu (LocWeb, 2026-09-17). Node, sans
//  dependance :  node build.mjs
//
//  Mise en page calquee sur la reference choisie par le client
//  (gommaire.com) : ouverture plein ecran sans texte, intro en trois
//  colonnes decalees, bande beige avec les univers, signature avec
//  quatre pieces et une grande photo. Tout est refait : textes, visuels
//  et code sont ceux d'Initium³ ; police libre (Montserrat).
//
//  Trois langues : francais a la racine, /nl/ et /en/. Les liens sont
//  relatifs : le site marche sous github.io comme sur le futur domaine.
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import { LEGAL } from './_source/legal.mjs';
import { AGENTS } from './_source/agents.mjs';
import { X, TISSUS, FICHE, NEWS } from './_source/nouveautes.mjs';
const FICHIERS = JSON.parse(fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Z]:)/, '$1'), '_source', 'fichiers.json'), 'utf8'));

const ICI = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Z]:)/, '$1');
// Domaine du client relie le 31/10/2026 (DNS chez Wix) : le site est livre.
// Domaine nu en adresse principale (31/10) : le certificat GitHub pour www n'a jamais ete delivre.
const URL_SITE = 'https://initium3.com/';
const NOM = 'Initium³';
const TEL = '+32 483 71 26 85', TEL_LIEN = '+32483712685', EMAIL = 'initium3outdoor@gmail.com';
const PHOTOS = JSON.parse(fs.readFileSync(path.join(ICI, '_source', 'photos.json'), 'utf8'));
const LANGUES = ['fr', 'nl', 'en'];
const PREFIXE = { fr: '', nl: 'nl/', en: 'en/' };

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const img = (r, id, alt, { grand = false, eager = false } = {}) => {
  const p = PHOTOS[id];
  return `<img src="${r}photos/${id}${grand ? '' : '-800'}.webp" alt="${esc(alt)}" width="${p.l}" height="${p.h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};

/* ---------- adresses des pages, par langue ---------- */
const SLUGS = {
  exterieur: { fr: 'exterieur', nl: 'buiten', en: 'outdoor' },
  interieur: { fr: 'interieur', nl: 'binnen', en: 'indoor' },
  collection: { fr: 'collection', nl: 'collectie', en: 'collection' },
  telechargements: { fr: 'telechargements', nl: 'downloads', en: 'downloads' },
  news: { fr: 'news', nl: 'nieuws', en: 'news' },
  showroom: { fr: 'showroom', nl: 'showroom', en: 'showroom' },
  agents: { fr: 'agents-b2b', nl: 'b2b-agenten', en: 'b2b-agents' },
  pro: { fr: 'espace-pro', nl: 'professionelen', en: 'trade' },
  contact: { fr: 'contact', nl: 'contact', en: 'contact' },
  mentions: { fr: 'mentions-legales', nl: 'juridische-informatie', en: 'legal-notice' },
  confidentialite: { fr: 'confidentialite', nl: 'privacy', en: 'privacy' },
};
const chemin = (lg, cle) => PREFIXE[lg] + (cle ? `${SLUGS[cle][lg]}/` : '');

/* ---------- les textes ---------- */
const T = {
  fr: {
    langue: 'Français', menu: 'Menu', fermer: 'Fermer le menu', evitement: 'Aller au contenu', decouvrir: 'Découvrir',
    univers: { exterieur: 'Extérieur', interieur: 'Intérieur', collection: 'Collection' },
    collectionTitre: 'La collection', voirCollection: 'Voir toute la collection',
    collectionIntro: 'Toutes nos pièces, pour l’intérieur comme pour l’extérieur. Les prix sont réservés aux professionnels : pour un projet, une question ou une visite, écrivez-nous.',
    liens: { showroom: 'Showroom', agents: 'Agents B2B', pro: 'Espace pro', contact: 'Contact' },
    agentsTitre: 'Agents B2B', agentsIntro: 'Architectes, décorateurs, revendeurs, hôtels et restaurants : trouvez l’interlocuteur Initium³ de votre pays. Pour un pays qui n’est pas encore listé, notre siège vous répond directement.',
    tous: 'Tous', siege: 'Siège', ecrire: 'Nous écrire',
    agentDevenir: 'Représenter Initium³ dans votre pays ?', agentDevenirTexte: 'Agents commerciaux et revendeurs : présentez-nous votre activité, nous revenons vers vous rapidement.',
    titreSite: 'Mobilier hybride intérieur & extérieur, Bruxelles',
    descSite: 'Initium³, maison belge de design et de fabrication de mobilier hybride : canapés, salons lounge et collections pensés pour l’intérieur comme pour l’extérieur.',
    introTitre: 'Hybrid living — un mobilier conçu pour le dehors et pensé pour le dedans',
    introA: 'Initium³ dessine et fabrique des pièces pensées pour vivre partout : des canapés aux assises profondes, des cadres en teck massif et des tissus qui supportent le soleil comme la vie de tous les jours.',
    introB: 'Chaque modèle naît d’un même principe : la même exigence de confort et de finition, qu’il soit posé au bord d’une piscine ou au cœur d’un séjour. Une maison belge, un regard méditerranéen, et des collections qui se composent selon l’espace.',
    lireSuite: 'Lire la suite',
    bande: 'Initium³ : la rigueur du design, la liberté du dehors',
    contacter: 'Prendre contact',
    signatureTitre: 'Notre signature se lit dans chaque ligne, chaque matière.',
    signatureTexte: 'Des volumes généreux, des bois nobles, des coutures nettes. Nos designers dessinent en Belgique ; nos ateliers partenaires assemblent chaque pièce avec le soin d’un travail fait main. Découvrez quelques-unes de nos pièces, et laissez-vous inspirer.',
    proTitre: 'Professionnels', proTexte: 'Architectes, décorateurs, revendeurs, hôtels et restaurants : accédez à nos prix professionnels avec votre code d’accès.', proBouton: 'Espace pro',
    piedDevise: 'Belgian house of hybrid furniture design & manufacturing',
    piedMaison: 'La maison', piedCatalogues: 'Collections', droits: 'Tous droits réservés',
    demanderInfos: 'Demander des informations',
    voirShowroom: 'Envie de voir ces pièces en vrai ?', visiter: 'Visiter le showroom',
    showroomTitre: 'Le showroom', showroomAccroche: 'Asseyez-vous, touchez les matières, composez votre salon.',
    showroomTexte: 'Nos collections intérieur et extérieur sont exposées en périphérie de Bruxelles. Venez comparer les tissus, les finitions de teck et les compositions modulables, avec les conseils de notre équipe.',
    adresse: 'Adresse', horaires: 'Horaires', ouverture: 'Du mardi au samedi, de 11 h à 18 h', pays: 'Belgique', rdv: 'Prendre rendez-vous',
    proPageTitre: 'Espace professionnel', proPageIntro: 'Réservé aux architectes, décorateurs, revendeurs et professionnels de l’hôtellerie. Vos prix professionnels s’affichent avec votre code d’accès, et vous pouvez nous envoyer vos demandes de commande directement depuis le catalogue.',
    code: 'Code d’accès', voirPrix: 'Voir les prix', codeNote: 'Aperçu : l’accès par code sera activé à la mise en ligne.',
    demanderCode: 'Demander un code d’accès', demanderCodeTexte: 'Remplissez ce formulaire : nous vérifions votre activité et vous envoyons votre code personnel.',
    societe: 'Société', tva: 'Numéro d’entreprise ou de TVA', nom: 'Nom', email: 'E-mail', telephone: 'Téléphone', activite: 'Activité',
    activites: ['Architecte', 'Décorateur', 'Revendeur', 'Hôtel, restaurant', 'Autre'], message: 'Message', envoyer: 'Envoyer la demande',
    formOk: 'Merci, votre message est bien envoyé. Nous revenons vers vous rapidement.', formErreur: 'Le message n’a pas pu partir. Réessayez dans un instant.',
    contactTitre: 'Parlons de votre projet', contactTexte: 'Une pièce vous intéresse, vous aménagez une terrasse, un hôtel ou un restaurant : écrivez-nous, nous revenons vers vous rapidement.',
    vousEtes: 'Vous êtes', particulier: 'Particulier', professionnel: 'Professionnel', suivre: 'Suivre Initium³ sur Facebook', direct: 'Nous joindre directement',
    infosPiece: 'Bonjour, je souhaite des informations sur : ',
  },
  nl: {
    langue: 'Nederlands', menu: 'Menu', fermer: 'Menu sluiten', evitement: 'Naar de inhoud', decouvrir: 'Ontdekken',
    univers: { exterieur: 'Buiten', interieur: 'Binnen', collection: 'Collectie' },
    collectionTitre: 'De collectie', voirCollection: 'Bekijk de volledige collectie',
    collectionIntro: 'Al onze stukken, voor binnen en voor buiten. De prijzen zijn voorbehouden aan professionelen: voor een project, een vraag of een bezoek, schrijf ons.',
    liens: { showroom: 'Showroom', agents: 'B2B-agenten', pro: 'Professionelen', contact: 'Contact' },
    agentsTitre: 'B2B-agenten', agentsIntro: 'Architecten, decorateurs, verdelers, hotels en restaurants: vind de Initium³-contactpersoon in uw land. Voor een land dat nog niet in de lijst staat, helpt ons hoofdkantoor u rechtstreeks verder.',
    tous: 'Alle', siege: 'Hoofdkantoor', ecrire: 'Schrijf ons',
    agentDevenir: 'Initium³ vertegenwoordigen in uw land?', agentDevenirTexte: 'Handelsagenten en verdelers: stel uw activiteit aan ons voor, wij nemen snel contact met u op.',
    titreSite: 'Hybride meubelen voor binnen & buiten, Brussel',
    descSite: 'Initium³, Belgisch huis voor het ontwerp en de productie van hybride meubelen: sofa’s, loungesets en collecties voor binnen én buiten.',
    introTitre: 'Hybrid living — meubelen ontworpen voor buiten en bedacht voor binnen',
    introA: 'Initium³ ontwerpt en maakt stukken die overal thuishoren: sofa’s met diepe zitting, frames in massief teak en stoffen die zowel de zon als het dagelijkse leven aankunnen.',
    introB: 'Elk model vertrekt vanuit hetzelfde principe: dezelfde eisen aan comfort en afwerking, of het nu naast een zwembad staat of midden in een woonkamer. Een Belgisch huis, een mediterrane blik, en collecties die zich naar de ruimte laten samenstellen.',
    lireSuite: 'Lees meer',
    bande: 'Initium³: de strengheid van design, de vrijheid van buiten',
    contacter: 'Contact opnemen',
    signatureTitre: 'Onze signatuur zit in elke lijn, elk materiaal.',
    signatureTexte: 'Royale volumes, edele houtsoorten, strakke naden. Onze ontwerpers tekenen in België; onze partnerateliers assembleren elk stuk met de zorg van handwerk. Ontdek enkele van onze stukken en laat u inspireren.',
    proTitre: 'Professionelen', proTexte: 'Architecten, decorateurs, verdelers, hotels en restaurants: bekijk onze professionele prijzen met uw toegangscode.', proBouton: 'Professionelen',
    piedDevise: 'Belgian house of hybrid furniture design & manufacturing',
    piedMaison: 'Het huis', piedCatalogues: 'Collecties', droits: 'Alle rechten voorbehouden',
    demanderInfos: 'Informatie aanvragen',
    voirShowroom: 'Deze stukken in het echt bekijken?', visiter: 'Bezoek de showroom',
    showroomTitre: 'De showroom', showroomAccroche: 'Kom zitten, voel de materialen, stel uw salon samen.',
    showroomTexte: 'Onze binnen- en buitencollecties staan opgesteld in de rand rond Brussel. Vergelijk de stoffen, de teakafwerkingen en de modulaire opstellingen, met het advies van ons team.',
    adresse: 'Adres', horaires: 'Openingsuren', ouverture: 'Van dinsdag tot zaterdag, van 11 tot 18 uur', pays: 'België', rdv: 'Afspraak maken',
    proPageTitre: 'Professionele ruimte', proPageIntro: 'Voorbehouden aan architecten, decorateurs, verdelers en professionals uit de horeca. Uw professionele prijzen verschijnen met uw toegangscode, en u kunt ons uw bestelaanvragen rechtstreeks vanuit de catalogus sturen.',
    code: 'Toegangscode', voirPrix: 'Prijzen bekijken', codeNote: 'Voorvertoning: de toegang met code wordt geactiveerd bij de lancering.',
    demanderCode: 'Een toegangscode aanvragen', demanderCodeTexte: 'Vul dit formulier in: wij controleren uw activiteit en sturen u uw persoonlijke code.',
    societe: 'Bedrijf', tva: 'Ondernemings- of btw-nummer', nom: 'Naam', email: 'E-mail', telephone: 'Telefoon', activite: 'Activiteit',
    activites: ['Architect', 'Decorateur', 'Verdeler', 'Hotel, restaurant', 'Andere'], message: 'Bericht', envoyer: 'Aanvraag versturen',
    formOk: 'Bedankt, uw bericht is verstuurd. Wij nemen snel contact met u op.', formErreur: 'Het bericht kon niet worden verstuurd. Probeer het zo meteen opnieuw.',
    contactTitre: 'Laten we over uw project praten', contactTexte: 'Heeft u interesse in een stuk, richt u een terras, hotel of restaurant in? Schrijf ons, wij nemen snel contact met u op.',
    vousEtes: 'U bent', particulier: 'Particulier', professionnel: 'Professional', suivre: 'Volg Initium³ op Facebook', direct: 'Rechtstreeks contact',
    infosPiece: 'Goedendag, ik wens informatie over: ',
  },
  en: {
    langue: 'English', menu: 'Menu', fermer: 'Close menu', evitement: 'Skip to content', decouvrir: 'Discover',
    univers: { exterieur: 'Outdoor', interieur: 'Indoor', collection: 'Collection' },
    collectionTitre: 'The collection', voirCollection: 'View the full collection',
    collectionIntro: 'All our pieces, for indoors and outdoors. Prices are reserved for trade customers: for a project, a question or a visit, write to us.',
    liens: { showroom: 'Showroom', agents: 'B2B agents', pro: 'Trade area', contact: 'Contact' },
    agentsTitre: 'B2B agents', agentsIntro: 'Architects, interior designers, resellers, hotels and restaurants: find the Initium³ contact for your country. For a country not listed yet, our head office will answer you directly.',
    tous: 'All', siege: 'Head office', ecrire: 'Write to us',
    agentDevenir: 'Represent Initium³ in your country?', agentDevenirTexte: 'Sales agents and resellers: tell us about your business and we will get back to you quickly.',
    titreSite: 'Hybrid indoor & outdoor furniture, Brussels',
    descSite: 'Initium³, a Belgian house of hybrid furniture design and manufacturing: sofas, lounge sets and collections made for indoors and outdoors alike.',
    introTitre: 'Hybrid living — furniture designed for outdoors and made for indoors',
    introA: 'Initium³ designs and makes pieces meant to live anywhere: deep-seated sofas, solid teak frames and fabrics that stand up to the sun as well as to everyday life.',
    introB: 'Every model starts from the same principle: the same standard of comfort and finish, whether it sits by a pool or at the heart of a living room. A Belgian house, a Mediterranean eye, and collections that adapt to your space.',
    lireSuite: 'Read more',
    bande: 'Initium³: the rigour of design, the freedom of the outdoors',
    contacter: 'Get in touch',
    signatureTitre: 'Our signature shows in every line, every material.',
    signatureTexte: 'Generous volumes, noble woods, clean seams. Our designers draw in Belgium; our partner workshops assemble every piece with the care of handmade work. Discover a few of our pieces and be inspired.',
    proTitre: 'Trade', proTexte: 'Architects, interior designers, resellers, hotels and restaurants: access our trade prices with your access code.', proBouton: 'Trade area',
    piedDevise: 'Belgian house of hybrid furniture design & manufacturing',
    piedMaison: 'The house', piedCatalogues: 'Collections', droits: 'All rights reserved',
    demanderInfos: 'Request information',
    voirShowroom: 'Want to see these pieces in person?', visiter: 'Visit the showroom',
    showroomTitre: 'The showroom', showroomAccroche: 'Sit down, feel the materials, design your living space.',
    showroomTexte: 'Our indoor and outdoor collections are on display on the outskirts of Brussels. Compare fabrics, teak finishes and modular layouts, with advice from our team.',
    adresse: 'Address', horaires: 'Opening hours', ouverture: 'Tuesday to Saturday, 11 am to 6 pm', pays: 'Belgium', rdv: 'Book a visit',
    proPageTitre: 'Trade area', proPageIntro: 'Reserved for architects, interior designers, resellers and hospitality professionals. Your trade prices appear with your access code, and you can send us order requests directly from the catalogue.',
    code: 'Access code', voirPrix: 'See prices', codeNote: 'Preview: code access will be enabled at launch.',
    demanderCode: 'Request an access code', demanderCodeTexte: 'Fill in this form: we check your business and send you your personal code.',
    societe: 'Company', tva: 'Company or VAT number', nom: 'Name', email: 'Email', telephone: 'Phone', activite: 'Business',
    activites: ['Architect', 'Interior designer', 'Reseller', 'Hotel, restaurant', 'Other'], message: 'Message', envoyer: 'Send request',
    formOk: 'Thank you, your message has been sent. We will get back to you shortly.', formErreur: 'Your message could not be sent. Please try again in a moment.',
    contactTitre: 'Let’s talk about your project', contactTexte: 'Interested in a piece, furnishing a terrace, a hotel or a restaurant? Write to us and we will get back to you quickly.',
    vousEtes: 'You are', particulier: 'Private customer', professionnel: 'Professional', suivre: 'Follow Initium³ on Facebook', direct: 'Reach us directly',
    infosPiece: 'Hello, I would like information about: ',
  },
};

/* ---------- l'espace pro branche (2026-10-28) : textes de assets/pro.js ---------- */
const PRO = {
  fr: { tout: 'Tout', bonjour: 'Connecté :', sortir: 'Se déconnecter', chercher: 'Rechercher un modèle, une référence…', public: 'Prix public HT', pro: 'Prix pro HT', ref: 'Réf.',
    ajouter: 'Ajouter à ma demande', ajoute: 'Ajouté', qte: 'Quantité', demande: 'Ma demande', vide: 'Votre demande est vide.', message: 'Un message pour Initium³ (délai, livraison, coloris…)',
    envoyer: 'Envoyer ma demande', envoyee: 'Merci, votre demande est envoyée. Initium³ vous recontacte rapidement.', retirer: 'Retirer', total: 'Total HT',
    surDemande: 'Prix sur demande', aucun: 'Aucun modèle ne correspond.', fermer: 'Fermer', articles: 'article(s)',
    codeFaux: 'Code incorrect. Vérifiez les 8 chiffres.', trop: 'Trop d’essais. Réessayez dans quelques minutes.', champs: 'Merci de remplir la société, le numéro d’entreprise, le nom et un e-mail valide.',
    attente: 'Merci ! Nous vérifions votre demande et vous envoyons votre code personnel par e-mail très rapidement.', erreur: 'Une erreur est survenue. Réessayez dans un instant.' },
  nl: { tout: 'Alles', bonjour: 'Aangemeld:', sortir: 'Afmelden', chercher: 'Zoek een model, een referentie…', public: 'Publieksprijs excl. btw', pro: 'Pro-prijs excl. btw', ref: 'Ref.',
    ajouter: 'Toevoegen aan mijn aanvraag', ajoute: 'Toegevoegd', qte: 'Aantal', demande: 'Mijn aanvraag', vide: 'Uw aanvraag is leeg.', message: 'Een bericht voor Initium³ (termijn, levering, kleur…)',
    envoyer: 'Aanvraag versturen', envoyee: 'Bedankt, uw aanvraag is verstuurd. Initium³ neemt snel contact met u op.', retirer: 'Verwijderen', total: 'Totaal excl. btw',
    surDemande: 'Prijs op aanvraag', aucun: 'Geen enkel model komt overeen.', fermer: 'Sluiten', articles: 'artikel(en)',
    codeFaux: 'Onjuiste code. Controleer de 8 cijfers.', trop: 'Te veel pogingen. Probeer het over enkele minuten opnieuw.', champs: 'Vul het bedrijf, het ondernemingsnummer, de naam en een geldig e-mailadres in.',
    attente: 'Bedankt! We controleren uw aanvraag en sturen u zeer snel uw persoonlijke code per e-mail.', erreur: 'Er is een fout opgetreden. Probeer het zo meteen opnieuw.' },
  en: { tout: 'All', bonjour: 'Signed in:', sortir: 'Sign out', chercher: 'Search a model, a reference…', public: 'Retail price excl. VAT', pro: 'Trade price excl. VAT', ref: 'Ref.',
    ajouter: 'Add to my request', ajoute: 'Added', qte: 'Quantity', demande: 'My request', vide: 'Your request is empty.', message: 'A message for Initium³ (lead time, delivery, colours…)',
    envoyer: 'Send my request', envoyee: 'Thank you, your request has been sent. Initium³ will get back to you shortly.', retirer: 'Remove', total: 'Total excl. VAT',
    surDemande: 'Price on request', aucun: 'No model matches.', fermer: 'Close', articles: 'item(s)',
    codeFaux: 'Wrong code. Please check the 8 digits.', trop: 'Too many attempts. Please try again in a few minutes.', champs: 'Please fill in the company, the company number, the name and a valid email.',
    attente: 'Thank you! We are checking your request and will email you your personal code very shortly.', erreur: 'Something went wrong. Please try again in a moment.' },
};

/* Les choix d'un modele (assets/modeles.js, 2026-12-19), communs a la collection et a l'espace pro. */
const CHOIX = {
  fr: { taille: 'Taille', plateau: 'Plateau', pieds: 'Pieds', finition: 'Finition',
    pluriels: { taille: 'tailles', plateau: 'plateaux', pieds: 'choix de pieds', finition: 'finitions' },
    tissu: 'Tissu au choix', nuancier: 'voir le nuancier',
    aConfirmer: 'Combinaison sur demande : la photo montre une version proche, disponibilité à confirmer avec Initium³.',
    photoAutre: 'La photo montre ce modèle dans une autre couleur.' },
  nl: { taille: 'Afmeting', plateau: 'Blad', pieds: 'Poten', finition: 'Afwerking',
    pluriels: { taille: 'afmetingen', plateau: 'bladen', pieds: 'soorten poten', finition: 'afwerkingen' },
    tissu: 'Stof naar keuze', nuancier: 'bekijk de stalenkaart',
    aConfirmer: 'Combinatie op aanvraag: de foto toont een gelijkaardige versie, beschikbaarheid te bevestigen met Initium³.',
    photoAutre: 'De foto toont dit model in een andere kleur.' },
  en: { taille: 'Size', plateau: 'Top', pieds: 'Legs', finition: 'Finish',
    pluriels: { taille: 'sizes', plateau: 'tops', pieds: 'leg options', finition: 'finishes' },
    tissu: 'Fabric of your choice', nuancier: 'see the fabric swatches',
    aConfirmer: 'Combination on request: the photo shows a similar version, availability to be confirmed with Initium³.',
    photoAutre: 'The photo shows this model in another colour.' },
};

/* ---------- la collection publique (2026-11-05) : textes de assets/collection.js ---------- */
const COLL = {
  fr: { tout: 'Tout', categorie: 'Catégorie', ref: 'Référence', fermer: 'Fermer', infos: 'Demander des informations',
    prixPro: 'Prix réservés aux professionnels :', espacePro: 'accéder à l’espace pro',
    erreur: 'La collection n’a pas pu se charger. Rechargez la page dans un instant.' },
  nl: { tout: 'Alles', categorie: 'Categorie', ref: 'Referentie', fermer: 'Sluiten', infos: 'Informatie aanvragen',
    prixPro: 'Prijzen voorbehouden aan professionelen:', espacePro: 'naar de professionele ruimte',
    erreur: 'De collectie kon niet worden geladen. Herlaad de pagina zo meteen.' },
  en: { tout: 'All', categorie: 'Category', ref: 'Reference', fermer: 'Close', infos: 'Request information',
    prixPro: 'Prices reserved for trade customers:', espacePro: 'go to the trade area',
    erreur: 'The collection could not be loaded. Please reload the page in a moment.' },
};

/* ---------- les univers et les pieces (noms descriptifs en attendant les vrais) ----------
   Olivier, 12/11 : les noms de modeles (Galet, Olwen, Lungo, BOHO...) ne se traduisent JAMAIS, dans aucune langue. */
const N = (fr, nl, en) => ({ fr, nl, en });
const UNIVERS = [
  { cle: 'exterieur', couverture: 'v03',
    titre: N('Mobilier d’extérieur', 'Buitenmeubelen', 'Outdoor furniture'),
    intro: N('Canapés, salons lounge et tables pensés pour la terrasse, le jardin et le bord de piscine. Des assises profondes, des tissus techniques et du teck massif, qui traversent les saisons.',
      'Sofa’s, loungesets en tafels voor het terras, de tuin en de rand van het zwembad. Diepe zitting, technische stoffen en massief teak die elk seizoen doorstaan.',
      'Sofas, lounge sets and tables for the terrace, the garden and the poolside. Deep seats, technical fabrics and solid teak that last through the seasons.'),
    pieces: [
      ['v03', N('Salon d’angle sur socle teck', 'Hoeksalon op teakplint', 'Corner set on teak base')],
      ['v24', N('Canapé trois places teck', 'Driezitsbank in teak', 'Three-seater teak sofa')],
      ['v01', N('Canapé courbe bouclette', 'Gebogen sofa in bouclé', 'Curved bouclé sofa')],
      ['v08', N('Canapé d’angle sauge', 'Hoeksofa salie', 'Sage corner sofa')],
      ['v37', N('Salon lounge teck', 'Teak loungeset', 'Teak lounge set')],
      ['v18', N('Canapé modulable gris perle', 'Modulaire sofa parelgrijs', 'Pearl grey modular sofa')],
      ['v26', N('Ensemble courbe et tables rondes', 'Gebogen set met ronde tafels', 'Curved set with round tables')],
      ['v09', N('Table à manger et fauteuils tressés', 'Eettafel met gevlochten stoelen', 'Dining table and woven chairs')],
      ['v19', N('Poufs Galet en bouclette', 'Galet poefs in bouclé', 'Galet bouclé poufs')],
      ['v34', N('Canapé bouclette et table teck', 'Bouclé sofa en teaktafel', 'Bouclé sofa and teak table')],
      ['v21', N('Canapé d’angle terrasse', 'Hoeksofa terras', 'Terrace corner sofa')],
      ['v39', N('Table de jardin tressée', 'Gevlochten tuintafel', 'Woven garden table')],
    ] },
  { cle: 'interieur', couverture: 'v16',
    titre: N('Mobilier d’intérieur', 'Binnenmeubelen', 'Indoor furniture'),
    intro: N('Les mêmes lignes, à l’intérieur. Des pièces conçues pour passer du salon à la terrasse sans rien perdre de leur allure : c’est tout le sens du mobilier hybride.',
      'Dezelfde lijnen, binnen. Stukken die van de woonkamer naar het terras gaan zonder iets van hun uitstraling te verliezen: dat is hybride meubilair.',
      'The same lines, indoors. Pieces designed to move from the living room to the terrace without losing any of their presence: that is what hybrid furniture means.'),
    pieces: [
      ['v20', N('Canapé cadre teck', 'Sofa met teakframe', 'Teak frame sofa')],
      ['v02', N('Canapé bouclette accoudoirs teck', 'Bouclé sofa met teak armleuningen', 'Bouclé sofa with teak arms')],
      ['v11', N('Fauteuils lounge', 'Loungefauteuils', 'Lounge armchairs')],
      ['v15', N('Canapé sur socle teck', 'Sofa op teakplint', 'Sofa on teak base')],
      ['v25', N('Canapé courbe', 'Gebogen sofa', 'Curved sofa')],
      ['v23', N('Canapé gris perle', 'Parelgrijze sofa', 'Pearl grey sofa')],
      ['v07', N('Canapé bouclette', 'Bouclé sofa', 'Bouclé sofa')],
      ['v16', N('Salon face à la mer', 'Salon met zeezicht', 'Sea view living room')],
    ] },
];
const SIGNATURE = [['v20', 'interieur', N('Canapé cadre teck', 'Sofa met teakframe', 'Teak frame sofa')], ['v14', 'exterieur', N('Fauteuil gris chiné', 'Fauteuil gemêleerd grijs', 'Mottled grey armchair')],
  ['v11', 'exterieur', N('Fauteuils lounge', 'Loungefauteuils', 'Lounge armchairs')], ['v25', 'interieur', N('Canapé courbe', 'Gebogen sofa', 'Curved sofa')]];

/* ---------- gabarit ---------- */
/* Descriptions meta (2026-12-08, audit SEO) : 120-160 caracteres pour Google.
   Elles remplacent seulement la balise description ; le texte visible de la page ne change pas.
   Une page absente d'ici garde sa description d'origine. */
const META = {
  fr: {
    exterieur: 'Canapés, salons lounge et tables pour terrasse, jardin et bord de piscine : assises profondes, tissus techniques et teck massif, faits pour durer.',
    showroom: 'Showroom Initium³ près de Bruxelles : comparez les tissus, les finitions de teck et les compositions modulables de nos collections intérieur et extérieur.',
    news: 'Distinctions, salons, presse : les dernières nouvelles d’Initium³, maison belge de mobilier hybride pensé pour l’intérieur comme pour l’extérieur.',
    agents: 'Architectes, décorateurs, revendeurs, hôtels et restaurants : trouvez l’agent Initium³ de votre pays, ou écrivez directement à notre siège.',
    pro: 'Espace réservé aux architectes, décorateurs, revendeurs et hôteliers : prix professionnels avec code d’accès et demandes de commande en ligne.',
    mentions: 'Mentions légales d’Initium³ : éditeur du site, hébergement, réalisation, propriété intellectuelle et prix de la maison belge de mobilier.',
    confidentialite: 'Confidentialité et cookies chez Initium³ : données collectées, vérification du numéro de TVA, accès, durée de conservation et vos droits.',
  },
  nl: {
    showroom: 'Showroom van Initium³ bij Brussel: vergelijk stoffen, teakafwerkingen en modulaire opstellingen van onze binnen- en buitencollecties.',
    news: 'Onderscheidingen, beurzen, pers: het laatste nieuws van Initium³, Belgisch huis voor hybride meubelen voor binnen én buiten.',
    agents: 'Architecten, decorateurs, verdelers, hotels en restaurants: vind de Initium³-agent in uw land, of schrijf rechtstreeks naar ons hoofdkantoor.',
    pro: 'Voorbehouden aan architecten, decorateurs, verdelers en horeca: professionele prijzen met toegangscode en bestelaanvragen via de catalogus.',
    mentions: 'Juridische informatie van Initium³: uitgever van de site, hosting, realisatie, intellectuele eigendom en prijzen van het Belgische meubelhuis.',
    confidentialite: 'Privacy en cookies bij Initium³: welke gegevens we verzamelen, controle van het btw-nummer, wie toegang heeft, bewaartermijn en uw rechten.',
  },
  en: {
    news: 'Awards, fairs, press: the latest news from Initium³, the Belgian house of hybrid furniture designed for indoors and outdoors alike.',
    agents: 'Architects, interior designers, resellers, hotels and restaurants: find the Initium³ agent for your country, or write to our head office.',
    pro: 'Reserved for architects, interior designers, resellers and hospitality: trade prices with your access code and order requests from the catalogue.',
    mentions: 'Legal notice for Initium³: website publisher, hosting, website credits, intellectual property and prices of the Belgian furniture house.',
    confidentialite: 'Privacy and cookies at Initium³: what data we collect and why, VAT number check, who can see it, how long we keep it and your rights.',
  },
};

function page(lg, cle, { titre, description, corps, clair = false, jsonld = [], apres = '' }) {
  description = (META[lg] && META[lg][cle]) || description;
  const t = T[lg];
  const ici = chemin(lg, cle);
  const r = '../'.repeat(ici.split('/').filter(Boolean).length);
  const lien = (l, c) => r + chemin(l, c);
  const univers = ['exterieur', 'interieur', 'collection'].map((c) => `<a href="${lien(lg, c)}">${t.univers[c]}</a>`).join('');
  // Olivier, 10/11 : Telechargements juste apres Collection, puis News.
  const dl = `<a href="${lien(lg, 'telechargements')}">${X[lg].telechargements}</a>`;
  const navHaut = univers + dl + `<a href="${lien(lg, 'news')}">${X[lg].news}</a>`;
  const alternates = LANGUES.map((l) => `<link rel="alternate" hreflang="${l}" href="${URL_SITE}${chemin(l, cle)}">`).join('\n');
  // Fil d'Ariane pour Google (audit SEO du 08/12) : Accueil > page, sur toutes les pages sauf l'accueil.
  if (cle) jsonld = [...jsonld, { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: NOM, item: URL_SITE + chemin(lg, null) },
    { '@type': 'ListItem', position: 2, name: titre.split(' — ')[0], item: URL_SITE + ici }] }];
  const langues = LANGUES.map((l) => l === lg ? `<span aria-current="true">${l.toUpperCase()}</span>` : `<a href="${lien(l, cle)}" hreflang="${l}" lang="${l}" title="${T[l].langue}">${l.toUpperCase()}</a>`).join('');

  return `<!DOCTYPE html>
<html lang="${lg}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js')</script>
<title>${esc(titre)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${URL_SITE}${ici}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${URL_SITE}${chemin('fr', cle)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${NOM}">
<meta property="og:title" content="${esc(titre)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${URL_SITE}photos/v03.webp">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="${r}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}assets/style.css?v=27">
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>
<body class="${clair ? 'entete-clair' : ''}">
<a class="evitement" href="#contenu">${t.evitement}</a>
<header class="entete" data-entete>
  <a class="marque" href="${lien(lg, null)}" aria-label="${NOM}"></a>
  <nav class="nav-univers" aria-label="${t.menu}">${navHaut}</nav>
  <div class="entete-droite">
    <nav class="langues" aria-label="Langue / Taal / Language">${langues}</nav>
    <button class="burger" type="button" aria-expanded="false" aria-controls="panneau" aria-label="${t.menu}" data-libelle-fermer="${t.fermer}"><span></span><span></span></button>
  </div>
</header>
<div class="panneau" id="panneau" hidden>
  <nav class="panneau-grands" aria-label="${t.menu}">${navHaut}</nav>
  <nav class="panneau-petits" aria-label="${t.piedMaison}">
    ${['showroom', 'agents', 'pro', 'contact'].map((c) => `<a href="${lien(lg, c)}">${t.liens[c]}</a>`).join('')}
  </nav>
</div>
<main id="contenu">
${corps(r, lien)}
</main>
<footer class="pied">
  <div class="pied-grille">
    <div class="pied-marque-bloc">
      <p class="pied-marque" role="img" aria-label="${NOM}, rinato nel 2026, inspirato dal 2003"></p>
      <p class="pied-devise">${t.piedDevise}</p>
    </div>
    <nav aria-label="${t.piedMaison}"><p class="pied-titre">${t.piedMaison}</p>${['showroom', 'agents', 'pro', 'contact'].map((c) => `<a href="${lien(lg, c)}">${t.liens[c]}</a>`).join('')}<a href="${lien(lg, 'news')}">${X[lg].news}</a><a href="https://www.facebook.com/profile.php?id=61589969791042" rel="noopener">Facebook</a></nav>
    <nav aria-label="${t.piedCatalogues}"><p class="pied-titre">${t.piedCatalogues}</p>${univers}${dl}</nav>
    <nav aria-label="Langue"><p class="pied-titre">${t.langue}</p>${LANGUES.map((l) => `<a href="${lien(l, cle)}" hreflang="${l}">${T[l].langue}</a>`).join('')}</nav>
  </div>
  <p class="pied-bas">© ${NOM} · ${t.droits} · <a href="${lien(lg, 'mentions')}">${LEGAL[lg].mentions.titre}</a> · <a href="${lien(lg, 'confidentialite')}">${LEGAL[lg].confidentialite.titre}</a> · <a class="lien-locweb" href="https://locweb.fr" target="_blank" rel="noopener">LocWeb</a></p>
</footer>
<script>
  window.LOCWEB_CONFIG = {
    supabaseUrl: 'https://ibqawtgnucakzdldnitj.supabase.co',
    supabaseAnonKey: 'sb_publishable_rpLrUo4Cqnfl8zSohDqO0A_Q5Vkj2Hk',
    clientId: '',
    ga4Id: ''
  };
</script>
<script src="${r}assets/site.js?v=5" defer></script>
${apres}
<script src="${r}mesure.js" defer></script>
</body>
</html>
`;
}

/* ---------- blocs communs ---------- */
const tuiles = (r, lien, lg, liste) => `<div class="tuiles">${liste.map((u) => `<a class="tuile reveler" href="${lien(lg, u.cle)}">
  <span class="tuile-photo">${img(r, u.couverture, u.titre[lg])}</span>
  <span class="tuile-nom">${T[lg].univers[u.cle]}</span>
</a>`).join('')}</div>`;

const pages = [];

for (const lg of LANGUES) {
  const t = T[lg];

  /* ACCUEIL */
  pages.push([lg, null, {
    titre: `${NOM} — ${t.titreSite}`,
    description: t.descSite,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'FurnitureStore', name: NOM, alternateName: ['Initium3', 'Outlet Design In Out'],
      url: URL_SITE + PREFIXE[lg], image: `${URL_SITE}photos/v03.webp`, areaServed: 'BE', award: 'Brussels Balthazar 2026, 3e place, catégorie Love at first sight (canapé Olwen)',
      address: { '@type': 'PostalAddress', streetAddress: 'Bergensesteenweg 456', postalCode: '1600', addressLocality: 'Sint-Pieters-Leeuw', addressCountry: 'BE' }, telephone: TEL_LIEN, email: EMAIL, openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '11:00', closes: '18:00' }], sameAs: ['https://www.facebook.com/profile.php?id=61589969791042'] }],
    corps: (r, lien) => `
<section class="ouverture" data-ouverture>
  ${['v03', 'v24', 'v16', 'v01'].map((id, i) => `<div class="diapo${i === 0 ? ' active' : ''}">${img(r, id, '', { grand: true, eager: i === 0 })}</div>`).join('')}
  <div class="ouverture-voile"></div>
  <a class="fleche" href="#distinction" aria-label="${t.decouvrir}"><span></span></a>
</section>

<section class="distinction" id="distinction" data-evenements aria-labelledby="evts-titre">
  <!-- Nicolas, 12/11 : une fleche a droite pour voir les autres evenements (les articles News suivants), et un titre de section. -->
  <div class="evts-tete">
    <h2 id="evts-titre">${X[lg].evtsTitre}</h2>
    <a class="lien-maj" href="${lien(lg, 'news')}">${X[lg].toutesNews}</a>
  </div>
  <div class="evts-piste" data-piste>
    <div class="evt">
      <figure class="distinction-affiche${PHOTOS['n-affiche'].l > PHOTOS['n-affiche'].h ? ' paysage' : ''} reveler">${img(r, 'n-affiche', 'Nominees Balthazar 2026, Love at first sight, Initium, stand 4-203')}</figure>
      <div class="distinction-texte reveler">
        <p class="distinction-eyebrow">${X[lg].distEyebrow}</p>
        <h3>${X[lg].distTitre}</h3>
        <p>${X[lg].distTexte}</p>
        <div class="distinction-liens">
          <a class="lien-maj" href="${lien(lg, 'collection')}#olwen">${X[lg].decouvrirOlwen}</a>
          <a class="lien-maj" href="${lien(lg, 'news')}#balthazar-2026">${X[lg].lireNews}</a>
        </div>
      </div>
    </div>
    ${NEWS.filter((a) => a.id !== 'balthazar-2026').map((a) => `<div class="evt">
      <figure class="distinction-affiche${PHOTOS[a.photos[0]].l > PHOTOS[a.photos[0]].h ? ' paysage' : ''}">${img(r, a.photos[0], a.titre[lg])}</figure>
      <div class="distinction-texte">
        <p class="distinction-eyebrow">${a.etiquette[lg]} · <time datetime="${a.date}">${dateLongue(a.date)}</time></p>
        <h3>${a.titre[lg]}</h3>
        <p>${a.chapo[lg]}</p>
        <div class="distinction-liens"><a class="lien-maj" href="${lien(lg, 'news')}#${a.id}">${X[lg].lireNews}</a></div>
      </div>
    </div>`).join('\n    ')}
  </div>
  ${NEWS.length > 1 ? `<button type="button" class="evts-fleche evts-prec" data-prec aria-label="${X[lg].evtPrec}" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
  <button type="button" class="evts-fleche evts-suiv" data-suiv aria-label="${X[lg].evtSuiv}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>` : ''}
</section>

<section class="intro" id="intro">
  <h1 class="intro-titre reveler">${t.introTitre}</h1>
  <div class="intro-colonnes">
    <div class="intro-gauche reveler">
      <p>${t.introA}</p>
      <a class="lien-maj" href="${lien(lg, 'showroom')}">${t.lireSuite}</a>
      <figure>${img(r, 'v10', '')}</figure>
    </div>
    <div class="intro-droite reveler">
      <figure>${img(r, 'v02', '')}</figure>
      <p>${t.introB}</p>
    </div>
  </div>
</section>

<section class="bande">
  <div class="bande-tete">
    <h2 class="reveler">${t.bande}</h2>
    <a class="lien-maj reveler" href="${lien(lg, 'contact')}">${t.contacter}</a>
  </div>
  ${tuiles(r, lien, lg, UNIVERS)}
</section>

<section class="signature">
  <div class="signature-tete">
    <h2 class="reveler">${t.signatureTitre}</h2>
    <p class="reveler">${t.signatureTexte}</p>
  </div>
  <div class="signature-grille">
    <div class="signature-pieces">
      ${SIGNATURE.map(([id, c, nom]) => `<a class="piece reveler" href="${lien(lg, c)}">
        <span class="piece-photo">${img(r, id, nom[lg])}</span>
        <span class="piece-nom">${nom[lg]}</span><span class="piece-cat">${t.univers[c]}</span>
      </a>`).join('')}
    </div>
    <figure class="signature-grande reveler">${img(r, 'v37', '', { grand: true })}</figure>
  </div>
</section>

<section class="pro-bande">
  <div>
    <h2 class="reveler">${t.proTitre}</h2>
    <p class="reveler">${t.proTexte}</p>
  </div>
  <a class="lien-maj reveler" href="${lien(lg, 'pro')}">${t.proBouton}</a>
</section>`,
  }]);

  /* UNIVERS */
  for (const u of UNIVERS) {
    pages.push([lg, u.cle, {
      titre: `${u.titre[lg]} — ${NOM}`,
      description: u.intro[lg],
      corps: (r, lien) => `
<section class="tete-univers">
  <div class="tete-univers-image">${img(r, u.couverture, u.titre[lg], { grand: true, eager: true })}</div>
  <div class="tete-univers-voile"></div>
  <h1>${u.titre[lg]}</h1>
</section>
<section class="univers-intro">
  <p class="reveler">${u.intro[lg]}</p>
  <a class="lien-maj reveler" href="${lien(lg, 'collection')}">${t.voirCollection}</a>
</section>
<section class="catalogue">
  ${u.pieces.map(([id, nom]) => `<figure class="piece reveler">
    <span class="piece-photo">${img(r, id, nom[lg])}</span>
    <figcaption><span class="piece-nom">${nom[lg]}</span><span class="piece-cat">${t.univers[u.cle]}</span>
    <a class="piece-lien" href="${lien(lg, 'contact')}?piece=${encodeURIComponent(nom[lg])}">${t.demanderInfos}</a></figcaption>
  </figure>`).join('')}
</section>
<section class="bande">
  <div class="bande-tete">
    <h2 class="reveler">${t.voirShowroom}</h2>
    <a class="lien-maj reveler" href="${lien(lg, 'showroom')}">${t.visiter}</a>
  </div>
  ${tuiles(r, lien, lg, UNIVERS.filter((x) => x !== u))}
</section>`,
    }]);
  }

  /* COLLECTION PUBLIQUE (2026-11-05) : toutes les fiches, sans prix, lues en base par assets/collection.js */
  pages.push([lg, 'collection', {
    titre: `${t.collectionTitre} — ${NOM}`,
    description: t.collectionIntro,
    apres: `<script>window.IN_COLLECTION = ${JSON.stringify({ langue: lg, titre: t.univers.collection, badge: X[lg].badge, nuancierUrl: '/' + chemin(lg, 'telechargements') + '#tissus', ...CHOIX[lg], ...COLL[lg] })};</script>
<script src="../${PREFIXE[lg] ? '../' : ''}assets/pro-mots.js?v=6" defer></script>
<script src="../${PREFIXE[lg] ? '../' : ''}assets/modeles.js?v=3" defer></script>
<script src="../${PREFIXE[lg] ? '../' : ''}assets/collection.js?v=5" defer></script>`,
    corps: (r, lien) => `
<section class="tete-univers">
  <div class="tete-univers-image">${img(r, 'v26', t.collectionTitre, { grand: true, eager: true })}</div>
  <div class="tete-univers-voile"></div>
  <h1>${t.collectionTitre}</h1>
</section>
<section class="univers-intro">
  <p class="reveler">${t.collectionIntro}</p>
</section>
<section class="col-zone" data-collection data-contact="${lien(lg, 'contact')}" data-pro="${lien(lg, 'pro')}">
  <p class="pro-attente">…</p>
</section>
<section class="pro-bande">
  <div>
    <h2 class="reveler">${t.proTitre}</h2>
    <p class="reveler">${t.proTexte}</p>
  </div>
  <a class="lien-maj reveler" href="${lien(lg, 'pro')}">${t.proBouton}</a>
</section>`,
  }]);

  /* SHOWROOM */
  pages.push([lg, 'showroom', {
    titre: `${t.showroomTitre} — ${NOM}`,
    description: t.showroomTexte,
    corps: (r, lien) => `
<section class="tete-univers tete-univers-claire">
  <div class="tete-univers-image">${img(r, 'showroom', t.showroomTitre, { grand: true, eager: true })}</div>
  <div class="tete-univers-voile"></div>
  <h1>${t.showroomTitre}</h1>
</section>
<section class="signature">
  <div class="signature-tete">
    <h2 class="reveler">${t.showroomAccroche}</h2>
    <div class="reveler">
      <p>${t.showroomTexte}</p>
      <dl class="infos">
        <div><dt>${t.adresse}</dt><dd><a href="https://www.google.com/maps/search/?api=1&amp;query=Bergensesteenweg+456+1600+Sint-Pieters-Leeuw" target="_blank" rel="noopener">Bergensesteenweg 456<br>1600 Sint-Pieters-Leeuw</a><br>${t.pays}</dd></div>
        <div><dt>${t.horaires}</dt><dd>${t.ouverture}</dd></div>
      </dl>
      <a class="lien-maj" href="${lien(lg, 'contact')}">${t.rdv}</a>
    </div>
  </div>
</section>`,
  }]);

  /* TELECHARGEMENTS (Olivier, 10/11) : tissus et fiche technique, fichiers dans fichiers/ */
  const mo = (f) => (FICHIERS[f] / 1048576).toFixed(1).replace('.', lg === 'en' ? '.' : ',') + (lg === 'fr' ? ' Mo' : ' MB');
  const carteDl = (r, prefixe, nom, titre) => {
    const f = `initium3-${prefixe}-${nom}.jpg`;
    return `<figure class="dl-carte">
      <a class="dl-apercu" href="${r}fichiers/${f}" target="_blank" rel="noopener" aria-label="${esc(X[lg].voir)} : ${esc(titre)}"><img src="${r}fichiers/${prefixe}-${nom}-800.webp" alt="${esc(titre)}" loading="lazy" decoding="async"></a>
      <figcaption><span class="dl-nom">${esc(titre)}</span><a class="dl-lien" href="${r}fichiers/${f}" download>${X[lg].telecharger} <small>JPG · ${mo(f)}</small></a></figcaption>
    </figure>`;
  };
  pages.push([lg, 'telechargements', {
    titre: `${{ fr: 'Téléchargements : tissus et fiches techniques', nl: 'Downloads: stoffen en technische fiches', en: 'Downloads: fabrics and technical sheets' }[lg]} — ${NOM}`,
    description: X[lg].dlIntro,
    clair: true,
    corps: (r, lien) => `
<section class="page-texte">
  <h1>${X[lg].telechargements}</h1>
  <p class="page-chapo">${X[lg].dlIntro}</p>
  <nav class="col-rubriques dl-sommaire" aria-label="${X[lg].telechargements}"><a href="#tissus">${X[lg].tissus}</a><a href="#fiche-technique">${X[lg].fiche}</a></nav>
</section>
<section class="dl-zone" id="tissus">
  <div class="dl-tete"><h2>${X[lg].tissus}</h2><a class="lien-maj" href="${r}fichiers/initium3-nuancier-tissus.pdf" download>${X[lg].toutTissus} · ${X[lg].pdf} ${mo('initium3-nuancier-tissus.pdf')}</a></div>
  <div class="dl-grille">${TISSUS.map(([nom, titre]) => carteDl(r, 'tissus', nom, titre)).join('')}</div>
</section>
<section class="dl-zone" id="fiche-technique">
  <div class="dl-tete"><h2>${X[lg].fiche}</h2><a class="lien-maj" href="${r}fichiers/initium3-fiche-technique.pdf" download>${X[lg].toutFiche} · ${X[lg].pdf} ${mo('initium3-fiche-technique.pdf')}</a></div>
  <div class="dl-grille">${FICHE.map(([nom, titre]) => carteDl(r, 'fiche', nom, titre[lg])).join('')}</div>
</section>
<section class="pro-bande">
  <div>
    <h2 class="reveler">${t.proTitre}</h2>
    <p class="reveler">${t.proTexte}</p>
  </div>
  <a class="lien-maj reveler" href="${lien(lg, 'contact')}">${t.contacter}</a>
</section>`,
  }]);

  /* NEWS (Olivier, 10/11) : articles de _source/nouveautes.mjs, du plus recent au plus ancien */
  const dateLongue = (d) => new Intl.DateTimeFormat({ fr: 'fr-BE', nl: 'nl-BE', en: 'en-GB' }[lg], d.length === 7 ? { month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date((d.length === 7 ? d + '-15' : d) + 'T12:00:00Z'));
  pages.push([lg, 'news', {
    titre: `${X[lg].evtsTitre} — ${NOM}`,
    description: X[lg].newsIntro,
    clair: true,
    jsonld: NEWS.map((a) => ({ '@context': 'https://schema.org', '@type': 'NewsArticle', headline: a.titre[lg], datePublished: a.date, description: a.chapo[lg],
      image: [...a.photos, ...(a.galerie || [])].map((p) => `${URL_SITE}photos/${p}.webp`), publisher: { '@type': 'Organization', name: NOM }, inLanguage: lg })),
    corps: (r, lien) => `
<section class="page-texte">
  <h1>${X[lg].news}</h1>
  <p class="page-chapo">${X[lg].newsIntro}</p>
</section>
${NEWS.map((a) => `<article class="article" id="${a.id}">
  <div class="article-tete">
    <p class="distinction-eyebrow">${a.etiquette[lg]} · <time datetime="${a.date}">${dateLongue(a.date)}</time></p>
    <h2>${a.titre[lg]}</h2>
    <p class="article-chapo">${a.chapo[lg]}</p>
    ${a.texte[lg].map((p) => `<p>${p}</p>`).join('\n    ')}
    ${a.id === 'balthazar-2026' ? `<a class="lien-maj" href="${lien(lg, 'collection')}#olwen">${X[lg].decouvrirOlwen}</a>` : ''}
  </div>
  <div class="article-photos${PHOTOS[a.photos[0]].l > PHOTOS[a.photos[0]].h ? ' une-paysage' : ''}">${a.photos.map((p, i) => `<figure class="${i === 0 ? 'article-une' : ''}">${img(r, p, i === 0 ? a.titre[lg] : '', { grand: i < 2 })}</figure>`).join('')}</div>
  ${a.galerie ? `<div class="article-galerie">${a.galerie.map((p) => `<figure>${img(r, p, '')}</figure>`).join('')}</div>` : ''}
</article>`).join('\n')}`,
  }]);

  /* AGENTS B2B (Olivier, 08/11) : le siege, puis les agents de _source/agents.mjs, filtre par pays */
  const nomPays = (code) => { try { return new Intl.DisplayNames([lg], { type: 'region' }).of(code); } catch (e) { return code; } };
  const pays = [...new Set(AGENTS.map((a) => a.pays))];
  pages.push([lg, 'agents', {
    titre: `${t.agentsTitre} — ${NOM}`,
    description: t.agentsIntro,
    clair: true,
    apres: pays.length > 1 ? `<script>
document.querySelectorAll('[data-filtre]').forEach(function (b) {
  b.addEventListener('click', function () {
    var p = b.getAttribute('data-filtre');
    document.querySelectorAll('[data-filtre]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    document.querySelectorAll('[data-pays]').forEach(function (c) { c.hidden = p !== '' && c.getAttribute('data-pays') !== p; });
  });
});
</script>` : '',
    corps: (r, lien) => `
<section class="page-texte">
  <h1>${t.agentsTitre}</h1>
  <p class="page-chapo">${t.agentsIntro}</p>
</section>
<section class="agents">
  ${pays.length > 1 ? `<nav class="col-rubriques" aria-label="${t.agentsTitre}"><button type="button" data-filtre="" aria-pressed="true">${t.tous}</button>${pays.map((p) => `<button type="button" data-filtre="${esc(p)}" aria-pressed="false">${esc(nomPays(p))}</button>`).join('')}</nav>` : ''}
  <div class="agents-grille">
    <article class="agent agent-siege">
      <p class="agent-pays">${t.siege} · ${t.pays}</p>
      <h2 class="agent-nom">${NOM}</h2>
      <p>Bergensesteenweg 456<br>1600 Sint-Pieters-Leeuw</p>
      <a class="lien-maj" href="${lien(lg, 'contact')}">${t.ecrire}</a>
    </article>
    ${AGENTS.map((a) => `<article class="agent" data-pays="${esc(a.pays)}">
      <p class="agent-pays">${esc(nomPays(a.pays))}${a.zone ? ' · ' + esc(a.zone) : ''}</p>
      <h2 class="agent-nom">${esc(a.nom)}</h2>
      ${a.societe ? `<p class="agent-societe">${esc(a.societe)}</p>` : ''}
      ${a.adresse ? `<p>${esc(a.adresse)}</p>` : ''}
      <p class="agent-contacts">${a.telephone ? `<a href="tel:${esc(a.telephone.replace(/[^\d+]/g, ''))}">${esc(a.telephone)}</a>` : ''}${a.email ? `<a href="mailto:${esc(a.email)}">${esc(a.email)}</a>` : ''}</p>
    </article>`).join('\n    ')}
  </div>
</section>
<section class="pro-bande">
  <div>
    <h2 class="reveler">${t.agentDevenir}</h2>
    <p class="reveler">${t.agentDevenirTexte}</p>
  </div>
  <a class="lien-maj reveler" href="${lien(lg, 'contact')}">${t.contacter}</a>
</section>`,
  }]);

  /* ESPACE PRO */
  pages.push([lg, 'pro', {
    titre: `${t.proPageTitre} — ${NOM}`,
    description: t.proPageIntro,
    clair: true,
    // Le catalogue pro se charge apres connexion (assets/pro.js, fonction in-pro).
    apres: `<script>window.IN_PRO = ${JSON.stringify({ langue: lg, nuancierUrl: '/' + chemin(lg, 'telechargements') + '#tissus', ...CHOIX[lg], ...PRO[lg] })};</script>
<script src="../${PREFIXE[lg] ? '../' : ''}assets/pro-mots.js?v=6" defer></script>
<script src="../${PREFIXE[lg] ? '../' : ''}assets/modeles.js?v=3" defer></script>
<script src="../${PREFIXE[lg] ? '../' : ''}assets/pro.js?v=6" defer></script>`,
    corps: () => `
<section class="page-texte" data-pro-accueil>
  <h1>${t.proPageTitre}</h1>
  <p class="page-chapo">${t.proPageIntro}</p>
</section>
<section class="pro-grille" data-pro-accueil>
  <form class="formulaire carte-code" data-pro-code>
    <h2>${t.code}</h2>
    <label>${t.code}<input name="code" inputmode="numeric" maxlength="9" autocomplete="off" required></label>
    <button class="bouton" type="submit">${t.voirPrix}</button>
    <p class="note" hidden data-note></p>
  </form>
  <form class="formulaire" data-pro-demande>
    <h2>${t.demanderCode}</h2>
    <p class="aide">${t.demanderCodeTexte}</p>
    <div class="deux">
      <label>${t.societe}<input name="societe" autocomplete="organization" required></label>
      <label>${t.tva}<input name="numero" placeholder="BE0123456789 · SIREN · KvK" required></label>
    </div>
    <div class="deux">
      <label>${t.nom}<input name="nom" autocomplete="name" required></label>
      <label>${t.telephone}<input name="telephone" type="tel" autocomplete="tel"></label>
    </div>
    <label>${t.email}<input name="email" type="email" autocomplete="email" required></label>
    <label>${t.activite}<select name="activite">${t.activites.map((a) => `<option>${a}</option>`).join('')}</select></label>
    <label>${t.message}<textarea name="message" rows="4"></textarea></label>
    <button class="bouton" type="submit">${t.envoyer}</button>
    <div class="note" hidden data-note></div>
  </form>
</section>
<section class="pro-catalogue" data-pro-catalogue hidden></section>`,
  }]);

  /* MENTIONS LEGALES ET CONFIDENTIALITE (2026-10-30), textes dans _source/legal.mjs */
  for (const cle of ['mentions', 'confidentialite']) {
    const L = LEGAL[lg][cle];
    pages.push([lg, cle, {
      titre: `${L.titre} — ${NOM}`,
      description: `${L.titre} — ${NOM}.`,
      clair: true,
      corps: () => `
<section class="page-texte texte-legal">
  <h1>${L.titre}</h1>
  ${L.sections.map(([titre, texte]) => `<h2>${esc(titre)}</h2><p>${esc(texte)}</p>`).join('\n  ')}
</section>`,
    }]);
  }

  /* CONTACT */
  pages.push([lg, 'contact', {
    titre: `${t.contactTitre} — ${NOM}`,
    description: t.contactTexte,
    clair: true,
    corps: () => `
<section class="page-texte">
  <h1>${t.contactTitre}</h1>
  <p class="page-chapo">${t.contactTexte}</p>
  <a class="lien-maj" href="https://www.facebook.com/profile.php?id=61589969791042" rel="noopener">${t.suivre}</a>
</section>
<section class="pro-grille">
  <div class="contact-direct">
    <p class="contact-titre">${t.direct}</p>
    <a class="contact-raccourci" href="tel:${TEL_LIEN}"><span class="contact-icone" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6.6 3.5h3l1.5 4.2-2 1.3a11 11 0 0 0 5.9 5.9l1.3-2 4.2 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/></svg></span><span><small>${t.telephone}</small>${TEL}</span></a>
    <a class="contact-raccourci" href="mailto:${EMAIL}"><span class="contact-icone" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg></span><span><small>${t.email}</small>${EMAIL}</span></a>
  </div>
  <form class="formulaire" data-contact data-prefixe="${esc(t.infosPiece)}" data-ok="${esc(t.formOk)}" data-erreur="${esc(t.formErreur)}">
    <div class="deux">
      <label>${t.nom}<input name="nom" autocomplete="name" required></label>
      <label>${t.email}<input type="email" name="email" autocomplete="email" required></label>
    </div>
    <label>${t.vousEtes}<select name="profil"><option>${t.particulier}</option><option>${t.professionnel}</option></select></label>
    <label>${t.message}<textarea name="message" rows="6" required data-message></textarea></label>
    <button class="bouton" type="submit">${t.envoyer}</button>
    <p class="note" hidden data-note></p>
  </form>
</section>`,
  }]);
}

/* ---------- ecriture ---------- */
for (const d of ['exterieur', 'interieur', 'collection', 'olwen', 'showroom', 'agents-b2b', 'telechargements', 'news', 'espace-pro', 'contact', 'mentions-legales', 'confidentialite', 'nl', 'en']) {
  fs.rmSync(path.join(ICI, d), { recursive: true, force: true });
}
for (const [lg, cle, p] of pages) {
  const ici = chemin(lg, cle);
  fs.mkdirSync(path.join(ICI, ici), { recursive: true });
  fs.writeFileSync(path.join(ICI, ici, 'index.html'), page(lg, cle, p));
}
// L'espace de gestion d'Olivier (2026-10-28) : page a part, en francais, jamais indexee.
fs.mkdirSync(path.join(ICI, 'gestion'), { recursive: true });
fs.writeFileSync(path.join(ICI, 'gestion', 'index.html'), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Gestion — ${NOM}</title>
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/style.css?v=27"><link rel="stylesheet" href="../assets/gestion.css?v=5">
</head><body class="gestion">
<div id="app"></div>
<script>window.LOCWEB_CONFIG = { supabaseUrl: 'https://ibqawtgnucakzdldnitj.supabase.co', supabaseAnonKey: 'sb_publishable_rpLrUo4Cqnfl8zSohDqO0A_Q5Vkj2Hk' };</script>
<script src="../assets/gestion.js?v=12" defer></script>
</body></html>
`);
fs.writeFileSync(path.join(ICI, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /gestion/\n\nSitemap: ${URL_SITE}sitemap.xml\n`);
fs.writeFileSync(path.join(ICI, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([lg, cle]) => `  <url><loc>${URL_SITE}${chemin(lg, cle)}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(pages.length, 'pages');
