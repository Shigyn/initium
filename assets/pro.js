// Initium³ — l'espace professionnel (LocWeb, 2026-10-28).
// Sans code : les deux formulaires (se connecter, demander un acces).
// Avec un code valide : le catalogue complet avec les prix pro, et une
// demande de commande envoyee a Initium³ (fonction in-pro).
(function () {
  'use strict';
  var T = window.IN_PRO || {};
  var CFG = window.LOCWEB_CONFIG || {};
  var FN = CFG.supabaseUrl + '/functions/v1/in-pro';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var prix = function (c) { return (c / 100).toLocaleString(T.langue === 'en' ? 'en-GB' : T.langue === 'nl' ? 'nl-BE' : 'fr-BE', { style: 'currency', currency: 'EUR' }); };
  var lire = function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  var ecrire = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var session = lire('in-pro'), panier = lire('in-pro-panier') || [], produits = [], filtre = '';
  // Les modeles a choix (assets/modeles.js) : une carte par modele, le prix suit le choix.
  var G = window.IN_MODELES, cartes = [], ensembles = {}, etats = {};
  var dire = function (t) { return window.IN_MOTS.texte(t, T.langue); };

  // Les refus du serveur sont des codes courts, traduits ici.
  var MESSAGES = { code: T.codeFaux, trop: T.trop, champs: T.champs };
  function appel(action, extra) {
    return fetch(FN, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ action: action, jeton: session && session.jeton, langue: T.langue }, extra || {})) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 401 && action !== 'connexion') { sortir(); }
        if (!r.ok) throw new Error(MESSAGES[j.refus] || j.refus || T.erreur);
        return j;
      }); });
  }

  function accueil(visible) {
    document.querySelectorAll('[data-pro-accueil]').forEach(function (e) { e.hidden = !visible; });
    $('[data-pro-catalogue]').hidden = visible;
  }
  function sortir() {
    session = null; try { localStorage.removeItem('in-pro'); } catch (e) {}
    accueil(true);
  }
  function entrer(j) {
    session = { jeton: j.jeton, societe: j.societe }; ecrire('in-pro', session);
    charger();
  }

  /* ---------- sans code : se connecter, demander un acces ---------- */
  var fCode = $('[data-pro-code]'), fDemande = $('[data-pro-demande]');
  fCode.addEventListener('submit', function (e) {
    e.preventDefault();
    var note = $('[data-note]', fCode), b = $('button', fCode);
    b.disabled = true; note.hidden = true;
    appel('connexion', { code: fCode.code.value }).then(entrer)
      .catch(function (x) { note.textContent = x.message; note.hidden = false; })
      .then(function () { b.disabled = false; });
  });
  fDemande.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!fDemande.reportValidity()) return;
    var note = $('[data-note]', fDemande), b = $('button', fDemande), d = {};
    ['societe', 'numero', 'nom', 'telephone', 'email', 'activite', 'message'].forEach(function (k) { d[k] = fDemande[k] ? fDemande[k].value : ''; });
    b.disabled = true; note.hidden = true;
    appel('demande', d).then(function () {
      note.textContent = T.attente; fDemande.reset();
      note.hidden = false;
    }).catch(function (x) { note.textContent = x.message; note.hidden = false; })
      .then(function () { b.disabled = false; });
  });

  /* ---------- avec un code : le catalogue ---------- */
  var zone = $('[data-pro-catalogue]');
  function charger() {
    accueil(false);
    zone.innerHTML = '<p class="pro-attente">…</p>';
    appel('catalogue').then(function (j) {
      var M = window.IN_MOTS;
      produits = (j.produits || []).map(function (p) {
        return Object.assign({}, p, { brut: p.nom + ' ' + p.details, nom: M.texte(p.nom, T.langue), details: M.texte(p.details, T.langue), rubrique: M.rubrique(p.rubrique, T.langue) });
      });
      cartes = G.cartes(produits); etats = {}; ensembles = {};
      (j.modeles || []).forEach(function (m) { if (m.photo) ensembles[m.nom] = m.photo; });
      session.societe = j.societe; ecrire('in-pro', session);
      panier = panier.filter(function (l) { return produits.some(function (p) { return p.id === l.id; }); });
      dessiner();
    }).catch(function (x) { if (session) zone.innerHTML = '<p class="pro-attente">' + esc(x.message) + '</p>'; });
  }

  function dessiner() {
    zone.innerHTML =
      '<div class="pro-tete"><p>' + esc(T.bonjour) + ' <b>' + esc(session.societe) + '</b> · <button type="button" class="pro-lien" data-sortir>' + esc(T.sortir) + '</button></p>' +
        '<input type="search" class="pro-recherche" placeholder="' + esc(T.chercher) + '" data-chercher value="' + esc(filtre) + '"></div>' +
      '<nav class="pro-rubriques" data-rubs></nav>' +
      '<div data-grille></div>' +
      '<button type="button" class="pro-barre" data-ouvrir hidden></button>';
    grille();
    majBarre();
  }

  /* Les rubriques d'Olivier (Canapes, Tables...) : une pastille par rubrique
     pour filtrer, et le catalogue range par rubrique (31/10). */
  var rubrique = '';
  function grille() {
    var rubs = [];
    produits.forEach(function (p) { var r = p.rubrique || ''; if (rubs.indexOf(r) === -1) rubs.push(r); });
    rubs.sort(function (a, b) { return !a ? 1 : !b ? -1 : a.localeCompare(b, T.langue); });
    $('[data-rubs]').innerHTML = rubs.length > 1 ? '<button type="button" data-rub=""' + (rubrique ? '' : ' class="on"') + '>' + esc(T.tout) + '</button>' +
      rubs.filter(Boolean).map(function (r) { return '<button type="button" data-rub="' + esc(r) + '"' + (rubrique === r ? ' class="on"' : '') + '>' + esc(r) + '</button>'; }).join('') : '';
    var q = filtre.toLowerCase();
    var trouve = function (p) { return (p.nom + ' ' + p.details + ' ' + p.reference + ' ' + p.brut + ' ' + (p.modele || '') + ' ' + dire(p.modele)).toLowerCase().indexOf(q) !== -1; };
    var l = cartes.filter(function (c) {
      if (rubrique ? c.rubrique !== rubrique : !c.principale) return false;
      // Une recherche precise (reference, tissu) montre le modele sur la version trouvee.
      c.vise = null;
      if (!q) return true;
      if (trouve(c.modele ? c.modele.fiche(choixDe(c)).p : c.depart)) return true;
      c.vise = c.modele && c.modele.fiches.filter(trouve)[0];
      if (c.vise) delete etats[c.cle];
      return !!c.vise;
    });
    if (!l.length) { $('[data-grille]').innerHTML = '<p class="pro-attente">' + esc(T.aucun) + '</p>'; return; }
    $('[data-grille]').innerHTML = rubs.map(function (r) {
      var lot = l.filter(function (c) { return c.rubrique === r; });
      if (!lot.length) return '';
      return (r && !rubrique ? '<h2 class="pro-rub-titre">' + esc(r) + '</h2>' : '') + '<div class="pro-grille-produits">' + lot.map(fiche).join('') + '</div>';
    }).join('');
  }
  function choixDe(c) { return etats[c.cle] || c.modele.choixDe(c.vise || c.depart); }
  function fiche(c) { return '<article class="pro-fiche" data-cle="' + esc(c.cle) + '">' + contenu(c) + '</article>'; }
  function contenu(c) {
      var m = c.modele, choix = m && choixDe(c), r = m ? m.fiche(choix) : { p: c.depart, exacte: true }, p = r.p;
      var titre = m ? dire(m.nom) : p.nom, ens = m && ensembles[m.nom];
      // La photo d'ensemble tant que rien n'est choisi, puis celle de la version.
      var vues = m ? m.photosDe(p) : { photos: p.photos };
      var photos = !ens ? vues.photos : etats[c.cle] || c.vise || !c.principale ? vues.photos.concat(ens) : [ens].concat(vues.photos);
      var sur = r.exacte ? '' : G.texte(m, choix, T, dire);
      var dans = panier.some(function (x) { return x.id === p.id && (x.choix || '') === sur; });
      return '<div class="pro-photo">' + (photos[0] ? '<img src="' + esc(photos[0]) + '" alt="' + esc(titre) + '" loading="lazy" data-principale>' : '') + '</div>' +
        (photos.length > 1 ? '<div class="pro-vignettes">' + photos.map(function (u, i) { return '<button type="button" data-vignette="' + esc(u) + '"' + (i ? '' : ' class="on"') + '><img src="' + esc(u) + '" alt="" loading="lazy"></button>'; }).join('') + '</div>' : '') +
        '<h3>' + esc(titre) + '</h3>' +
        (m ? G.boutons(m, choix, T, dire, esc) : G.tissuSeul(p, T, esc)) +
        (!r.exacte ? '<p class="choix-note">' + esc(T.aConfirmer) + '</p>' : vues.autre ? '<p class="choix-note">' + esc(T.photoAutre) + '</p>' : '') +
        (p.details && r.exacte ? '<p class="pro-details">' + esc(p.details) + '</p>' : '') +
        (p.reference ? '<p class="pro-ref">' + esc(T.ref) + ' ' + esc(p.reference) + '</p>' : '') +
        '<div class="pro-prix">' + (p.prix_pro_cents != null
          // Seulement le prix d'achat pro HT : plus de prix public (Olivier, 31/10).
          ? '<span><small>' + esc(T.pro) + '</small><b>' + prix(p.prix_pro_cents) + '</b></span>'
          : '<span><b>' + esc(T.surDemande) + '</b></span>') + '</div>' +
        '<div class="pro-ajout"><label><span class="sr">' + esc(T.qte) + '</span><input type="number" min="1" max="999" value="1" data-qte></label>' +
          '<button type="button" class="bouton" data-ajouter="' + p.id + '" data-choix="' + esc(sur) + '">' + esc(dans ? T.ajoute + ' ✓' : T.ajouter) + '</button></div>';
  }

  function majBarre() {
    var b = $('[data-ouvrir]'); if (!b) return;
    var n = panier.reduce(function (t, l) { return t + l.qte; }, 0);
    b.hidden = !n;
    b.textContent = T.demande + ' · ' + n + ' ' + T.articles;
  }

  function ouvrirDemande() {
    var total = 0;
    var lignes = panier.map(function (l, i) {
      var p = produits.filter(function (x) { return x.id === l.id; })[0]; if (!p) return '';
      var c = cartes.filter(function (x) { return x.modele && x.modele.fiches.indexOf(p) !== -1; })[0];
      var version = l.choix || (c ? G.texte(c.modele, c.modele.choixDe(p), T, dire) : '');
      if (p.prix_pro_cents != null) total += p.prix_pro_cents * l.qte;
      return '<li><span>' + l.qte + ' × ' + esc(c ? dire(c.modele.nom) : p.nom) + (p.reference ? ' <small>' + esc(p.reference) + '</small>' : '') + (version ? '<br><small>' + esc(version) + '</small>' : '') + '</span>' +
        '<span>' + (p.prix_pro_cents != null ? prix(p.prix_pro_cents * l.qte) : esc(T.surDemande)) + ' <button type="button" class="pro-lien" data-retirer="' + i + '">' + esc(T.retirer) + '</button></span></li>';
    }).join('');
    var fond = document.createElement('div'); fond.className = 'pro-fond';
    fond.innerHTML = '<div class="pro-panneau" role="dialog" aria-modal="true" aria-label="' + esc(T.demande) + '">' +
      '<div class="pro-panneau-tete"><h2>' + esc(T.demande) + '</h2><button type="button" class="pro-lien" data-fermer>' + esc(T.fermer) + '</button></div>' +
      (panier.length ? '<ul class="pro-lignes">' + lignes + '</ul><p class="pro-total"><span>' + esc(T.total) + '</span><b>' + prix(total) + '</b></p>' +
        '<form class="formulaire" data-envoyer><label>' + esc(T.message) + '<textarea name="message" rows="3"></textarea></label><button class="bouton" type="submit">' + esc(T.envoyer) + '</button><p class="note" hidden data-note></p></form>'
        : '<p>' + esc(T.vide) + '</p>') + '</div>';
    document.body.appendChild(fond);
    var fermer = function () { fond.remove(); };
    fond.addEventListener('click', function (e) {
      if (e.target === fond || e.target.closest('[data-fermer]')) { fermer(); return; }
      var r = e.target.closest('[data-retirer]');
      if (r) { panier.splice(+r.getAttribute('data-retirer'), 1); ecrire('in-pro-panier', panier); fermer(); grille(); majBarre(); if (panier.length) ouvrirDemande(); }
    });
    var f = $('[data-envoyer]', fond);
    if (f) f.addEventListener('submit', function (e) {
      e.preventDefault();
      var b = $('button', f), note = $('[data-note]', f); b.disabled = true;
      appel('commande', { lignes: panier, message: f.message.value }).then(function () {
        panier = []; ecrire('in-pro-panier', panier); grille(); majBarre();
        $('.pro-panneau', fond).innerHTML = '<div class="pro-panneau-tete"><h2>' + esc(T.demande) + '</h2><button type="button" class="pro-lien" data-fermer>' + esc(T.fermer) + '</button></div><p>' + esc(T.envoyee) + '</p>';
      }).catch(function (x) { b.disabled = false; note.textContent = x.message; note.hidden = false; });
    });
  }

  zone.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('[data-sortir]')) { sortir(); return; }
    if (t.closest('[data-ouvrir]')) { ouvrirDemande(); return; }
    var rb = t.closest('[data-rub]');
    if (rb) { rubrique = rb.getAttribute('data-rub'); grille(); return; }
    var ax = t.closest('[data-axe]');
    if (ax) {
      var bloc = ax.closest('[data-cle]'), cle = bloc.getAttribute('data-cle'), c = cartes.filter(function (x) { return x.cle === cle; })[0];
      var axe = ax.getAttribute('data-axe'), valeur = ax.getAttribute('data-valeur'), nb = $('[data-qte]', bloc).value;
      etats[cle] = c.modele.choisir(choixDe(c), axe, valeur);
      bloc.innerHTML = contenu(c);
      $('[data-qte]', bloc).value = nb;
      G.refocus(bloc, axe, valeur);
      return;
    }
    var v = t.closest('[data-vignette]');
    if (v) {
      var fiche = v.closest('.pro-fiche');
      $('[data-principale]', fiche).src = v.getAttribute('data-vignette');
      fiche.querySelectorAll('[data-vignette]').forEach(function (x) { x.classList.toggle('on', x === v); });
      return;
    }
    var a = t.closest('[data-ajouter]');
    if (a) {
      var id = a.getAttribute('data-ajouter'), sur = a.getAttribute('data-choix') || '', qte = Math.max(1, Math.min(999, parseInt($('[data-qte]', a.parentNode).value, 10) || 1));
      var l = panier.filter(function (x) { return x.id === id && (x.choix || '') === sur; })[0];
      if (l) l.qte += qte; else panier.push(sur ? { id: id, qte: qte, choix: sur } : { id: id, qte: qte });
      ecrire('in-pro-panier', panier);
      a.textContent = T.ajoute + ' ✓';
      majBarre();
    }
  });
  zone.addEventListener('input', function (e) {
    if (e.target.matches('[data-chercher]')) { filtre = e.target.value; grille(); }
  });

  if (session && session.jeton) charger(); else accueil(true);
})();
