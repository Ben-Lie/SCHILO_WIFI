# SCHILO WIFI ZONE — Portail captif MikroTik

## Modifier le contenu
Tout se règle dans **config.js** : nom, slogan, tarifs, annonces,
point de vente, téléphones, WhatsApp, horaires. Garde les guillemets et les virgules.
Couleur de la marque : `--brand` en haut de **style.css** (vert profond).

## Installer sur le routeur (Winbox)
1. **Files** : sauvegarde l'ancien dossier hotspot (glisse-le sur ton PC).
2. Glisse le dossier **hotspot6** dans Files (ou remplace le contenu de l'ancien dossier).
3. **IP > Hotspot > Server Profiles** > ton profil :
   - **HTML Directory** = hotspot6 (ou le nom du dossier utilisé)
   - **Login By** : coche **HTTP CHAP** ; **décoche Trial** (pas d'essai gratuit)
4. Teste avec un téléphone : oublie le réseau WiFi, reconnecte-toi.

## Pages
- login.html : connexion (identifiant + mot de passe), tarifs, contacts
- alogin.html / success.html : connexion réussie
- status.html : temps restant en direct, consommation, déconnexion en 2 appuis
- logout.html : résumé de session, temps restant sur le ticket, reconnexion
- error.html : erreur + contacts d'aide
- errors.txt : messages d'erreur du routeur (en français)

## Notes techniques
- Aucune ressource externe : tout fonctionne avant connexion, sans walled garden.
- JavaScript ES5 (compatible vieux téléphones), animations désactivées si le
  téléphone demande « réduire les animations ».
- Icônes : Material Design Icons (Apache 2.0), logo WhatsApp : Simple Icons (CC0).
