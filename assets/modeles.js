// Initium³ — les modeles et leurs choix (demande d'Olivier, 2026-12-14).
// Une fiche de la base = un prix. Les fiches qui portent le meme « modele »
// ne font qu'une carte ; dedans, on choisit la taille, puis le plateau, les
// pieds, la finition. Partage par la collection publique et l'espace pro.
(function (racine) {
  'use strict';
  var AXES = ['taille', 'plateau', 'pieds', 'finition'];
  var COULEURS = { plateau: 1, pieds: 1 };
  var uniques = function (l, axe) { var r = []; l.forEach(function (p) { if (p[axe] && r.indexOf(p[axe]) === -1) r.push(p[axe]); }); return r; };
  var majuscule = function (t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; };
  // « Voir plaquette tissus » (Olivier, 20/12) : pas un bouton, un lien vers le nuancier.
  var PLAQUETTE = /plaquette|nuancier|stalen|swatch/i;

  // Plateau et pieds se combinent librement quand toutes les fiches de cette
  // taille ont la meme reference et le meme prix (la couleur n'y change rien).
  function libre(l) {
    return l.length > 1 && !!l[0].reference && l.every(function (p) { return p.reference === l[0].reference && p.prix_pro_cents === l[0].prix_pro_cents; });
  }

  function creer(nom, fiches) {
    var m = { nom: nom, fiches: fiches, axes: AXES.filter(function (a) { return fiches.some(function (p) { return p[a]; }); }) };

    // Les valeurs proposees pour un axe, compte tenu des choix faits AVANT lui.
    // strict : seulement les combinaisons qui ont leur propre fiche.
    m.options = function (axe, choix, strict) {
      var l = fiches;
      for (var i = 0; i < AXES.length && AXES[i] !== axe; i++) {
        var a = AXES[i];
        if (!strict && COULEURS[axe] && COULEURS[a] && libre(l)) continue;
        var f = l.filter(function (p) { return (p[a] || '') === (choix[a] || ''); });
        if (f.length) l = f;
      }
      return uniques(l, axe);
    };
    m.choixDe = function (p) { var c = {}; AXES.forEach(function (a) { c[a] = p[a] || ''; }); return c; };

    // Apres un clic : les choix precedents restent, les suivants se calent sur
    // une version qui existe. Les pieds, choisis en dernier, restent libres.
    m.choisir = function (choix, axe, valeur) {
      var c = Object.assign({}, choix); c[axe] = valeur;
      AXES.slice(AXES.indexOf(axe) + 1).forEach(function (a) {
        var o = m.options(a, c, true);
        if (o.indexOf(c[a]) === -1) c[a] = o[0] || '';
      });
      return c;
    };

    // La fiche qui correspond. Une combinaison de couleurs sans fiche a elle
    // renvoie la plus proche (meme taille, meme prix), marquee « exacte: false ».
    m.fiche = function (choix) {
      var note = function (p) { return AXES.reduce(function (n, a, i) { return n + ((p[a] || '') === (choix[a] || '') ? Math.pow(2, AXES.length - i) : 0); }, 0); };
      var p = fiches.reduce(function (x, y) { return note(y) > note(x) ? y : x; });
      return { p: p, exacte: AXES.every(function (a) { return (p[a] || '') === (choix[a] || ''); }) };
    };

    // Une version sans photo a elle (27/12) : celles de la version la plus proche,
    // signalees « autre: true » pour que la page le dise au visiteur.
    m.photosDe = function (p) {
      if (p.photos.length) return { photos: p.photos, autre: false };
      var note = function (x) { return AXES.reduce(function (n, a, i) { return n + ((x[a] || '') === (p[a] || '') ? Math.pow(2, AXES.length - i) : 0); }, 0); };
      var l = fiches.filter(function (x) { return x.photos.length; });
      return l.length ? { photos: l.reduce(function (x, y) { return note(y) > note(x) ? y : x; }).photos, autre: true } : { photos: [], autre: false };
    };
    return m;
  }

  // Des references de tissu (« Gris WH230216-1A ») : l'axe s'appelle « Tissu », pas « Finition ».
  function titreAxe(m, a, T, dire) {
    var t = a === 'finition' && m.fiches.every(function (p) { return /WH\d/.test(p[a] || ''); });
    return t ? dire('Tissu :').replace(/\s*:$/, '') : T[a];
  }

  function nuancier(T, esc) {
    return '<div class="choix-axe"><p>' + esc(T.finition) + '</p><a class="choix-nuancier" href="' + esc(T.nuancierUrl || '#') + '" target="_blank" rel="noopener">' + esc(T.tissu || 'Tissu au choix') + ' : ' + esc(T.nuancier || 'voir le nuancier') + '</a></div>';
  }

  racine.IN_MODELES = {
    // Un article seul en « Tissu au choix » (Olwen, Nerga...) : le meme lien, sans boutons.
    tissuSeul: function (p, T, esc) { return PLAQUETTE.test(p.finition || '') ? '<div class="choix">' + nuancier(T, esc) + '</div>' : ''; },
    // Une carte par modele et par rubrique (le pouf Seville se trouve aussi dans
    // les poufs) ; la fiche ouverte donne toujours toutes les tailles du modele.
    // « principale » : la seule a montrer quand on regarde tout le catalogue.
    cartes: function (produits) {
      var lots = {}, modeles = {}, vues = {}, cartes = [];
      produits.forEach(function (p) { if (p.modele) (lots['m:' + p.modele] = lots['m:' + p.modele] || []).push(p); });
      produits.forEach(function (p) {
        var lot = p.modele ? lots['m:' + p.modele] : [p], seul = lot.length < 2;
        var cle = seul ? p.id : p.modele + '|' + (p.rubrique || '');
        if (vues['c:' + cle]) return;
        vues['c:' + cle] = 1;
        var m = seul ? null : (modeles['m:' + p.modele] = modeles['m:' + p.modele] || creer(p.modele, lot));
        cartes.push({ cle: cle, rubrique: p.rubrique || '', modele: m, depart: p, principale: !m || (lot[0].rubrique || '') === (p.rubrique || '') });
      });
      return cartes;
    },
    // Les boutons de choix. dire : traduit une valeur, esc : protege le HTML.
    boutons: function (m, choix, T, dire, esc) {
      return '<div class="choix">' + m.axes.map(function (a) {
        var o = m.options(a, choix);
        if (!o.length) return '';
        if (a === 'finition' && o.every(function (v) { return PLAQUETTE.test(v); })) return nuancier(T, esc);
        return '<div class="choix-axe" role="group" aria-label="' + esc(titreAxe(m, a, T, dire)) + '"><p>' + esc(titreAxe(m, a, T, dire)) + '</p><div>' + o.map(function (v) {
          return '<button type="button" data-axe="' + a + '" data-valeur="' + esc(v) + '" aria-pressed="' + (v === choix[a]) + '">' + esc(majuscule(dire(v))) + '</button>';
        }).join('') + '</div></div>';
      }).join('') + '</div>';
    },
    // « Taille : Angle, Pieds : Teck »
    texte: function (m, choix, T, dire) {
      return m.axes.filter(function (a) { return choix[a]; }).map(function (a) { return titreAxe(m, a, T, dire) + ' : ' + (PLAQUETTE.test(choix[a]) ? (T.tissu || 'Tissu au choix') : majuscule(dire(choix[a]))); }).join(', ');
    },
    // Apres un redessin, le clavier retrouve le bouton qu'il vient d'utiliser.
    refocus: function (zone, axe, valeur) {
      [].some.call(zone.querySelectorAll('[data-axe="' + axe + '"]'), function (b) {
        if (b.getAttribute('data-valeur') !== valeur) return false;
        b.focus({ preventScroll: true }); return true;
      });
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
