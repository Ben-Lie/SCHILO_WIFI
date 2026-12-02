# Affiche A3 — SCHILO WIFI ZONE

Prompt prêt à copier dans Nano Banana (Gemini Image). Deux versions : affiche complète
et fond seul (recommandé pour un texte parfait).

---

## 1. PROMPT PRINCIPAL — affiche complète (copier tel quel)

```
Create a print-ready A3 portrait poster (aspect ratio 1:1.414, 297 x 420 mm) advertising
public WiFi access for a local hotspot business. Flat modern graphic design, high contrast,
legible from 5 meters away, print-quality, CMYK-safe colors, no photography, no 3D render.

BRAND COLORS (use exactly):
- Deep green background gradient: #0F6B4F at top to #0A5138 at bottom
- Bright accent green: #18A37B
- Soft mint highlight: #7EE0B8
- Warm gold accent: #F0A832 (used only for the price badge)
- Cream white text: #FFFFFF and #F4FBF8

LAYOUT, top to bottom (be precise with proportions):

1) TOP 12% — Header band
   Centered white WiFi signal icon (three concentric arcs plus a dot, thick strokes,
   built from simple geometric shapes). To its right, the brand name in bold uppercase
   sans-serif with wide letter-spacing:
   "SCHILO WIFI ZONE"
   Below it, small uppercase tracking-wide text:
   "ZONE WIFI PUBLIQUE"

2) NEXT 26% — Hero headline block
   Huge bold headline, 3 lines, tight leading, white:
   "WIFI
    DISPONIBLE
    ICI"
   Under the headline, a mint pill-shaped badge with dark green text:
   "Internet haut débit"

3) NEXT 34% — Price card
   A large cream-white rounded rectangle (corner radius ~28px equivalent) floating on the
   green background with a soft dark green drop shadow. Inside, a 3-column price table with
   thin light-gray separator lines. Column headers in small uppercase gray:
   "FORFAIT" | "VALIDITÉ" | "PRIX"
   Then exactly these five rows, left-aligned, bold dark green values, prices right-aligned:
   "4 H"        "24 heures"    "100 CFA"
   "24 H"       "48 heures"    "200 CFA"
   "72 H"       "1 semaine"    "500 CFA"
   "1 Semaine"  "2 semaines"   "1 000 CFA"
   "1 Mois"     "2 mois"       "3 000 CFA"
   The "72 H" row is highlighted: pale mint background strip, a gold rounded badge on its
   right edge reading "POPULAIRE" in small dark brown uppercase letters, and the price
   "500 CFA" slightly larger than the others.

4) NEXT 14% — Call to action
   A solid bright green (#18A37B) rounded button-like bar, full content width, with white
   bold text centered:
   "Demandez votre ticket à l'accueil"

5) BOTTOM 14% — Contact footer
   Darker green band (#0A5138). Two phone icons with numbers in bold white, side by side:
   "+229 01 55 75 14 26"   and   "+229 01 92 20 76 45"
   Below them, small mint text centered:
   "Connectez-vous en 30 secondes"

DECORATION (subtle, never behind text):
- Faint oversized WiFi arcs radiating from the top-right corner, 4% opacity white
- Thin dotted grid pattern at 6% opacity across the green background
- A few soft glowing mint dots scattered in the empty green areas
- One thin horizontal bright green line separating the header from the hero

TYPOGRAPHY RULES:
- One single geometric sans-serif family throughout (like Inter, Poppins or Montserrat)
- Strong weight hierarchy: headline 900, brand 800, prices 800, body 500, labels 600
- All text perfectly centered or perfectly aligned to a 12-column grid, generous margins
  (about 8% of the width on each side)
- French accents must be correct: "VALIDITÉ", "à l'accueil", "haut débit"

CRITICAL TEXT ACCURACY:
Render every text string exactly as written above, correctly spelled, in French, with no
extra words, no invented text, no lorem ipsum, no fake characters, no misspellings.
If a string cannot fit, reduce its font size, never abbreviate or alter it.
Do not add any logo, watermark, signature, QR code, website URL or social handle.

MOOD: trustworthy, energetic, affordable, local, professional telecom brand.
```

---

## 2. PROMPT ALTERNATIF — fond seul (texte ajouté après coup)

C'est la voie fiable : les modèles d'image ratent souvent les longues listes de prix.
Générer l'art, puis poser le texte dans Canva / Illustrator / Photopea.

```
Create a print-ready A3 portrait poster BACKGROUND (aspect ratio 1:1.414) for a public
WiFi hotspot brand. No text at all, no letters, no numbers, no words anywhere.

Deep green gradient background (#0F6B4F top to #0A5138 bottom) with:
- A very large, elegant white WiFi signal icon (three concentric arcs and a dot) at 8%
  opacity, oversized and cropped, bleeding off the top-right corner
- Concentric ring outlines radiating from that corner, 3% white opacity
- A fine dotted grid texture at 6% white opacity over the whole surface
- A soft mint radial glow (#7EE0B8) in the lower-left area at 15% opacity
- A few tiny glowing mint particles scattered in the empty areas

Leave the middle 45% of the poster as a large clean empty area with a subtle lighter green
panel shape (rounded rectangle, very low contrast) reserved for a price table that will be
added later. Leave the bottom 15% slightly darker for a contact strip.

Flat vector poster design, modern telecom branding, high contrast, print quality, CMYK-safe,
no photography, no 3D, no text, no watermark, no logo.
```

---

## 3. Conseils de production

- **Résolution** : Nano Banana sort ~1024–2048 px. Pour du A3 à 300 dpi il faut
  3508 × 4961 px. Générer, puis upscaler (Gemini « Upscale », ou upscayl / Topaz).
  Un A3 imprimé à 150 dpi reste acceptable à distance de lecture.
- **Texte** : générer 3–4 variantes, garder celle dont les chiffres sont exacts. Vérifier
  chaque prix un par un — les modèles inversent volontiers 500 et 1 000.
- **QR code** : ne jamais le faire générer par un modèle d'image, il serait illisible.
  Ajouter un vrai QR (vers votre page de paiement ou un numéro WhatsApp) dans Canva.
- **Impression** : demander du 170–250 g/m² mat, pelliculage mat si l'affiche va dehors.
  Exporter en PDF/X-4, fonds perdus 3 mm.
- **Cohérence** : reprendre exactement #0F6B4F, #0A5138, #18A37B et les mêmes libellés de
  forfaits que le portail captif, pour que l'affiche et l'écran de connexion se ressemblent.

## 4. Contenu exact à imprimer

| Forfait | Validité | Prix |
|---|---|---|
| 4 H | 24 heures | 100 CFA |
| 24 H | 48 heures | 200 CFA |
| **72 H** | **1 semaine** | **500 CFA** |
| 1 Semaine | 2 semaines | 1 000 CFA |
| 1 Mois | 2 mois | 3 000 CFA |

Contacts : +229 01 55 75 14 26 · +229 01 92 20 76 45
