// Liste des apps affichées sur mjks.me.
// Pour ajouter une app : copier un bloc, le remplir, enregistrer. Rien d'autre à toucher.
//
//   nom          nom de l'app, tel qu'il apparaît dans l'app
//   domaine      domaine et usage, court (« Musique · groupe »)
//   description  une phrase, tutoiement inutile : c'est une présentation
//   adresse      adresse officielle https://<app>.mjks.me (laisser "" si pas encore en ligne)
//   logo         chemin du logo (tuile ambre), ou "" pour une tuile provisoire avec l'initiale
//   statut       "en-ligne" ou "en-preparation"

window.APPS = [
  {
    nom: "SyncBand",
    domaine: "Musique · groupe",
    description: "Le hub du groupe : agenda des répétitions, votes de morceaux, suivi du travail et setlists.",
    adresse: "https://syncband.mjks.me",
    logo: "assets/logos/syncband.svg",
    statut: "en-ligne",
  },
  {
    nom: "StageTools",
    domaine: "Musique · sonorisation",
    description: "La préparation de la sono d'un concert : patch, plan de scène, matériel et impressions.",
    adresse: "https://stagetools.mjks.me",
    logo: "assets/logos/stagetools.svg",
    statut: "en-ligne",
  },
  {
    nom: "TechRiderTool",
    domaine: "Musique · fiche technique",
    description: "La fiche technique du groupe pour le technicien son : entrées, retours, plan de scène, PDF et lien de partage.",
    adresse: "https://techrider.mjks.me",
    logo: "assets/logos/techridertool.svg",
    statut: "en-ligne",
  },
  {
    nom: "JamTools",
    domaine: "Musique · répétition",
    description: "Les outils de répétition sur le téléphone, même sans réseau : métronome, enregistreur, chrono de set et tempos des morceaux.",
    adresse: "https://jamtools.mjks.me",
    logo: "assets/logos/jamtools.svg",
    statut: "en-ligne",
  },
  {
    nom: "SonoGuide",
    domaine: "Musique · guide de sonorisation",
    description: "Le guide de poche pour sonoriser un concert, même sans réseau : déroulé à cocher, dépannage et recherche.",
    adresse: "https://sonoguide.mjks.me",
    logo: "assets/logos/sonoguide.svg",
    statut: "en-ligne",
  },
  {
    nom: "StudioGuide",
    domaine: "Musique · guide de studio",
    description: "Le guide de poche pour enregistrer, mixer et masteriser à la maison, même sans réseau : 100 fiches, schémas et recherche.",
    adresse: "https://studioguide.mjks.me",
    logo: "assets/logos/studioguide.svg",
    statut: "en-ligne",
  },
  {
    nom: "BandTools",
    domaine: "Musique · arrangement",
    description: "Fiches morceau, diagrammes d'accords, transposition et exports PDF, avec un espace par groupe.",
    adresse: "",
    logo: "",
    statut: "en-preparation",
  },
];
