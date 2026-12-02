/* =====================================================================
   SCHILO WIFI ZONE — FICHIER DE CONFIGURATION
   C'est le SEUL fichier à modifier pour changer le nom, les tarifs,
   les annonces et les contacts affichés sur le portail.
   - Garde les guillemets "..." et les virgules.
   - Après modification : renvoie ce fichier dans le dossier hotspot
     du routeur (Files > hotspot), puis rafraîchis la page.
   ===================================================================== */
var CONFIG = {

  // Nom affiché en haut de toutes les pages + titre de l'onglet
  nom: "SCHILO WIFI ZONE",

  // Petite phrase sous le nom
  slogan: "Internet haut débit",

  // Devise affichée après les prix
  devise: "CFA",

  // ---- TARIFS -------------------------------------------------------
  // forfait : durée de connexion | validite : délai pour l'utiliser | prix
  tarifs: [
    { forfait: "4 H",       validite: "24 heures",   prix: "100" },
    { forfait: "24 H",      validite: "48 heures",   prix: "200" },
    { forfait: "72 H",      validite: "1 semaine",   prix: "500" },
    { forfait: "1 Semaine", validite: "2 semaines",  prix: "1 000" },
    { forfait: "1 Mois",    validite: "2 mois",      prix: "3 000" }
  ],

  // ---- ANNONCES (zone d'information sur la page de connexion) -------
  // Une ligne = un message. Laisse [] pour masquer la zone.
  // Tu peux utiliser <b>gras</b> si tu veux.
  annonces: [
    "Achetez votre ticket auprès du gérant, puis saisissez l'identifiant et le mot de passe inscrits dessus."
  ],

  // ---- OÙ ACHETER UN TICKET -----------------------------------------
  // Laisse "" pour masquer.
  pointVente: "Sur place, auprès du gérant.",

  // ---- CONTACTS ------------------------------------------------------
  // Mets un ou plusieurs numéros. Laisse [] pour masquer.
  telephones: ["+229 01 55 75 14 26", "+229 01 92 20 76 45"],
  // Numéro WhatsApp (laisse "" pour masquer la ligne)
  whatsapp: "",

  // Horaires (optionnel)
  horaires: ""
};
