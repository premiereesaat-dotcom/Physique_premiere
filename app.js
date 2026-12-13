/* Prisme — moteur du parcours de physique-chimie (aucun serveur : tout reste dans le navigateur). */
{
  const vue = document.getElementById('vue');
  const PLAN = window.PLAN;
  window.MODULES = window.MODULES || {};
  const DATA = window.MODULES;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* Petite mise en forme dans les textes : **gras**, ^exposant^ (par exemple 10^-3^), P_A(B) pour les probabilités conditionnelles,
     [r:texte] en couleur (r rouge, b bleu, v vert, j surligné jaune) et {2|3} pour une fraction écrite en étage. */
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\^(.+?)\^/g, '<sup>$1</sup>').replace(/P_([^\s(]+)\(/g, 'P<sub>$1</sub>(')
    .replace(/\[([rbvj]):([^\[\]]+)\]/g, '<span class="c-$1">$2</span>')
    .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '<span class="frac"><span>$1</span><span>$2</span></span>')
    .replace(/\n/g, '<br>');
  const melange = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const pct = x => Math.round(x * 100) + ' %';
  const dessin = (nom, cls) => `<svg viewBox="0 0 64 64" class="${cls || 'ic'}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${(window.DESSINS || {})[nom] || ''}</svg>`;
  /* Une figure peut être le nom d'un dessin, un <svg> complet ou une fonction qui le fabrique. */
  const figure = f => !f ? '' : `<figure class="fig">${typeof f === 'function' ? f() : f.startsWith('<') ? f : dessin(f, 'ic xl')}</figure>`;

  /* Hasard, pour les séries d'automatismes qui changent à chaque fois. */
  window.HASARD = {
    ent: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
    choix: t => t[Math.floor(Math.random() * t.length)],
    nonNul: (a, b) => { let n = 0; while (n === 0) n = a + Math.floor(Math.random() * (b - a + 1)); return n; },
    nb: v => String(Math.round(v * 1e6) / 1e6).replace('.', ',').replace('-', '−')
  };

  /* ---------- Lire la réponse tapée par l'élève ----------
     On accepte 0,75 ou 0.75, 3/4, 1,2×10^3, 12 %, x = 3, 2(x+3), x², −5 (vrai signe moins)…
     Une expression avec x est comparée à la bonne réponse en plusieurs valeurs de x. */
  function evaluer(texte, xv) {
    let s = String(texte).toLowerCase()
      .replace(/[−–—]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/,/g, '.')
      .replace(/²/g, '^2').replace(/³/g, '^3').replace(/(\d)\s+(?=\d)/g, '$1').replace(/\s+/g, '');
    let i = 0;
    const voir = () => s[i];
    const nombre = () => { const m = s.slice(i).match(/^\d*\.?\d+(e-?\d+)?/); if (!m) throw 0; i += m[0].length; return parseFloat(m[0]); };
    const facteur = () => {
      let v;
      const c = voir();
      if (c === '-') { i++; return -puissance(); }
      if (c === '+') { i++; return puissance(); }
      if (c === '(') { i++; v = somme(); if (voir() !== ')') throw 0; i++; }
      else if (c === 'x') { i++; v = xv; }
      else if (c === 'π' || s.startsWith('pi', i)) { i += c === 'π' ? 1 : 2; v = Math.PI; }
      else if (c === '√' || s.startsWith('racine', i)) { i += c === '√' ? 1 : 6; v = Math.sqrt(puissance()); }
      else v = nombre();
      return v;
    };
    const puissance = () => {
      let b = facteur();
      if (voir() === '^') { i++; const e = voir() === '-' ? (i++, -facteur()) : facteur(); b = Math.pow(b, e); }
      return b;
    };
    const produit = () => {
      let v = puissance();
      for (;;) {
        const c = voir();
        if (c === '*') { i++; v *= puissance(); }
        else if (c === '/') { i++; v /= puissance(); }
        else if (c === '(' || c === 'x' || c === '√' || c === 'π' || c === 'p' || c === 'r' || (c && /\d/.test(c) && /[x)]/.test(s[i - 1]))) v *= puissance();
        else return v;
      }
    };
    const somme = () => {
      let v = produit();
      for (;;) {
        if (voir() === '+') { i++; v += produit(); } else if (voir() === '-') { i++; v -= produit(); } else return v;
      }
    };
    const v = somme();
    if (i !== s.length) throw 0;
    return v;
  }
  function nettoyer(t, unite) {
    let s = String(t).trim();
    if (unite) s = s.split(unite).join('');
    s = s.replace(/%$/, '').replace(/^\s*[a-z]\s*=\s*/i, '').replace(/^\s*[a-z]['′’]?\([^)]*\)\s*=\s*/i, '').replace(/€/g, '').trim();
    return s;
  }
  function bonneReponse(saisie, q) {
    const brut = nettoyer(saisie, q.unite);
    if (!brut) return null;
    const attendus = Array.isArray(q.rep) ? q.rep : [q.rep];
    for (const r of attendus) {
      try {
        if (typeof r === 'string' && /x/.test(r)) {
          const ok = [-2.3, -0.7, 0.4, 1.9, 3.1].every(x => Math.abs(evaluer(brut, x) - evaluer(r, x)) < 1e-6 * (1 + Math.abs(evaluer(r, x))));
          if (ok) return true;
        } else {
          const cible = typeof r === 'number' ? r : evaluer(r, 0), v = evaluer(brut, 0);
          if (Math.abs(v - cible) <= (q.tol != null ? q.tol : 1e-9 * (1 + Math.abs(cible)))) return true;
        }
      } catch (e) { /* saisie illisible : on continue avec la réponse suivante */ }
    }
    try { evaluer(brut, 1); return false; } catch (e) { return null; }
  }
  const montrerRep = q => q.affiche || (Array.isArray(q.rep) ? q.rep[0] : typeof q.rep === 'number' ? HASARD.nb(q.rep) : q.rep);

  /* ---------- Progression enregistrée dans le navigateur ---------- */
  const CLE = 'prisme-physique-v1';
  let etat = { modules: {}, test: null, records: {} };
  try { const s = JSON.parse(localStorage.getItem(CLE)); if (s && s.modules) etat = Object.assign(etat, s); } catch (e) { /* stockage indisponible */ }
  etat.records = etat.records || {};
  let stockageOk = true;
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { stockageOk = false; } };
  const suivi = id => (etat.modules[id] = etat.modules[id] || { acts: {}, final: null });
  const valide = id => { const m = etat.modules[id]; return !!(m && m.final != null && m.final >= 0.7); };
  const avancement = id => {
    const d = DATA[id], m = etat.modules[id];
    if (!d || !m) return 0;
    return d.activites.length ? d.activites.filter(a => m.acts[a.id] && m.acts[a.id].fait).length / d.activites.length : 0;
  };
  const indexDe = id => PLAN.findIndex(p => p.id === id);

  /* ---------- Chargement des modules : un fichier par module ---------- */
  let attente = PLAN.length;
  PLAN.forEach(p => {
    const s = document.createElement('script');
    s.src = 'module-' + p.id + '.js';
    s.onload = s.onerror = () => { attente--; if (attente === 0) route(); };
    document.body.appendChild(s);
  });

  /* ---------- Installer l'appli ---------- */
  let invite = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); invite = e; document.querySelectorAll('[data-installer]').forEach(b => b.hidden = false); });
  addEventListener('appinstalled', () => { invite = null; document.querySelectorAll('[data-installer]').forEach(b => b.hidden = true); });
  const blocInstaller = () => `
    <section class="installer" id="installer">
      ${dessin('telephone', 'ic grand')}
      <div>
        <h2>Installer l'appli sur ton téléphone</h2>
        <p>Prisme s'installe comme une application : une icône sur ton écran d'accueil, en plein écran, et ça marche sans réseau une fois ouvert une première fois.</p>
        <p><button class="btn principal" data-installer ${invite ? '' : 'hidden'}>Installer l'appli</button></p>
        <div class="deux">
          <div><h3>iPhone, iPad</h3><ol><li>Ouvre le site dans <b>Safari</b>.</li><li>Touche le bouton <b>Partager</b> (le carré avec une flèche vers le haut).</li><li>Choisis <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>.</li></ol></div>
          <div><h3>Android</h3><ol><li>Ouvre le site dans <b>Chrome</b>.</li><li>Touche le menu <b>⋮</b> en haut à droite.</li><li>Choisis <b>Installer l'application</b> (ou <b>Ajouter à l'écran d'accueil</b>).</li></ol></div>
        </div>
        <p class="patience"><b>Patience :</b> l'installation peut prendre de 2 à 10 minutes, le temps que le téléphone prépare l'appli et télécharge tous les modules. Ne relance pas l'installation et reste connecté, en wifi de préférence. L'icône apparaît ensuite toute seule sur l'écran d'accueil.</p>
      </div>
    </section>`;

  /* ---------- Respirer : une minute pour faire redescendre la pression ---------- */
  let minuteur = null;
  function respirer() {
    const d = document.getElementById('respire');
    d.hidden = false;
    const t = d.querySelector('[data-r-texte]'), rond = d.querySelector('.rond');
    let cycle = 0;
    const etape = () => {
      if (cycle >= 6) { t.textContent = 'Bravo. Tu peux reprendre, tranquillement.'; rond.className = 'rond'; return; }
      t.textContent = 'Inspire par le nez…'; rond.className = 'rond gonfle';
      minuteur = setTimeout(() => {
        t.textContent = 'Souffle lentement par la bouche…'; rond.className = 'rond';
        minuteur = setTimeout(() => { cycle++; etape(); }, 6000);
      }, 4000);
    };
    clearTimeout(minuteur); etape();
    d.querySelector('[data-r-fermer]').focus();
  }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-respirer]')) respirer();
    if (e.target.closest('[data-r-fermer]')) { clearTimeout(minuteur); document.getElementById('respire').hidden = true; }
    if (e.target.closest('[data-installer]') && invite) { invite.prompt(); invite.userChoice.finally(() => { invite = null; }); }
  });

  /* ---------- Accueil ---------- */
  function vueAccueil() {
    const dispo = PLAN.filter(p => DATA[p.id]);
    const nbValides = PLAN.filter(p => valide(p.id)).length;
    const nbAteliers = PLAN.reduce((t, p) => t + (DATA[p.id] ? DATA[p.id].activites.filter(a => a.type === 'atelier').length : 0), 0);
    const familles = [...new Set(PLAN.map(p => p.famille))];
    const carte = p => {
      const ok = !!DATA[p.id], a = avancement(p.id), v = valide(p.id);
      const etiquette = !ok ? 'Bientôt' : v ? 'Validé' : a > 0 ? 'En cours' : '';
      const inner = `${dessin(p.dessin)}<span class="c-txt"><small class="c-niv">${esc(p.niveau)}</small><b>${esc(p.titre)}</b><span>${esc(p.resume)}</span>
        ${ok ? `<span class="barre"><i style="width:${Math.round(a * 100)}%"></i></span>` : ''}</span>
        ${etiquette ? `<span class="pastille ${v ? 'ok' : ''}">${esc(etiquette)}</span>` : ''}`;
      return ok ? `<a class="carte-m" href="#${p.id}">${inner}</a>` : `<div class="carte-m bientot">${inner}</div>`;
    };
    const conseil = etat.test ? `<p class="petit">Ton test conseille de commencer par : ${etat.test.conseil.map(id => { const p = PLAN[indexDe(id)]; return p ? `<a href="#${p.id}">${esc(p.titre)}</a>` : ''; }).filter(Boolean).join(', ') || 'ce que tu veux, tout va bien'}.</p>` : '';
    vue.innerHTML = `
      <section class="hero">
        <div>
          <h1>La physique-chimie de l'atelier</h1>
          <p>La couleur, la lumière, les pigments, les matériaux : la physique-chimie qui sert quand on peint, qu'on photographie ou qu'on conçoit un objet. Des jeux, des quiz avec explications, et des ateliers à suivre les mains dans la peinture. À ton rythme, dans l'ordre que tu veux.</p>
          <div class="chiffres">
            <div><b>${nbValides}/${PLAN.length}</b><span>modules validés</span></div>
            ${nbAteliers ? `<div><b>${nbAteliers}</b><span>atelier${nbAteliers > 1 ? 's' : ''} en mode mains libres</span></div>` : ''}
          </div>
          <div class="rangee">
            <a class="btn principal" href="#test">${dessin('test', 'hp')}${etat.test ? 'Refaire le test' : 'Faire le test de départ'}</a>
            <button class="btn" data-respirer>${dessin('respire', 'hp')}Je stresse : respirer 1 minute</button>
          </div>
          ${conseil}
          <p class="encart">${dessin('mains', 'hp')} <span><b>Les mains sales ?</b> Dans un atelier, tu lances le mode lecture avant de commencer, tu poses le téléphone debout, et les étapes défilent toutes seules. Pour faire une pause, touche l'écran avec le coude.</span></p>
        </div>
        ${window.DESSIN_ACCUEIL}
      </section>
      ${familles.map(f => `<section class="famille"><h2>${esc(f)}</h2><div class="grille">${PLAN.filter(p => p.famille === f).map(carte).join('')}</div></section>`).join('')}
      ${blocInstaller()}
      ${stockageOk ? '' : '<p class="petit">Ton navigateur n\'enregistre pas la progression (navigation privée ?).</p>'}
      ${dispo.length < PLAN.length ? `<p class="petit">${dispo.length} module${dispo.length > 1 ? 's' : ''} en ligne sur ${PLAN.length}. Les autres arrivent bientôt.</p>` : ''}`;
  }

  /* ---------- Test de positionnement ---------- */
  function vueTest() {
    const Q = window.POSITIONNEMENT || [];
    vue.innerHTML = `<nav class="fil"><a href="#">Accueil</a></nav>
      <section class="entete">${dessin('test', 'ic grand')}<div><h1>Test de départ</h1>
      <p>${Q.length} questions, environ 5 minutes, rien à réviser. Ce n'est pas une note : le test te dit par où commencer. Si tu ne sais pas, touche « Je ne sais pas », c'est fait pour ça.</p></div></section>
      <div id="zone" class="zone"></div>`;
    const erreurs = {};
    quiz(Q.map(q => Object.assign({}, q, { choix: q.choix.concat('Je ne sais pas') })), document.getElementById('zone'), (score, rates) => {
      rates.forEach(q => { erreurs[q.module] = (erreurs[q.module] || 0) + 1; });
      const conseil = PLAN.map(p => p.id).filter(id => erreurs[id]);
      etat.test = { score, conseil, date: Date.now() };
      sauver();
      document.getElementById('zone').innerHTML = `<div class="fin">
        <h2>${Math.round(score * Q.length)} bonnes réponses sur ${Q.length}</h2>
        ${conseil.length ? `<p>Pour progresser vite, commence par ces modules, dans cet ordre :</p>
          <div class="grille">${conseil.map(id => { const p = PLAN[indexDe(id)]; return `<a class="carte-m" href="#${p.id}">${dessin(p.dessin)}<span class="c-txt"><b>${esc(p.titre)}</b><span>${esc(p.resume)}</span></span>${DATA[id] ? '' : '<span class="pastille">Bientôt</span>'}</a>`; }).join('')}</div>`
          : '<p>Tout juste ! Va directement au module de ton prochain atelier.</p>'}
        <p class="rangee"><a class="btn principal" href="#">Retour à l'accueil</a></p></div>`;
    }, false);
  }

  /* ---------- Page d'un module ---------- */
  const nomType = a => a.final ? 'Bilan' : ({ guide: 'Pas à pas', lecon: 'Mémo', cartes: 'Cartes', association: 'Association', qcm: 'Quiz', calcul: 'Calcul', serie: 'Série au hasard', tri: 'Tri', fiche: 'Fiche', ordre: 'Dans l\'ordre', explore: 'À manipuler', atelier: 'Atelier mains libres' })[a.type] || '';
  function vueModule(id) {
    const p = PLAN[indexDe(id)], d = DATA[id];
    if (!d) { vue.innerHTML = `<nav class="fil"><a href="#">Accueil</a></nav><h1>${esc(p.titre)}</h1><p>Ce module arrive bientôt.</p>`; return; }
    const m = suivi(id);
    const prochaine = d.activites.findIndex(a => !(m.acts[a.id] && m.acts[a.id].fait));
    vue.innerHTML = `<nav class="fil"><a href="#">Accueil</a> · ${esc(p.famille)}</nav>
      <section class="entete">${dessin(p.dessin, 'ic grand')}<div><p class="niveau">${esc(p.niveau)}</p><h1>${esc(p.titre)}</h1><p>${fmt(d.intro)}</p>
      ${m.final != null ? `<p><b>Bilan : ${pct(m.final)}</b> ${valide(id) ? '· module validé' : '· encore un effort, 70 % pour valider'}</p>` : ''}
      <p class="rangee"><a class="btn principal" href="#${id}-act-${prochaine < 0 ? 0 : prochaine}">${prochaine <= 0 ? (prochaine < 0 ? 'Tout revoir' : 'Commencer') : 'Continuer'}</a></p></div></section>
      <ol class="activites">${d.activites.map((a, k) => {
        const s = m.acts[a.id];
        return `<li><a href="#${id}-act-${k}" class="${s && s.fait ? 'fait' : ''}"><span class="num">${s && s.fait ? '✓' : k + 1}</span><span class="a-txt">${esc(a.titre)}<small>${nomType(a)}</small></span>${s && s.score != null ? `<span class="pastille ${s.score >= 0.7 ? 'ok' : ''}">${pct(s.score)}</span>` : ''}</a></li>`;
      }).join('')}</ol>`;
  }

  /* ---------- Une activité ---------- */
  function vueActivite(id, k) {
    const p = PLAN[indexDe(id)], d = DATA[id];
    if (!d || !d.activites[k]) return vueModule(id);
    const a = d.activites[k], n = d.activites.length;
    vue.innerHTML = `<nav class="fil"><a href="#">Accueil</a> · <a href="#${id}">${esc(p.titre)}</a> · ${k + 1}/${n}</nav>
      <h1>${esc(a.titre)}</h1><p class="consigne">${fmt(a.consigne || '')}</p>
      <div id="zone" class="zone"></div>
      <nav class="suite rangee">${k > 0 ? `<a class="btn discret" href="#${id}-act-${k - 1}">← Précédent</a>` : ''}
        <a class="btn discret" href="${k + 1 < n ? `#${id}-act-${k + 1}` : `#${id}`}">${k + 1 < n ? 'Passer →' : 'Retour au module'}</a></nav>`;
    const zone = document.getElementById('zone');
    const terminer = score => {
      const m = suivi(id);
      const avant = m.acts[a.id];
      m.acts[a.id] = { fait: true, score: score == null ? (avant ? avant.score : null) : Math.max(score, avant && avant.score || 0) };
      if (a.final) m.final = Math.max(m.final || 0, score);
      sauver();
      const suite = k + 1 < n ? `<a class="btn principal" href="#${id}-act-${k + 1}">Activité suivante →</a>` : `<a class="btn principal" href="#${id}">Voir le module</a>`;
      const fin = document.createElement('div');
      fin.className = 'fin';
      fin.innerHTML = a.final
        ? `<h2>${pct(score)}</h2><p>${score >= 0.7 ? 'Module validé. Bravo, c\'est acquis !' : 'Pas encore 70 %. Relis les mémos et retente : les questions sont mélangées à chaque essai, et ça vient vite.'}</p><p class="rangee"><a class="btn principal" href="#">Retour à l'accueil</a><a class="btn" href="#${id}-act-${k}" data-refaire>Refaire</a></p>`
        : `<p class="rangee">${score != null ? `<b class="score">${pct(score)}</b>` : ''}${suite}${a.type === 'serie' ? `<a class="btn" href="#${id}-act-${k}" data-refaire>Une autre série</a>` : ''}</p>`;
      zone.appendChild(fin);
      const r = fin.querySelector('[data-refaire]'); if (r) r.onclick = e => { e.preventDefault(); vueActivite(id, k); };
      fin.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    const act = Object.assign({}, a, { _cle: id + '-' + a.id });
    ({ lecon, cartes, association, qcm, calcul, serie, tri, fiche, ordre, explore, guide, atelier })[a.type](act, zone, terminer);
  }

  /* ---------- Types d'activités ---------- */
  function lecon(a, zone, terminer) {
    zone.innerHTML = `<div class="blocs">${a.blocs.map(b => `<section class="bloc ${b.fig ? 'avec-fig' : ''}"><div>
      ${b.titre ? `<h3>${esc(b.titre)}</h3>` : ''}${b.texte ? `<p>${fmt(b.texte)}</p>` : ''}
      ${b.liste ? `<ul>${b.liste.map(l => `<li>${fmt(l)}</li>`).join('')}</ul>` : ''}
      ${b.etapes ? `<ol class="etapes">${b.etapes.map(l => `<li>${fmt(l)}</li>`).join('')}</ol>` : ''}
      ${b.exemple ? `<div class="exemple"><span>Exemple</span>${fmt(b.exemple)}</div>` : ''}
      ${b.piege ? `<p class="piege"><b>Piège :</b> ${fmt(b.piege)}</p>` : ''}</div>${figure(b.fig)}</section>`).join('')}</div>
      <p class="rangee"><button class="btn principal" data-lu>J'ai lu, je continue</button></p>`;
    zone.querySelector('[data-lu]').onclick = e => { e.target.closest('.rangee').remove(); terminer(null); };
  }

  function cartes(a, zone, terminer) {
    zone.innerHTML = `<div class="cartes">${a.items.map((c, i) => `<button class="carte" aria-pressed="false" data-i="${i}">
        <span class="recto">${c.svg ? dessin(c.svg, 'ic moyen') : ''}<b>${fmt(c.recto)}</b><small>Touche pour retourner</small></span>
        <span class="verso"><b>${fmt(c.recto)}</b><span>${fmt(c.verso)}</span>${c.ex ? `<i>${fmt(c.ex)}</i>` : ''}</span>
      </button>`).join('')}</div>
      <p class="rangee"><span class="petit" data-compte>0/${a.items.length} cartes retournées</span><button class="btn principal" data-fini>J'ai tout vu</button></p>`;
    const vus = new Set();
    zone.querySelectorAll('.carte').forEach(b => b.onclick = () => {
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
      vus.add(b.dataset.i);
      zone.querySelector('[data-compte]').textContent = `${vus.size}/${a.items.length} cartes retournées`;
    });
    zone.querySelector('[data-fini]').onclick = e => { e.target.closest('.rangee').remove(); terminer(null); };
  }

  function association(a, zone, terminer) {
    const gauche = melange(a.paires.map((p, i) => ({ t: p[0], i }))), droite = melange(a.paires.map((p, i) => ({ t: p[1], i })));
    const contenu = t => t.startsWith('<svg') ? t : fmt(t);
    zone.innerHTML = `<div class="assoc ${a.figures ? 'figs' : ''}"><div>${gauche.map(x => `<button class="tuile" data-g="${x.i}">${contenu(x.t)}</button>`).join('')}</div>
      <div>${droite.map(x => `<button class="tuile" data-d="${x.i}">${contenu(x.t)}</button>`).join('')}</div></div>
      <p class="retour petit" aria-live="polite">Touche un élément à gauche, puis celui qui va avec à droite.</p>`;
    let choix = null, erreurs = 0, trouves = 0;
    const info = zone.querySelector('.retour');
    zone.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      if (b.disabled) return;
      zone.querySelectorAll('[data-g]').forEach(x => x.classList.remove('choisi'));
      b.classList.add('choisi'); choix = b;
    });
    zone.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
      if (b.disabled) return;
      if (!choix) { info.textContent = 'Choisis d\'abord un élément dans la colonne de gauche.'; return; }
      if (choix.dataset.g === b.dataset.d) {
        [choix, b].forEach(x => { x.classList.remove('choisi'); x.classList.add('juste'); x.disabled = true; });
        choix = null; trouves++;
        info.textContent = trouves < a.paires.length ? 'Oui ! Continue.' : 'Tout est relié.';
        if (trouves === a.paires.length) terminer(a.paires.length / (a.paires.length + erreurs));
      } else {
        erreurs++;
        info.textContent = 'Ce n\'est pas cette paire. Réessaie.';
        b.classList.add('faux'); setTimeout(() => b.classList.remove('faux'), 600);
      }
    });
  }

  function quiz(questions, zone, surFin, avecPourquoi = true) {
    let i = 0, bons = 0;
    const rates = [];
    const montrer = () => {
      const q = questions[i];
      zone.innerHTML = `<div class="question"><p class="petit">Question ${i + 1} sur ${questions.length}</p>
        <h2>${fmt(q.q)}</h2>${figure(q.fig)}<div class="choix ${q.choix.length > 3 && q.choix.every(c => c.length < 14) ? 'court' : ''}">${q.choix.map((c, k) => `<button class="tuile" data-k="${k}">${fmt(c)}</button>`).join('')}</div>
        <div class="retour" aria-live="polite"></div></div>`;
      zone.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
        const k = Number(b.dataset.k), juste = k === q.ok;
        if (juste) bons++; else rates.push(q);
        zone.querySelectorAll('[data-k]').forEach(x => { x.disabled = true; if (Number(x.dataset.k) === q.ok) x.classList.add('juste'); });
        if (!juste) b.classList.add('faux');
        const r = zone.querySelector('.retour');
        r.innerHTML = `<p class="${juste ? 'bien' : 'oups'}"><b>${juste ? 'Exact !' : 'Pas tout à fait.'}</b> ${avecPourquoi && q.pourquoi ? fmt(q.pourquoi) : ''}</p>
          <button class="btn principal" data-suite>${i + 1 < questions.length ? 'Question suivante' : 'Voir le résultat'}</button>`;
        const s = r.querySelector('[data-suite]');
        s.focus();
        s.onclick = () => { i++; if (i < questions.length) montrer(); else surFin(bons / questions.length, rates); };
      });
    };
    montrer();
  }
  function qcm(a, zone, terminer) {
    quiz(a.final ? melange(a.questions) : a.questions, zone, score => {
      zone.innerHTML = `<p class="bilan-q">${Math.round(score * a.questions.length)} sur ${a.questions.length}</p>`;
      terminer(score);
    });
  }

  const duree = s => `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`;
  /* Calcul : l'élève tape sa réponse. Deux essais, puis la solution s'affiche. Rien n'est bloquant. */
  function saisies(questions, zone, surFin, chrono) {
    let i = 0, points = 0;
    const debut = Date.now();
    let horloge = null;
    const montrer = () => {
      const q = questions[i];
      let essais = 0;
      zone.innerHTML = `<div class="question"><p class="petit">Question ${i + 1} sur ${questions.length}${chrono ? ` · <span data-chrono>${duree(Math.round((Date.now() - debut) / 1000))}</span>` : ''}</p>
        <h2>${fmt(q.q)}</h2>${figure(q.fig)}
        <form class="saisie" autocomplete="off"><label><span class="sr">Ta réponse</span>
          <input inputmode="text" enterkeyhint="done" placeholder="${esc(q.indice || 'Ta réponse')}" aria-label="Ta réponse"></label>${q.unite ? `<span class="unite">${esc(q.unite)}</span>` : ''}
          <button class="btn principal">Valider</button><button type="button" class="btn discret" data-sais-pas>Je ne sais pas</button></form>
        <p class="petit aide-saisie">Tu peux écrire 0,5 ou 0.5, ou un calcul comme 12/4 · 10^-3 pour 10⁻³.</p>
        <div class="retour" aria-live="polite"></div></div>`;
      const champ = zone.querySelector('input'), form = zone.querySelector('form'), r = zone.querySelector('.retour');
      if (matchMedia('(pointer: fine)').matches) champ.focus({ preventScroll: true });
      const fin = (juste, gain) => {
        points += gain;
        form.querySelectorAll('input,button').forEach(x => x.disabled = true);
        r.innerHTML = `<p class="${juste ? 'bien' : 'oups'}"><b>${juste ? (gain === 1 ? 'Exact !' : 'Oui, au deuxième essai.') : `La réponse : ${fmt(montrerRep(q))}${q.unite ? ' ' + esc(q.unite) : ''}.`}</b> ${q.pourquoi ? fmt(q.pourquoi) : ''}</p>
          <button class="btn principal" data-suite>${i + 1 < questions.length ? 'Question suivante' : 'Voir le résultat'}</button>`;
        const s = r.querySelector('[data-suite]'); s.focus();
        s.onclick = () => { i++; if (i < questions.length) montrer(); else { clearInterval(horloge); surFin(points / questions.length, Math.round((Date.now() - debut) / 1000)); } };
      };
      form.onsubmit = e => {
        e.preventDefault();
        const v = bonneReponse(champ.value, q);
        if (v === null) { r.innerHTML = `<p class="oups">Je n'arrive pas à lire ta réponse. Écris seulement un nombre ou une expression, par exemple 3/4 ou 2x+1.</p>`; return; }
        if (v) return fin(true, essais === 0 ? 1 : 0.5);
        essais++;
        if (essais < 2) { r.innerHTML = `<p class="oups"><b>Pas encore.</b> ${q.aide ? fmt(q.aide) : 'Vérifie ton calcul et retente.'}</p>`; champ.select(); }
        else fin(false, 0);
      };
      zone.querySelector('[data-sais-pas]').onclick = () => fin(false, 0);
    };
    if (chrono) horloge = setInterval(() => { const c = zone.querySelector('[data-chrono]'); if (c && zone.isConnected) c.textContent = duree(Math.round((Date.now() - debut) / 1000)); else clearInterval(horloge); }, 1000);
    montrer();
  }
  function calcul(a, zone, terminer) {
    const Q = a.final ? melange(a.questions) : a.questions;
    saisies(Q, zone, score => {
      zone.innerHTML = `<p class="bilan-q">${HASARD.nb(Math.round(score * Q.length * 2) / 2)} points sur ${Q.length}</p>`;
      terminer(score);
    });
  }
  /* Série au hasard : les questions sont fabriquées par le module, différentes à chaque fois. */
  function serie(a, zone, terminer) {
    const Q = [];
    const n = a.n || 10;
    for (let k = 0; k < n; k++) Q.push(a.generateurs[k % a.generateurs.length]());
    saisies(a.melanger === false ? Q : melange(Q), zone, (score, sec) => {
      const rec = etat.records[a._cle];
      const nouveau = score === 1 && (!rec || sec < rec);
      if (nouveau) { etat.records[a._cle] = sec; sauver(); }
      zone.innerHTML = `<p class="bilan-q">${HASARD.nb(Math.round(score * n * 2) / 2)} points sur ${n} en ${duree(sec)}</p>
        ${nouveau ? '<p class="bien"><b>Nouveau record</b> pour un sans-faute !</p>' : rec ? `<p class="petit">Ton record sans faute : ${duree(rec)}.</p>` : ''}`;
      terminer(score);
    }, true);
  }

  /* Calcul guidé pas à pas : un schéma avec flèches et couleurs, et des étapes à remplir une par une.
     Chaque exercice : { q, schema (texte, ou fonction du nombre d'étapes réussies), cache (schéma montré seulement
     sur demande), etapes: [{ q, rep, exact, aide, affiche }], bravo }.
     Les exercices sont donnés (a.exercices) ou fabriqués au hasard (a.fabrique(k, n), de plus en plus difficiles). */
  const PALIERS = { 1: 'Guidé : flèches et couleurs', 2: 'Avec les couleurs', 3: 'Tout seul, aide sur demande' };
  function bonneEtape(val, st) {
    if (st.exact) {
      const v = nettoyer(val, st.unite).replace(/\s+/g, '').replace(/[−–]/g, '-');
      if ((Array.isArray(st.exact) ? st.exact : [st.exact]).includes(v)) return true;
      const juste = bonneReponse(val, { rep: Array.isArray(st.exact) ? st.exact[0] : st.exact });
      return juste === null ? null : juste ? 'presque' : false;
    }
    return bonneReponse(val, st);
  }
  /* Une case à remplir dans une liste d'étapes. aide() : ce qu'on montre en cas d'erreur ; fini(gain, donnee) à la fin. */
  function caseReponse(liste, st, aide, fini) {
    let essais = 0;
    const li = document.createElement('li');
    li.className = 'en-cours';
    li.innerHTML = `<span class="pas-q">${fmt(st.q)}</span>
      <form class="saisie mini" autocomplete="off"><input aria-label="Ta réponse" placeholder="${esc(st.indice || '?')}" enterkeyhint="done"><button class="btn principal">OK</button><button type="button" class="btn discret" data-coup>Un coup de pouce</button></form>
      <p class="pas-retour" aria-live="polite"></p>`;
    liste.appendChild(li);
    const champ = li.querySelector('input'), form = li.querySelector('form'), ret = li.querySelector('.pas-retour');
    if (matchMedia('(pointer: fine)').matches) champ.focus({ preventScroll: true });
    const valider = (gain, montre) => {
      form.outerHTML = `<b class="pas-rep ${montre ? 'donnee' : ''}">${fmt(st.affiche || String(Array.isArray(st.exact) ? st.exact[0] : st.exact || montrerRep(st)))}</b>`;
      ret.innerHTML = montre ? `<span class="petit">${st.aide ? fmt(st.aide) : ''}</span>` : '';
      li.className = montre ? 'donne' : 'reussi';
      fini(gain, montre);
    };
    const aider = () => { ret.innerHTML = `<span class="coup">${fmt(st.aide || 'Regarde le schéma : les couleurs montrent quoi calculer.')}</span>`; aide(); };
    form.onsubmit = ev => {
      ev.preventDefault();
      const v = bonneEtape(champ.value, st);
      if (v === null) { ret.innerHTML = '<span class="coup">Écris seulement un nombre, par exemple 12 ou 3/4.</span>'; return; }
      if (v === true) return valider(essais === 0 ? 1 : 0.5, false);
      if (v === 'presque') { ret.innerHTML = `<span class="coup">C'est la bonne valeur, mais ${fmt(st.presque || 'on attend une autre écriture.')}</span>`; champ.select(); return; }
      essais++;
      if (essais < 2) { aider(); champ.select(); } else valider(0, true);
    };
    li.querySelector('[data-coup]').onclick = () => { essais = Math.max(essais, 1); aider(); champ.focus(); };
  }

  /* Après un calcul décortiqué (paliers 1 et 2) : « Refais-le en entier maintenant », d'abord le même calcul,
     puis avec d'autres valeurs. L'exercice fournit e.entier (le même calcul, d'un seul coup) et e.autre() (un calcul du même genre). */
  function guide(a, zone, terminer) {
    const N = a.exercices ? a.exercices.length : (a.n || 6);
    let k = 0, points = 0, total = 0;
    const montrer = () => {
      const e = a.exercices ? a.exercices[k] : a.fabrique(k, N);
      const dessinSchema = i => typeof e.schema === 'function' ? e.schema(i) : (e.schema || '');
      zone.innerHTML = `<div class="guide"><p class="petit">Calcul ${k + 1} sur ${N}${e.palier ? ` · <span class="palier p${e.palier}">${PALIERS[e.palier]}</span>` : ''}</p>
        <h2>${fmt(e.q)}</h2>
        ${e.schema ? (e.cache ? '<p><button class="btn discret" data-methode>Montre-moi la méthode</button></p><div class="schema" hidden></div>' : '<div class="schema"></div>') : ''}
        <ol class="pas"></ol><div class="reprises"></div><div class="retour" aria-live="polite"></div></div>`;
      const sch = zone.querySelector('.schema'), liste = zone.querySelector('.pas'), reprises = zone.querySelector('.reprises');
      const majSchema = i => { if (sch) sch.innerHTML = dessinSchema(i); };
      majSchema(0);
      const bm = zone.querySelector('[data-methode]');
      const ouvrirSchema = () => { if (sch && sch.hidden) { sch.hidden = false; if (bm) bm.remove(); } };
      if (bm) bm.onclick = ouvrirSchema;
      const suite = (texte, valide) => {
        const r = zone.querySelector('.retour');
        r.innerHTML = `${texte}<button class="btn principal" data-suite>${valide ? 'Je valide : j\'ai appris à faire ✓ ' : ''}${k + 1 < N ? (valide ? '· calcul suivant' : 'Calcul suivant') : (valide ? '· voir le résultat' : 'Voir le résultat')}</button>`;
        const b = r.querySelector('[data-suite]'); b.focus({ preventScroll: true });
        b.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        b.onclick = () => { k++; if (k < N) montrer(); else { zone.innerHTML = `<p class="bilan-q">${pct(total ? points / total : 1)} de réussite</p>`; terminer(total ? points / total : null); } };
      };
      /* Une reprise : un titre, l'énoncé, les cases du palier 3 (souvent une seule). L'aide est du texte : plus de schéma. */
      const reprise = (titre, ex, fini) => {
        const bloc = document.createElement('section');
        bloc.className = 'reprise';
        bloc.innerHTML = `<h3>${fmt(titre)}</h3><p class="reprise-q">${fmt(ex.q)}</p><ol class="pas"></ol>`;
        reprises.appendChild(bloc);
        bloc.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        const ol = bloc.querySelector('.pas');
        let j = 0, rate = false;
        const une = () => {
          if (j >= ex.etapes.length) return fini(rate);
          total++;
          caseReponse(ol, ex.etapes[j], () => {}, (gain, donnee) => { points += gain; rate = rate || donnee; j++; une(); });
        };
        une();
      };
      let i = 0;
      const etape = () => {
        if (i < e.etapes.length) {
          total++;
          caseReponse(liste, e.etapes[i], ouvrirSchema, gain => { points += gain; i++; majSchema(i); etape(); });
          return;
        }
        majSchema(i);
        if (!e.entier) { suite(`<p class="bien"><b>Bravo !</b> ${e.bravo ? fmt(e.bravo) : ''}</p>`); return; }
        /* Les parties sont faites : on refait le calcul en entier, puis avec d'autres valeurs. */
        const r = zone.querySelector('.retour');
        r.innerHTML = `<p class="bien"><b>Tu as fait toutes les parties du calcul.</b> ${e.bravo ? fmt(e.bravo) : ''}<br>Maintenant, refais-le en entier, d'un seul coup, sans regarder le schéma.</p>`;
        if (sch) {
          sch.hidden = true;
          const rv = document.createElement('p');
          rv.innerHTML = '<button class="btn discret">Revoir le schéma</button>';
          rv.firstChild.onclick = () => { sch.hidden = false; rv.remove(); };
          sch.before(rv);
        }
        reprise('1. Refais-le en entier maintenant', e.entier, donnee1 => {
          const autre = e.autre ? e.autre() : null;
          if (!autre) { suite('<p class="bien"><b>Bien joué.</b></p>', !donnee1); return; }
          r.innerHTML = `<p class="${donnee1 ? 'oups' : 'bien'}">${donnee1 ? 'Pas grave : regarde la réponse, puis essaie' : '<b>Exact !</b> Et maintenant, la même chose'} avec d'autres valeurs.</p>`;
          reprise('2. Avec d\'autres valeurs', autre, donnee2 => {
            const ok = !donnee1 && !donnee2;
            suite(ok ? '<p class="bien"><b>Tu as appris à faire ce calcul.</b> Bravo !</p>' : '<p class="oups">Presque ! Le calcul suivant te redonne les étapes : c\'est en répétant que ça rentre.</p>', ok);
          });
        });
      };
      etape();
    };
    montrer();
  }

  /* Lignes de calcul avec flèches, pour les schémas : 'texte' ou { fleche: 'étiquette', droite: 'étiquette' }. */
  const lignes = items => `<div class="lignes">${items.map(x => typeof x === 'string' ? `<div class="l-calc">${fmt(x)}</div>`
    : `<div class="l-fleche ${x.droite ? 'deux' : ''}"><span>↓ ${fmt(x.fleche)}</span>${x.droite ? `<span>↓ ${fmt(x.droite)}</span>` : ''}</div>`).join('')}</div>`;

  function tri(a, zone, terminer) {
    zone.innerHTML = `<div class="tri"><div class="vrac">${melange(a.items.map((x, i) => ({ ...x, i }))).map(x => `<button class="tuile" data-i="${x.i}">${fmt(x.t)}</button>`).join('')}</div>
      <div class="boites">${a.categories.map((c, k) => `<button class="boite" data-c="${k}"><b>${fmt(c)}</b><span class="dedans"></span></button>`).join('')}</div>
      <p class="retour petit" aria-live="polite">Touche une étiquette, puis la bonne boîte.</p></div>`;
    let choix = null, erreurs = 0, places = 0;
    const info = zone.querySelector('.retour');
    zone.querySelectorAll('.vrac .tuile').forEach(b => b.onclick = () => {
      zone.querySelectorAll('.vrac .tuile').forEach(x => x.classList.remove('choisi'));
      b.classList.add('choisi'); choix = b;
    });
    zone.querySelectorAll('.boite').forEach(bx => bx.onclick = () => {
      if (!choix) { info.textContent = 'Choisis d\'abord une étiquette en haut.'; return; }
      const item = a.items[choix.dataset.i];
      if (item.c === Number(bx.dataset.c)) {
        const t = document.createElement('span'); t.className = 'etiq'; t.innerHTML = fmt(item.t);
        bx.querySelector('.dedans').appendChild(t);
        choix.remove(); choix = null; places++;
        info.textContent = places < a.items.length ? 'Oui ! Continue.' : (a.bravo || 'Tout est rangé.');
        if (places === a.items.length) terminer(a.items.length / (a.items.length + erreurs));
      } else {
        erreurs++;
        info.innerHTML = item.pourquoi ? `Non. ${fmt(item.pourquoi)}` : 'Non, pas dans cette boîte. Réessaie.';
        bx.classList.add('faux'); setTimeout(() => bx.classList.remove('faux'), 600);
      }
    });
  }

  function fiche(a, zone, terminer) {
    zone.innerHTML = `<div class="fiche">${a.sections.map(s => `<section><h3>${esc(s.titre)}</h3><dl>${s.lignes.map(l => `<dt>${fmt(l[0])}</dt><dd>${fmt(l[1])}</dd>`).join('')}</dl></section>`).join('')}</div>
      <p class="rangee"><button class="btn" data-imprimer>Imprimer la fiche</button><button class="btn principal" data-fini>C'est noté</button></p>`;
    zone.querySelector('[data-imprimer]').onclick = () => { try { window.print(); } catch (e) { /* impression indisponible ici */ } };
    zone.querySelector('[data-fini]').onclick = e => { e.target.remove(); terminer(null); };
  }

  /* Remettre dans l'ordre : on touche les étapes une à une, dans le bon ordre. */
  function ordre(a, zone, terminer) {
    zone.innerHTML = `${a.enonce ? `<div class="exemple"><span>Énoncé</span>${fmt(a.enonce)}</div>` : ''}<ol class="range"></ol><div class="vrac col">${melange(a.etapes.map((t, i) => ({ t, i }))).map(x => `<button class="tuile" data-i="${x.i}">${fmt(x.t)}</button>`).join('')}</div>
      <p class="retour petit" aria-live="polite">Touche d'abord l'étape n° 1.</p>`;
    let n = 0, erreurs = 0;
    const liste = zone.querySelector('.range'), info = zone.querySelector('.retour');
    zone.querySelectorAll('.vrac .tuile').forEach(b => b.onclick = () => {
      if (Number(b.dataset.i) === n) {
        const li = document.createElement('li'); li.innerHTML = fmt(a.etapes[n]); liste.appendChild(li);
        b.remove(); n++;
        info.textContent = n < a.etapes.length ? `Oui ! Maintenant l'étape n° ${n + 1}.` : (a.bravo || 'Tout est dans l\'ordre.');
        if (n === a.etapes.length) terminer(a.etapes.length / (a.etapes.length + erreurs));
      } else {
        erreurs++;
        info.textContent = 'Pas encore celle-ci. Cherche ce qui vient juste après.';
        b.classList.add('faux'); setTimeout(() => b.classList.remove('faux'), 600);
      }
    });
  }

  /* À manipuler : des curseurs modifient un dessin. Des petits défis à relever, sans obligation. */
  function explore(a, zone, terminer) {
    const v = {};
    a.curseurs.forEach(c => { v[c.nom] = c.val; });
    const faits = new Set();
    zone.innerHTML = `<div class="explore"><div class="ex-dessin" aria-live="polite"></div>
      <div class="ex-cmd">${a.curseurs.map(c => `<label class="curseur"><span>${fmt(c.label || c.nom)} = <b data-v="${c.nom}"></b></span>
        <input type="range" min="${c.min}" max="${c.max}" step="${c.pas || 1}" value="${c.val}" data-c="${c.nom}"></label>`).join('')}
        <p class="ex-legende"></p>
        ${a.defis ? `<h3>Défis</h3><ul class="defis">${a.defis.map((d, i) => `<li data-d="${i}">${fmt(d.consigne)}</li>`).join('')}</ul>` : ''}
        <p class="retour petit" aria-live="polite"></p></div></div>
      <p class="rangee"><button class="btn principal" data-fini>J'ai fini d'explorer</button></p>`;
    const maj = () => {
      a.curseurs.forEach(c => { zone.querySelector(`[data-v="${c.nom}"]`).textContent = HASARD.nb(v[c.nom]); });
      zone.querySelector('.ex-dessin').innerHTML = a.dessin(v);
      zone.querySelector('.ex-legende').innerHTML = a.legende ? fmt(a.legende(v)) : '';
      (a.defis || []).forEach((d, i) => {
        if (!faits.has(i) && d.test(v)) {
          faits.add(i);
          zone.querySelector(`[data-d="${i}"]`).classList.add('ok');
          zone.querySelector('.retour').innerHTML = `<b>Défi réussi !</b> ${d.bravo ? fmt(d.bravo) : ''}`;
        }
      });
    };
    zone.querySelectorAll('[data-c]').forEach(inp => inp.oninput = () => { v[inp.dataset.c] = Number(inp.value); maj(); });
    maj();
    zone.querySelector('[data-fini]').onclick = e => { e.target.closest('.rangee').remove(); terminer(null); };
  }

  /* ---------- Atelier en mode lecture, mains libres ----------
     a = { materiel: [...], securite: [...], etapes: [{ t: 'consigne', d: durée en secondes, attente: true (grand compte à rebours), fig }], fin: 'texte' }
     Avant de se salir les mains : on lit le matériel, on règle le rythme, on lance.
     Pendant : les étapes défilent seules en très gros, l'écran reste allumé, un toucher n'importe où met en pause.
     Au clavier ou avec une télécommande de présentation (vidéoprojecteur) : espace = pause, flèches ou page suivante = changer d'étape. */
  const PREFS = 'prisme-atelier-reglages';
  const brut = t => String(t).replace(/\*\*/g, '').replace(/\[[rbvj]:([^\[\]]+)\]/g, '$1').replace(/\^(.+?)\^/g, '$1').replace(/\n/g, ' ');
  const mmss = s => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  function atelier(a, zone, terminer) {
    const prefs = { rythme: 1, voix: false, bip: true };
    try { Object.assign(prefs, JSON.parse(localStorage.getItem(PREFS)) || {}); } catch (e) { /* réglages par défaut */ }
    const voixOk = 'speechSynthesis' in window;
    const total = a.etapes.reduce((t, e) => t + e.d, 0);
    let reprise = 0;
    const preparer = () => {
      zone.innerHTML = `<div class="prep">
        <section class="bloc"><h3>Le matériel</h3><ul>${a.materiel.map(m => `<li>${fmt(m)}</li>`).join('')}</ul></section>
        ${a.securite ? `<section class="bloc securite"><h3>Sécurité</h3><ul>${a.securite.map(m => `<li>${fmt(m)}</li>`).join('')}</ul></section>` : ''}
        <section class="bloc"><h3>Le téléphone pendant l'atelier</h3><ol class="etapes">
          <li>Règle les options ci-dessous, <b>mains propres</b>.</li>
          <li>Pose le téléphone <b>debout</b>, à un mètre du plan de travail : contre une trousse, un pot, ou dans une pochette transparente.</li>
          <li>Les étapes défilent toutes seules. <b>Pour faire une pause, touche l'écran n'importe où</b>, avec le coude ou une phalange propre. Touche encore pour reprendre.</li></ol></section>
        <fieldset class="options"><legend>Réglages</legend>
          <label>Rythme <select data-rythme><option value="1">normal</option><option value="1.5">plus lent</option><option value="2">très lent</option></select></label>
          <label><input type="checkbox" data-bip> Un bip à chaque nouvelle étape</label>
          ${voixOk ? '<label><input type="checkbox" data-voix> Lire les consignes à voix haute</label>' : ''}
          <span class="petit" data-duree></span>
        </fieldset>
        <details class="apercu"><summary>Lire toutes les étapes avant de commencer</summary><ol class="etapes">${a.etapes.map(e => `<li>${fmt(e.t)}${e.attente ? ` <span class="petit">(${mmss(e.d)})</span>` : ''}</li>`).join('')}</ol></details>
        <p class="rangee"><button class="btn principal grand-btn" data-lancer>${dessin('mains', 'hp')}${reprise ? `Reprendre à l'étape ${reprise + 1}` : 'Lancer l\'atelier en mode lecture'}</button>
          ${reprise ? '<button class="btn" data-debut>Recommencer au début</button>' : ''}</p></div>`;
      const sel = zone.querySelector('[data-rythme]'), cb = zone.querySelector('[data-bip]'), cv = zone.querySelector('[data-voix]');
      sel.value = String(prefs.rythme); cb.checked = prefs.bip; if (cv) cv.checked = prefs.voix;
      const duree = () => { zone.querySelector('[data-duree]').textContent = `Durée : environ ${Math.max(1, Math.round(total * prefs.rythme / 60))} minutes, ${a.etapes.length} étapes.`; };
      const garder = () => { prefs.rythme = Number(sel.value); prefs.bip = cb.checked; prefs.voix = !!(cv && cv.checked); duree(); try { localStorage.setItem(PREFS, JSON.stringify(prefs)); } catch (e) { /* pas grave */ } };
      [sel, cb, cv].forEach(x => x && (x.onchange = garder));
      duree();
      zone.querySelector('[data-lancer]').onclick = () => lancer(reprise);
      const d0 = zone.querySelector('[data-debut]'); if (d0) d0.onclick = () => lancer(0);
    };

    let audio = null;
    const bip = (f = 880, n = 1) => {
      if (!prefs.bip || !audio) return;
      for (let k = 0; k < n; k++) {
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + k * 0.25;
        o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + 0.2);
      }
    };
    const dire = t => { if (!prefs.voix || !voixOk) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(brut(t)); u.lang = 'fr-FR'; u.rate = 0.95; speechSynthesis.speak(u); } catch (e) { /* voix indisponible */ } };

    function lancer(depart) {
      try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audio = null; }
      const L = document.createElement('div');
      L.className = 'lecture';
      L.setAttribute('role', 'dialog'); L.setAttribute('aria-modal', 'true'); L.setAttribute('aria-label', 'Atelier en mode lecture');
      L.innerHTML = `<div class="l-haut"><span data-num></span><span class="l-titre">${esc(a.titre)}</span><button class="l-btn" data-quitter>Quitter</button></div>
        <div class="l-centre"><p class="l-etat" aria-live="polite"></p><p class="l-texte" aria-live="polite"></p><div class="l-fig"></div><p class="l-attente"></p></div>
        <div class="l-bas"><button class="l-btn" data-prec>← Précédente</button><button class="l-btn" data-suiv>Suivante →</button></div>
        <div class="l-temps"><i></i></div>`;
      document.body.appendChild(L);
      document.body.classList.add('lecture-ouverte');
      const $ = s => L.querySelector(s);
      let i = depart, reste = 0, duree = 1, pause = false, fini = false, avant = performance.now(), verrou = null;
      const tenirEcran = async () => { try { if ('wakeLock' in navigator && !verrou) { verrou = await navigator.wakeLock.request('screen'); verrou.addEventListener('release', () => { verrou = null; }); } } catch (e) { /* l'écran pourra se mettre en veille */ } };
      const visible = () => { if (document.visibilityState === 'visible') tenirEcran(); };
      document.addEventListener('visibilitychange', visible);
      tenirEcran();
      try { if (L.requestFullscreen) L.requestFullscreen().catch(() => {}); } catch (e) { /* pas de plein écran ici */ }
      const montrer = () => {
        const e = a.etapes[i];
        duree = reste = e.d * prefs.rythme * 1000;
        $('[data-num]').textContent = `Étape ${i + 1} sur ${a.etapes.length}`;
        $('.l-texte').innerHTML = fmt(e.t);
        $('.l-fig').innerHTML = figure(e.fig);
        $('.l-attente').textContent = e.attente ? mmss(reste / 1000) : '';
        $('[data-prec]').disabled = i === 0;
        L.classList.toggle('attente', !!e.attente);
        bip(660); dire(e.t);
      };
      const finir = () => {
        fini = true; pause = false; L.classList.remove('en-pause'); L.classList.add('termine');
        $('[data-num]').textContent = 'Atelier terminé';
        $('.l-texte').innerHTML = fmt(a.fin || '**Bravo, c\'est fini.** Range ton poste et lave-toi les mains.') + '<br><span class="l-petit">Quand tes mains sont propres, touche l\'écran pour faire le débrief.</span>';
        $('.l-fig').innerHTML = ''; $('.l-attente').textContent = ''; $('.l-temps i').style.width = '100%';
        $('.l-etat').textContent = '';
        bip(990, 3); dire(a.fin || 'Bravo, c\'est fini. Range ton poste et lave-toi les mains.');
      };
      const aller = k => { if (k < 0) return; if (k >= a.etapes.length) return finir(); fini = false; L.classList.remove('termine'); i = k; montrer(); };
      const basculer = () => {
        pause = !pause; L.classList.toggle('en-pause', pause);
        $('.l-etat').textContent = pause ? 'En pause : touche l\'écran pour reprendre' : '';
        if (pause && voixOk) speechSynthesis.cancel();
      };
      const fermer = termine => {
        clearInterval(horloge); document.removeEventListener('visibilitychange', visible); document.removeEventListener('keydown', touches);
        try { if (verrou) verrou.release(); } catch (e) { /* déjà relâché */ }
        try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { /* rien */ }
        if (voixOk) speechSynthesis.cancel();
        L.remove(); document.body.classList.remove('lecture-ouverte');
        if (termine) { reprise = 0; preparer(); zone.querySelector('[data-lancer]').closest('.rangee').insertAdjacentHTML('beforebegin', '<p class="bien"><b>Atelier terminé.</b> Place au débrief : l\'activité suivante revient sur ce que tu viens de voir.</p>'); terminer(null); }
        else { reprise = i; preparer(); }
      };
      const horloge = setInterval(() => {
        const t = performance.now(), dt = t - avant; avant = t;
        if (pause || fini) return;
        reste -= dt;
        $('.l-temps i').style.width = `${Math.min(100, 100 * (1 - reste / duree))}%`;
        if (a.etapes[i].attente) $('.l-attente').textContent = mmss(reste / 1000);
        if (reste <= 0) { if (a.etapes[i].attente) bip(990, 2); aller(i + 1); }
      }, 200);
      L.addEventListener('click', ev => {
        const b = ev.target.closest('button');
        if (b && b.dataset.quitter !== undefined) return fermer(false);
        if (b && b.dataset.prec !== undefined) return aller(i - 1);
        if (b && b.dataset.suiv !== undefined) return fini ? fermer(true) : aller(i + 1);
        if (fini) return fermer(true);
        basculer();
      });
      const touches = ev => {
        if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); if (fini) fermer(true); else basculer(); }
        else if (ev.key === 'ArrowRight' || ev.key === 'PageDown') { ev.preventDefault(); if (fini) fermer(true); else aller(i + 1); }
        else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') { ev.preventDefault(); aller(i - 1); }
        else if (ev.key === 'Escape') fermer(false);
      };
      document.addEventListener('keydown', touches);
      montrer();
    }
    preparer();
  }

  /* ---------- Aiguillage ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    const act = h.match(/^(.+)-act-(\d+)$/);
    if (h === 'test') vueTest();
    else if (act && indexDe(act[1]) >= 0) vueActivite(act[1], Number(act[2]));
    else if (indexDe(h) >= 0) vueModule(h);
    else { vueAccueil(); if (h === 'installer') { const s = document.getElementById('installer'); if (s) s.scrollIntoView(); } return; }
    scrollTo(0, 0);
  }
  addEventListener('hashchange', () => { if (attente === 0) route(); });
  if (!PLAN.length) route();

  /* Pour vérifier les réponses depuis la console : PRISME.verifier('3/4', { rep: 0.75 }). */
  /* Fabrique un calcul guidé avec sa reprise : le même calcul d'un seul coup (palier 3), puis un autre tirage. */
  function reprendre(exo, tirer, palier, k) {
    const liste = t => Array.isArray(t) ? t : [t];
    const args = liste(tirer(k)), e = exo(...args, palier);
    if (palier < 3) {
      e.entier = exo(...args, 3);
      e.autre = () => { let b, n = 0; do { b = liste(tirer(k)); } while (JSON.stringify(b) === JSON.stringify(args) && ++n < 20); return exo(...b, 3); };
    }
    return e;
  }
  /* Un calcul guidé décrit simplement, mis en forme selon le palier.
     d = { q, depart (première ligne du schéma), pas: [{ q, rep | exact, aide, fleche (ce qu'on fait), ligne (ce qu'on obtient) }],
           fin: { q, rep | exact, affiche, aide } (la case unique du palier 3), bravo }.
     Palier 1 : la flèche de l'étape à faire est expliquée. Palier 2 : la flèche est vide, on ne voit que les lignes faites.
     Palier 3 : une seule case, le schéma complet est derrière « Montre-moi la méthode ». */
  function pasAPas(d, palier) {
    const schema = i => {
      const items = d.depart ? [d.depart] : [];
      d.pas.forEach((p, j) => {
        if (j < i) { items.push({ fleche: p.fleche || '' }); if (p.ligne) items.push(p.ligne); }
        else if (j === i && palier === 1 && p.fleche) items.push({ fleche: p.fleche + ' ?' });
      });
      return lignes(items);
    };
    if (palier === 3) return { palier, q: d.q, cache: true, schema: () => schema(d.pas.length),
      etapes: [].concat(d.fin).map(f => Object.assign({ aide: d.pas.map(p => p.fleche).filter(Boolean).join(', puis ') + '.' }, f)) };
    return { palier, q: d.q, schema, bravo: d.bravo, etapes: d.pas.map(p => ({ q: p.q, rep: p.rep, exact: p.exact, presque: p.presque, affiche: p.affiche, aide: p.aide || p.fleche })) };
  }
  /* Palier selon le numéro du calcul : 2 guidés, 2 avec les couleurs, 2 tout seul. */
  const palierDe = (k, n) => k < n / 3 ? 1 : k < 2 * n / 3 ? 2 : 3;
  window.PRISME = { verifier: bonneReponse, evaluer, fmt, lignes, reprendre, pasAPas, palierDe };

  /* ---------- Fonctionnement hors ligne (seulement sur le vrai site) ---------- */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* pas de mode hors ligne ici */ }
  }
}
