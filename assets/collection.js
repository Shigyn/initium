// Initium³ — la collection publique (LocWeb, 2026-11-05), sur le modele de
// gommaire.com : toutes les fiches du catalogue, photos detourees, rubriques,
// dimensions et matieres, SANS aucun prix (ils restent dans l'espace pro).
// Les fiches viennent de la base (fonction in-pro, action 'collection') :
// quand Olivier modifie le catalogue dans sa gestion, la page suit seule.
(function () {
  'use strict';
  var zone = document.querySelector('[data-collection]');
  if (!zone) return;
  var T = window.IN_COLLECTION || {};
  var C = window.LOCWEB_CONFIG || {};
  var M = window.IN_MOTS || { texte: function (t) { return String(t || ''); }, rubrique: function (r) { return r; } };
  var lg = T.langue || 'fr', G = window.IN_MODELES;
  var dire = function (t) { return M.texte(t, lg); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var produits = [], cartes = [], ensembles = {}, rubrique = '';

  // Une seule lecture par visite (10 min) : la page ne rappelle pas le serveur a chaque clic.
  function charger() {
    try {
      var c = JSON.parse(sessionStorage.getItem('in-collection-2') || 'null');
      if (c && Date.now() - c.t < 600000) return Promise.resolve(c.j);
    } catch (e) {}
    return fetch(C.supabaseUrl + '/functions/v1/in-pro', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'collection' }) })
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
      .then(function (j) {
        try { sessionStorage.setItem('in-collection-2', JSON.stringify({ t: Date.now(), j: j })); } catch (e) {}
        return j;
      });
  }

  // « Dimensions : W39 D40 H53 » -> ['Dimensions', 'L39 P40 H53'], traduit dans la langue de la page.
  function preparer(p) {
    var lignes = String(p.details || '').split('\n').map(function (brut) {
      var l = M.texte(brut, lg), i = l.indexOf(':');
      return { dim: /^\s*Dimensions/.test(brut), cle: i > 0 ? l.slice(0, i).trim() : '', val: (i > 0 ? l.slice(i + 1) : l).trim() };
    }).filter(function (l) { return l.val; });
    var dim = lignes.filter(function (l) { return l.dim; })[0];
    return { id: p.id, nom: M.texte(p.nom, lg), rubrique: M.rubrique(p.rubrique, lg) || '', reference: p.reference || '',
      photos: p.photos || [], lignes: lignes,
      modele: p.modele || '', taille: p.taille || '', plateau: p.plateau || '', pieds: p.pieds || '', finition: p.finition || '', sous: dim ? dim.val : '',
      // Brussels Balthazar 2026, 3e place « Love at first sight » : le canape Olwen (Olivier, 10/11).
      prime: /olwen/i.test(p.nom) && /sofa|canap/i.test(p.nom) };
  }

  /* ---------- la grille ---------- */
  function dessiner() {
    var rubs = [];
    produits.forEach(function (p) { if (p.rubrique && rubs.indexOf(p.rubrique) === -1) rubs.push(p.rubrique); });
    zone.innerHTML = (rubs.length > 1 ? '<nav class="col-rubriques" aria-label="' + esc(T.categorie) + '">' +
        [''].concat(rubs).map(function (r) { return '<button type="button" data-rub="' + esc(r) + '" aria-pressed="' + (r === rubrique) + '">' + esc(r || T.tout) + '</button>'; }).join('') +
      '</nav>' : '') + '<div class="col-grille" data-grille></div>';
    grille();
  }
  function grille() {
    // « Tout » : un modele n'apparait qu'une fois. Dans une rubrique : s'il y a une piece.
    var l = cartes.filter(function (c) { return rubrique ? c.rubrique === rubrique : c.principale; });
    // « Tout » : range par rubrique (un nouveau luminaire va avec les luminaires, pas a la fin).
    var rubs = [];
    produits.forEach(function (p) { if (rubs.indexOf(p.rubrique) === -1) rubs.push(p.rubrique); });
    l = l.map(function (p, i) { return [p, i]; }).sort(function (a, b) { return rubs.indexOf(a[0].rubrique) - rubs.indexOf(b[0].rubrique) || a[1] - b[1]; }).map(function (x) { return x[0]; });
    zone.querySelector('[data-grille]').innerHTML = l.map(function (c) {
      var p = c.depart, m = c.modele, nom = m ? dire(m.nom) : p.nom, photo = (m && c.principale && ensembles[m.nom]) || (m ? m.photosDe(p) : p).photos[0];
      return '<a class="col-carte" href="#p-' + esc(p.id) + '" data-fiche="' + esc(p.id) + '">' +
        '<span class="col-photo">' + (photo ? '<img src="' + esc(photo) + '" alt="' + esc(nom) + '" loading="lazy" decoding="async">' : '') + '</span>' +
        (p.prime && T.badge ? '<span class="col-badge">' + esc(T.badge) + '</span>' : '') +
        '<span class="col-nom">' + esc(nom) + '</span>' +
        '<span class="col-sous">' + esc((m && resume(m)) || p.sous || p.rubrique) + '</span>' +
        '<span class="col-plus" aria-hidden="true"></span>' +
      '</a>';
    }).join('');
  }

  // Sous le nom d'un modele : « 4 tailles · 2 choix de pieds · 3 finitions ».
  function resume(m) {
    return m.axes.map(function (a) {
      var n = m.fiches.map(function (p) { return p[a]; }).filter(function (v, i, t) { return v && t.indexOf(v) === i; }).length;
      return n > 1 ? n + ' ' + T.pluriels[a] : '';
    }).filter(Boolean).join(' · ');
  }

  /* ---------- la fiche d'une piece ---------- */
  var fiche = document.createElement('dialog');
  fiche.className = 'col-fiche';
  document.body.appendChild(fiche);
  var courant = null; // le modele ouvert et les choix faits
  function ouvrir(id, ensemble) {
    var p = produits.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    var c = cartes.filter(function (x) { return x.modele && x.modele.fiches.indexOf(p) !== -1; })[0];
    courant = c ? { m: c.modele, choix: c.modele.choixDe(p) } : null;
    montrer(p, true, ensemble);
  }
  // ensemble : la photo d'ensemble d'abord (a l'ouverture) ; ensuite, celle de la version choisie.
  function montrer(p, exacte, ensemble) {
    var id = p.id, m = courant && courant.m, titre = m ? dire(m.nom) : p.nom;
    var photoEns = m && ensembles[m.nom], vues = m ? m.photosDe(p) : { photos: p.photos }, photos = (photoEns ? [photoEns] : []).concat(vues.photos);
    var premiere = photoEns && !ensemble && vues.photos.length ? 1 : 0;
    var demande = (m ? titre + ' – ' + G.texte(m, courant.choix, T, dire) : p.nom) + (p.reference ? ' (' + T.ref + ' ' + p.reference + ')' : '');
    fiche.setAttribute('aria-label', titre);
    fiche.innerHTML =
      '<button type="button" class="col-fermer" data-fermer aria-label="' + esc(T.fermer) + '"></button>' +
      '<div class="col-fiche-corps">' +
        '<div class="col-galerie">' +
          '<div class="col-galerie-grande">' + (photos[0] ? '<img src="' + esc(photos[premiere]) + '" alt="' + esc(titre) + '" data-grande>' : '') + '</div>' +
          (photos.length > 1 ? '<div class="col-vignettes">' + photos.map(function (u, i) {
            return '<button type="button" data-vignette="' + esc(u) + '" aria-pressed="' + (i === premiere) + '"><img src="' + esc(u) + '" alt=""></button>';
          }).join('') + '</div>' : '') +
        '</div>' +
        '<div class="col-infos">' +
          '<p class="col-fil">' + esc(T.titre) + (p.rubrique ? ' · ' + esc(p.rubrique) : '') + '</p>' +
          '<h2>' + esc(titre) + '</h2>' +
          (p.prime && T.badge ? '<p class="col-badge col-badge-fiche">' + esc(T.badge) + ' · Love at first sight</p>' : '') +
          (m ? G.boutons(m, courant.choix, T, dire, esc) : G.tissuSeul(p, T, esc)) +
          (!exacte ? '<p class="choix-note">' + esc(T.aConfirmer) + '</p>' : vues.autre ? '<p class="choix-note">' + esc(T.photoAutre) + '</p>' : '') +
          '<dl class="col-carac">' +
            (p.rubrique ? '<div><dt>' + esc(T.categorie) + '</dt><dd>' + esc(p.rubrique) + '</dd></div>' : '') +
            (p.reference ? '<div><dt>' + esc(T.ref) + '</dt><dd>' + esc(p.reference) + '</dd></div>' : '') +
            // Combinaison sans fiche a elle : on ne recopie pas les couleurs de la version voisine.
            p.lignes.filter(function (l) { return exacte || l.dim; }).map(function (l) { return '<div><dt>' + esc(l.cle) + '</dt><dd>' + esc(l.val) + '</dd></div>'; }).join('') +
          '</dl>' +
          '<a class="lien-maj" href="' + esc(zone.getAttribute('data-contact')) + '?piece=' + encodeURIComponent(demande) + '">' + esc(T.infos) + '</a>' +
          '<p class="col-pro-note">' + esc(T.prixPro) + ' <a href="' + esc(zone.getAttribute('data-pro')) + '">' + esc(T.espacePro) + '</a></p>' +
        '</div>' +
      '</div>';
    if (!fiche.open) fiche.showModal();
    document.body.style.overflow = 'hidden';
    try { history.replaceState(null, '', '#p-' + id); } catch (e) {}
  }
  function fermer() { if (fiche.open) fiche.close(); }
  fiche.addEventListener('close', function () {
    document.body.style.overflow = '';
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  });
  fiche.addEventListener('click', function (e) {
    if (e.target === fiche || e.target.closest('[data-fermer]')) { fermer(); return; }
    var b = e.target.closest('[data-axe]');
    if (b && courant) {
      var axe = b.getAttribute('data-axe'), valeur = b.getAttribute('data-valeur'), haut = fiche.scrollTop;
      courant.choix = courant.m.choisir(courant.choix, axe, valeur);
      var r = courant.m.fiche(courant.choix);
      montrer(r.p, r.exacte);
      fiche.scrollTop = haut;
      G.refocus(fiche, axe, valeur);
      return;
    }
    var v = e.target.closest('[data-vignette]');
    if (v) {
      fiche.querySelector('[data-grande]').src = v.getAttribute('data-vignette');
      fiche.querySelectorAll('[data-vignette]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === v)); });
    }
  });

  zone.addEventListener('click', function (e) {
    var rb = e.target.closest('[data-rub]');
    if (rb) {
      rubrique = rb.getAttribute('data-rub');
      zone.querySelectorAll('[data-rub]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === rb)); });
      grille();
      return;
    }
    var a = e.target.closest('[data-fiche]');
    if (a) { e.preventDefault(); ouvrir(a.getAttribute('data-fiche'), true); }
  });

  charger().then(function (j) {
    produits = (j.produits || []).map(preparer);
    (j.modeles || []).forEach(function (m) { if (m.photo) ensembles[m.nom] = m.photo; });
    cartes = G.cartes(produits);
    if (!produits.length) { zone.innerHTML = '<p class="pro-attente">' + esc(T.erreur) + '</p>'; return; }
    dessiner();
    var m = location.hash.match(/^#p-(.+)$/);
    if (m) ouvrir(decodeURIComponent(m[1]));
    // Lien « Decouvrir Olwen » (accueil, News) : la fiche du canape prime, quel que soit son identifiant.
    else if (location.hash === '#olwen') { var o = produits.filter(function (p) { return p.prime; })[0]; if (o) ouvrir(o.id); }
  }).catch(function () {
    zone.innerHTML = '<p class="pro-attente">' + esc(T.erreur) + '</p>';
  });
})();
