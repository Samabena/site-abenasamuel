// AI Builders Classes : onglets, choix des cours, compte à rebours, réservation.
(function () {
  const C = window.CLASSES;
  const API = '/classes/api';
  const CLE = 'aibc-choix';
  const $ = (s) => document.querySelector(s);
  const fcfa = (n) => n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' F';

  const tous = {};
  C.couloirs.filter((co) => !co.ouvert).forEach((co) => co.cours.forEach(([code, titre], i) => { tous[code] = { code, titre, couloir: co, bloc: C.blocs[i] }; }));

  let choix = [];
  try { choix = JSON.parse(localStorage.getItem(CLE) || '[]').filter((c) => tous[c]); } catch { choix = []; }
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(choix)); } catch { /* navigation privée */ } };

  const enPromo = () => Date.now() < Date.parse(C.finPromo);
  const prixCours = () => (enPromo() ? C.prix.promo : C.prix.normal);
  function avecFrais(prix) {
    const brut = (prix + C.frais.fixe) / (1 - C.frais.taux);
    const total = Math.ceil(brut / C.frais.arrondi) * C.frais.arrondi;
    return { prix, frais: total - prix, total };
  }

  // Onglets
  const onglets = $('#onglets');
  let actif = (location.hash.match(/couloir-(\w+)/) || [])[1] || C.couloirs[0].id;
  function dessinerOnglets() {
    onglets.innerHTML = C.couloirs.map((co) => {
      const n = co.cours.filter(([c]) => choix.includes(c)).length;
      return `<button class="onglet" role="tab" aria-selected="${co.id === actif}" aria-controls="couloir" data-id="${co.id}">
        <small>${co.jour} · ${co.heure.split(' · ')[0]}</small><strong>${co.nom}</strong>${co.ouvert ? '<span class="compteur">Inclus pour tous</span>' : ''}${n ? `<span class="compteur">${n} choisi${n > 1 ? 's' : ''}</span>` : ''}</button>`;
    }).join('');
  }
  onglets.addEventListener('click', (e) => {
    const b = e.target.closest('.onglet'); if (!b) return;
    actif = b.dataset.id; dessinerOnglets(); dessinerCouloir();
  });
  onglets.addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const i = C.couloirs.findIndex((c) => c.id === actif);
    const j = (i + (e.key === 'ArrowRight' ? 1 : -1) + C.couloirs.length) % C.couloirs.length;
    actif = C.couloirs[j].id; dessinerOnglets(); dessinerCouloir();
    onglets.querySelector(`[data-id="${actif}"]`).focus();
  });

  function dessinerCouloir() {
    const co = C.couloirs.find((c) => c.id === actif);
    if (co.ouvert) return dessinerOuvert(co);
    $('#couloir').innerHTML = `
      <div class="couloir-tete">
        <div><h3>${co.nom}</h3><p>${co.accroche}</p></div>
        <p><span class="creneau">${co.jour}, ${co.heure.replace(' · ', ' à ')}</span> · Épreuve : ${co.epreuve}</p>
      </div>
      <div class="cours-grille">${co.cours.map(([code, titre, quoi, gain], i) => `
        <div class="carte-cours">
          <input type="checkbox" id="c-${code}" value="${code}" ${choix.includes(code) ? 'checked' : ''}>
          <label for="c-${code}">
            <span class="cours-haut"><span class="code">${code}</span><span class="dates">${C.blocs[i]}</span></span>
            <h3>${titre}</h3>
            <p>${quoi}</p>
            <p class="gain">${gain}</p>
            <span class="cocher"><span class="case" aria-hidden="true"></span><span class="t-non">Je le veux</span><span class="t-oui">Choisi</span></span>
          </label>
        </div>`).join('')}
      </div>`;
  }
  function dessinerOuvert(co) {
    $('#couloir').innerHTML = `
      <div class="couloir-tete">
        <div><h3>${co.nom}</h3><p>${co.accroche}</p></div>
        <p><span class="creneau">${co.jour}, ${co.heure.replace(' · ', ' à ')}</span> · Inclus pour tous les inscrits</p>
      </div>
      <div class="cours-grille grille-ouverte">${co.cours.map(([code, titre, quoi, gain, quand]) => `
        <div class="carte-cours carte-ouverte">
          <div class="carte-corps">
            <span class="cours-haut"><span class="code">${code}</span><span class="dates">${quand}</span></span>
            <h3>${titre}</h3>
            <p>${quoi}</p>
            <p class="gain">${gain}</p>
          </div>
        </div>`).join('')}
      </div>
      <p class="ouvert-note"><b>Rien à réserver.</b> Le couloir ouvert est offert à toute personne inscrite à au moins un cours, et aux membres AI Builders Pro. Les sujets de chaque samedi sont annoncés la semaine d’avant, selon l’actualité.</p>`;
  }
  $('#couloir').addEventListener('change', (e) => {
    const c = e.target.value;
    choix = e.target.checked ? [...new Set([...choix, c])] : choix.filter((x) => x !== c);
    garder(); dessinerOnglets(); dessinerChoix();
  });

  // Récapitulatif
  function dessinerChoix() {
    const ordre = C.couloirs.flatMap((co) => co.cours.map(([c]) => c)).filter((c) => choix.includes(c));
    $('#choisis').innerHTML = ordre.length
      ? ordre.map((c) => `<div class="puce-cours"><span class="code">${c}</span><span>${tous[c].titre}<small>${tous[c].couloir.jour} · ${tous[c].bloc}</small></span><button type="button" class="retirer" data-c="${c}" aria-label="Retirer ${tous[c].titre}">×</button></div>`).join('')
      : '<p class="vide">Aucun cours choisi pour l’instant. Coche « Je le veux » sur les cours du programme.</p>';
    const n = ordre.length, p = prixCours();
    const b = $('#payer');
    if (!n) {
      $('#recap').innerHTML = `<div><span>Prix d’un cours</span><span>${fcfa(p)}</span></div>`;
      b.disabled = true; b.textContent = 'Choisis au moins un cours';
    } else {
      const t = avecFrais(n * p);
      $('#recap').innerHTML = `<div><span>${n} cours × ${fcfa(p)}</span><span>${fcfa(t.prix)}</span></div>
        <div><span>Frais de paiement</span><span>${fcfa(t.frais)}</span></div>
        <div class="total"><span>Total</span><span>${fcfa(t.total)}</span></div>`;
      b.disabled = false; b.textContent = `Payer ${fcfa(t.total)} et réserver`;
    }
    const panier = $('#panier');
    panier.hidden = !n || formVisible;
    if (n) $('#panier-texte').textContent = `${n} cours choisi${n > 1 ? 's' : ''} · ${fcfa(n * p)}`;
    document.querySelectorAll('[data-prix-cours]').forEach((el) => { el.textContent = fcfa(p); });
  }
  $('#choisis').addEventListener('click', (e) => {
    const c = e.target.closest('.retirer')?.dataset.c; if (!c) return;
    choix = choix.filter((x) => x !== c); garder(); dessinerOnglets(); dessinerCouloir(); dessinerChoix();
  });

  // Le panier se cache quand le formulaire est à l'écran
  let formVisible = false;
  const vu = new IntersectionObserver(([e]) => { formVisible = e.isIntersecting; dessinerChoix(); }, { threshold: 0.15 });
  vu.observe($('#reserver'));

  // Compte à rebours
  function compter() {
    const reste = Date.parse(C.finPromo) - Date.now();
    const z = $('#compte');
    if (reste <= 0) { z.closest('.compte').hidden = true; document.querySelector('.badge-promo').hidden = true; return; }
    const j = Math.floor(reste / 864e5), h = Math.floor((reste % 864e5) / 36e5), m = Math.floor((reste % 36e5) / 6e4);
    z.querySelector('[data-c=j]').textContent = j;
    z.querySelector('[data-c=h]').textContent = h;
    z.querySelector('[data-c=m]').textContent = m;
  }
  compter(); setInterval(compter, 30000);

  // Envoi
  $('#formulaire').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target, err = $('#erreur'), b = $('#payer');
    const d = { nom: f.nom.value.trim(), email: f.email.value.trim(), whatsapp: f.whatsapp.value.trim(), cours: choix };
    const souci = !d.cours.length ? 'Choisis au moins un cours dans le programme.'
      : d.nom.length < 3 ? 'Écris ton nom complet.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email) ? 'Ton adresse email ne semble pas complète.'
      : d.whatsapp.replace(/\D/g, '').length < 8 ? 'Écris ton numéro WhatsApp avec l’indicatif, par exemple +225.'
      : '';
    if (souci) { err.textContent = souci; err.hidden = false; return; }
    err.hidden = true; b.disabled = true; b.textContent = 'Ouverture du paiement…';
    try {
      const r = await fetch(`${API}/reserver`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
      const rep = await r.json().catch(() => ({}));
      if (!r.ok || !rep.lien) throw new Error(rep.erreur || 'Le paiement ne s’ouvre pas pour l’instant. Réessaie dans une minute.');
      location.href = rep.lien;
    } catch (x) {
      err.textContent = x.message; err.hidden = false; dessinerChoix();
    }
  });

  if (new URLSearchParams(location.search).has('echec')) {
    const err = $('#erreur');
    err.textContent = 'Le paiement n’est pas allé au bout. Tes cours sont toujours choisis : tu peux réessayer.';
    err.hidden = false;
  }

  dessinerOnglets(); dessinerCouloir(); dessinerChoix();
})();
