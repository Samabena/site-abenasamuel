// AI Builders Classes 2027 : le programme. Les codes doivent rester identiques à ceux du serveur (/srv/classes/server.js).
window.CLASSES = {
  rentree: 'dimanche 10 janvier 2027, 19h00',
  finPromo: '2027-01-01T00:00:00Z', // minuit à Abidjan (GMT)
  prix: { promo: 10000, normal: 25000 },
  frais: { taux: 0.045, fixe: 100, arrondi: 50 },
  blocs: [
    '15 janv. → 7 févr.', '12 févr. → 7 mars', '12 mars → 4 avr.',
    '9 avr. → 2 mai', '7 → 30 mai', '4 → 27 juin',
  ],
  couloirs: [
    {
      id: 'marketing', nom: 'Marketing digital et IA', jour: 'Vendredi', heure: '19h00 · 20h30',
      epreuve: 'La Campagne', icone: 'megaphone',
      accroche: 'Attirer, convaincre et vendre, avec l’IA comme équipe créative.',
      cours: [
        ['MK1', 'Les bases du marketing', 'Trouver ta cible, construire ton offre et le message qui fait acheter.', 'Tu sauras bâtir le chemin qui transforme un inconnu en client.'],
        ['MK2', 'Images et design avec l’IA', 'Créer tes visuels, affiches et identité de marque sans graphiste.', 'Tu produiras en une heure des visuels professionnels pour tes réseaux et tes offres.'],
        ['MK3', 'Vidéo et storytelling avec l’IA', 'Raconter ton activité en vidéo : Reels, voix, montage, avec l’IA.', 'Tu sauras produire régulièrement des vidéos qui attirent et font vendre.'],
        ['MK4', 'Réseaux sociaux et community management', 'Publier, répondre et animer tes pages avec des agents qui travaillent pour toi.', 'Ta présence en ligne vivra tous les jours, sans y passer tes journées.'],
        ['MK5', 'Publicité Meta et pages de vente', 'Lancer une publicité Facebook et Instagram qui rapporte plus qu’elle ne coûte.', 'Tu sauras cibler, fixer ton budget, mesurer, et construire la page qui fait payer.'],
        ['MK6', 'Emailing, automatisation et monétisation', 'Relancer tes clients automatiquement et vendre pendant que tu dors.', 'Tu sauras installer un système qui transforme tes contacts en revenus.'],
      ],
    },
    {
      id: 'data', nom: 'Data Science', jour: 'Samedi', heure: '10h00 · 11h30',
      epreuve: 'Le Verdict', icone: 'graphe',
      accroche: 'De tes premières lignes de Python jusqu’aux modèles qui prévoient.',
      cours: [
        ['DS1', 'Python', 'Le langage qu’on utilise pour travailler avec les données et l’IA.', 'Tu sauras écrire de petits programmes qui font à ta place les calculs et les tâches répétitives.'],
        ['DS2', 'Data analyse', 'Lire tes chiffres pour décider : ventes, clients, dépenses.', 'Tu sauras faire parler un tableau et en tirer des graphiques clairs pour ta direction ou tes clients.'],
        ['DS3', 'Data engineering', 'Rassembler et nettoyer des données qui viennent de partout : Excel, logiciels, bases.', 'Tu sauras construire des données propres et à jour, sur lesquelles on peut compter.'],
        ['DS4', 'Machine learning', 'Apprendre à la machine à prévoir : qui va acheter, qui va partir, quelle fraude se prépare.', 'Tu sauras construire un modèle de prévision sur tes propres données.'],
        ['DS5', 'Deep learning', 'Les réseaux de neurones qui comprennent le texte, les images et la voix.', 'Tu sauras comment fonctionnent les IA modernes, et comment en construire une simple.'],
        ['FT', 'Fine-tuning', 'Adapter une IA existante à ton métier, ton vocabulaire et tes documents.', 'Tu sauras faire d’un modèle général un spécialiste de ton domaine.'],
      ],
    },
    {
      id: 'cyber', nom: 'Cybersécurité et IA', jour: 'Samedi', heure: '19h00 · 20h30',
      epreuve: 'La Forteresse', icone: 'bouclier',
      accroche: 'Protéger ton entreprise à l’heure où les attaques utilisent l’IA.',
      cours: [
        ['CY1', 'Les bases de la cybersécurité', 'Comprendre comment les attaques arrivent et prendre les bons réflexes.', 'Tu sauras repérer les risques qui menacent ton entreprise au quotidien.'],
        ['CY2', 'Protéger ses comptes et son entreprise', 'Se défendre contre l’hameçonnage, les faux messages et les deepfakes, de plus en plus crédibles avec l’IA.', 'Tu sauras protéger tes comptes, tes données et ton équipe.'],
        ['CY3', 'Hacking éthique', 'Attaquer ses propres systèmes, légalement, pour trouver les failles avant les pirates.', 'Tu sauras tester la sécurité d’un site ou d’un réseau avec l’aide de l’IA.'],
        ['CY4', 'Sécuriser l’IA', 'Les agents et les chatbots ont leurs propres failles : manipulation, fuite de données.', 'Tu sauras déployer une IA dans ton entreprise sans ouvrir une porte aux attaquants.'],
        ['CY5', 'L’IA qui défend', 'Utiliser l’IA pour détecter une attaque pendant qu’elle se produit.', 'Tu sauras mettre en place une surveillance qui t’alerte à temps.'],
        ['CY6', 'Conformité et gestion de crise', 'Ce que la loi ivoirienne (ARTCI) impose sur les données personnelles, et que faire le jour où on est attaqué.', 'Tu repartiras avec un plan de réponse prêt pour ton entreprise.'],
      ],
    },
    {
      id: 'agents', nom: 'Agents IA', jour: 'Dimanche', heure: '19h00 · 20h30',
      epreuve: 'Le Grand Lancement', icone: 'agent',
      accroche: 'De l’IA qui répond à l’IA qui travaille, jusqu’à ton application en ligne.',
      cours: [
        ['AG1', 'De l’IA à l’agent', 'Comprendre ce que l’IA sait faire, et bien lui parler.', 'Tu passeras de l’IA qui répond à l’IA qui travaille pour toi.'],
        ['AG2', 'Construire ses agents', 'Construire un agent couche par couche : son rôle, ses outils, sa mémoire, ses garde-fous.', 'Tu repartiras avec ton propre agent qui travaille dans ton entreprise.'],
        ['BC', 'Bases de connaissances', 'Donner à ton agent tout ce que sait ton entreprise : documents, prix, procédures.', 'Il répondra juste, avec tes informations, au lieu d’inventer.'],
        ['APP1', 'Applications : la méthode', 'Construire une application avec l’IA comme on construit une maison, étape par étape.', 'Tu sauras mener un projet jusqu’au bout au lieu de l’abandonner en route.'],
        ['APP2', 'Applications : ton SaaS', 'Construire ta propre application en ligne, vendue par abonnement.', 'Tu repartiras avec un produit que tu peux vendre.'],
        ['CLOUD', 'Cloud et infrastructure', 'Mettre ton application en ligne pour qu’elle tienne quand les clients arrivent.', 'Tu sauras héberger, faire grandir et protéger ton système, sans facture surprise.'],
      ],
    },
    {
      id: 'ouvert', nom: 'Couloir ouvert', jour: 'Samedi', heure: '15h00 · 16h30', ouvert: true,
      epreuve: 'aucune, c’est le couloir de tout le monde', icone: 'ouvert',
      accroche: 'Ce qui bouge dans l’IA, chaque samedi. Le programme suit l’actualité, et l’IA responsable revient chaque mois.',
      cours: [
        ['RESP', 'IA responsable', 'Ce qu’il faut faire et ne pas faire : données personnelles, biais, droits d’auteur, deepfakes, dire quand c’est l’IA.', 'Tu utiliseras l’IA sans mettre en danger tes clients ni ta réputation.', '1er samedi de chaque cours'],
        ['VEILLE', 'Ce qui vient de sortir', 'Les nouveaux modèles, les nouveaux agents, les outils annoncés ce mois-ci, et ce qui a vraiment changé.', 'Tu sauras ce qui compte, sans courir après chaque annonce.', '2e samedi de chaque cours'],
        ['GOUV', 'Gouvernance de l’IA', 'Les règles de l’IA dans une entreprise : charte d’usage, qui a droit à quoi, ce que disent l’ARTCI et les lois étrangères.', 'Tu sauras écrire la politique IA de ton équipe ou de ton entreprise.', '3e samedi de chaque cours'],
        ['OUTIL', 'L’outil à essayer', 'Atelier en direct : on prend en main ensemble un outil ou un agent qui vient de sortir.', 'Tu sauras s’il vaut la peine pour toi, parce que tu l’auras essayé.', '4e samedi de chaque cours'],
      ],
    },
  ],
};
