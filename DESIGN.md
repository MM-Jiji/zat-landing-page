# Design System — ZAT.Sourcing

**Signature :** *Turkey – Africa Business Bridge*
**Domaines d'expertise :** Sourcing architectural & construction, automobile, négoce international et exportation multi-marchandises.
**Direction Artistique :** Sobriété institutionnelle, rigueur industrielle et polyvalence B2B ou B2C. L'identité visuelle est conçue pour rester pérenne et cohérente, qu'elle encadre des matériaux de construction, des véhicules ou de futures gammes de marchandises.

## 1. Palette de Couleurs (Extrait strict des éléments graphiques)

La charte graphique repose exclusivement sur les teintes de l'habillage visuel (fonds, typographies, filets et boutons d'action), à l'exclusion stricte des couleurs issues des photographies (meubles, décors, véhicules ou bâtiments).

### Couleurs Principales (Brand Colors)

| Rôle | Nom | Code HEX | RVB | Usage recommandé | 
| ----- | ----- | ----- | ----- | ----- | 
| **Primaire (Identité)** | **Vert Forêt Profond** (*Deep Forest*) | `#12352C` | `rgb(18, 53, 44)` | Arrière-plan principal des supports sombres, en-têtes de catalogue, pieds de page, texte principal sur fond clair ou doré. | 
| **Secondaire (Accent)** | **Or Sable** (*Warm Sand Gold*) | `#C4A265` | `rgb(196, 162, 101)` | Mots-clés d'emphase, boutons d'action (CTA), filets de séparation, encadrements de visuels, puces, préfixe du logo (`ZAT.`). | 

### Couleurs Neutres & Surfaces (Inspirées du Catalogue)

| Rôle | Nom | Code HEX | RVB | Usage recommandé | 
| ----- | ----- | ----- | ----- | ----- | 
| **Neutre Clair (Surface)** | **Blanc Cassé** (*Off-White / Alabaster*) | `#F4F4F2` | `rgb(244, 244, 242)` | Arrière-plan des pages de catalogue (mode clair), titres principaux sur fond vert, suffixe du logo (`SOURCING`). | 
| **Neutre Pur** | **Blanc Pur** (*Pure White*) | `#FFFFFF` | `rgb(255, 255, 255)` | Cartes produits sur fond clair, zones de fiches techniques, contrastes élevés. | 
| **Neutre Sombre (Accent UI)** | **Anthracite Profond** (*Charcoal*) | `#1C1E1D` | `rgb(28, 30, 29)` | Cartes de contact haute visibilité (ex. carte de visite / QR code), textes techniques secondaires. | 

## 2. Règles d'Association & Contrastes

Afin d'assurer une unité visuelle sur l'ensemble des pôles d'activité (Construction, Automobile, Export) :

* **Mode Sombre (Affiches, Bannières, Hero Web) :**

  * Fond : **Vert Forêt Profond (`#12352C`)**.

  * Texte courant et titres : **Blanc Cassé (`#F4F4F2`)**.

  * Mise en valeur et bordures : **Or Sable (`#C4A265`)**.

* **Mode Clair (Catalogues Produits, Fiches Techniques, Devis) :**

  * Fond de page : **Blanc Cassé (`#F4F4F2`)** avec encarts **Blanc Pur (`#FFFFFF`)**.

  * Titres et textes techniques : **Vert Forêt Profond (`#12352C`)**.

  * Repères visuels (numéros de page, catégories, filets) : **Or Sable (`#C4A265`)**.

* **Boutons & Appels à l'Action (CTA) :**

  * Fond : **Or Sable (`#C4A265`)**.

  * Texte et icônes : **Vert Forêt Profond (`#12352C`)** exclusivement (interdiction d'utiliser du texte blanc sur fond doré).

## 3. Typographie

L'identité combine la stature d'une police à empattement (Serif) pour l'impact éditorial et la précision d'une police linéaire (Sans-Serif) pour la lisibilité technique et commerciale.

### Familles de Polices

1. **Titres & Accroches (Display / Serif) :** *Playfair Display* ou *Lora* (Graisse : Bold 700).

   * *Usage :* Titres principaux des campagnes et couvertures de catalogues (ex. : *"De la Turquie à votre chantier."*, *"Product Catalogue"*). Permet d'alterner le Blanc Cassé et l'Or Sable au sein d'un même titre.

2. **Identité, Fiches Techniques & UI (Sans-Serif) :** *Montserrat* ou *Inter* (Graisses : Regular 400, Medium 500, SemiBold 600, Bold 700).

   * *Usage :* Logo (`ZAT.` en Bold Or Sable + `SOURCING` en Bold Blanc Cassé ou Vert Forêt), sur-titres de catégories en majuscules espacées (`letter-spacing: 0.12em`), spécifications techniques (dimensions, motorisations, logistique) et boutons.

### Échelle Typographique

* **H1 (Hero / Couverture) :** `48px` (3rem) — Line-height `1.15` — Serif Bold.

* **H2 (Titre de Section / Pôle d'activité) :** `32px` (2rem) — Line-height `1.25` — Serif Bold.

* **H3 (Nom de Produit / Véhicule / Modèle) :** `20px` (1.25rem) — Line-height `1.4` — Sans-Serif Bold.

* **Sur-titre / Catégorie (Eyebrow) :** `12px` (0.75rem) — Sans-Serif SemiBold, `UPPERCASE`, `letter-spacing: 0.12em`, couleur **Or Sable (`#C4A265`)**.

* **Body (Descriptifs & Spécifications) :** `16px` (1rem) — Line-height `1.6` — Sans-Serif Regular/Medium.

## 4. Architecture Modulaire & Composants UI

Le système est conçu pour accueillir aussi bien du matériel architectural que des véhicules ou de futures marchandises sans modifier la charte graphique.

### Cartes Produits & Marchandises (Grille Catalogue)

* **Conteneur :** Fond `#FFFFFF` ou `#F4F4F2`, angles nets (`border-radius: 0px`) ou très légèrement adoucis (`4px`).

* **Encadrement photo :** Bordure fine de `2px` à `4px` en **Or Sable (`#C4A265`)** pour isoler la photographie du produit de l'arrière-plan graphique.

* **Hiérarchie textuelle :** Sur-titre catégorie en Or Sable -> Nom du modèle en Vert Forêt Bold -> Caractéristiques clés (dimensions, finitions, motorisation, normes ISO) en Vert Forêt Regular.

### Étapes de Processus (Export & Logistique)

* **Icônes :** Ligne fine (`1.5px` à `2px`) en **Vert Forêt Profond (`#12352C`)**.

* **Pastille d'arrière-plan :** Cercle plein avec teinte **Or Sable adoucie** (`rgba(196, 162, 101, 0.25)` ou `#EFE6D5`).

* **Connecteurs :** Flèches horizontales fines en **Or Sable (`#C4A265`)** reliant chaque étape (Sélection -> Cotation -> Contrôle Qualité -> Export -> Livraison).

### Bouton Principal (CTA — WhatsApp / Demande de Devis)

* **Forme :** Pilule (`border-radius: 9999px`).

* **Couleur de fond :** `#C4A265` (Or Sable).

* **Couleur du texte :** `#12352C` (Vert Forêt Profond), graisse Bold (`700`).

* **État au survol (Hover) :** `#D1B27A` avec légère élévation.

### Filets & Séparateurs

* **Séparateur de section :** Ligne pleine largeur de `3px` en **Or Sable (`#C4A265`)** séparant les blocs éditoriaux sombres des galeries visuelles.

* **Listes à puces :** Point circulaire plein (`6px`) en **Or Sable (`#C4A265`)**, texte aligné en **Blanc Cassé (`#F4F4F2`)** sur fond sombre ou **Vert Forêt (`#12352C`)** sur fond clair.

## 5. Tokens CSS (Prêts à l'emploi)

```
:root {
  /* Couleurs Principales */
  --color-brand-forest: #12352C;
  --color-brand-gold: #C4A265;
  --color-brand-gold-soft: rgba(196, 162, 101, 0.25);

  /* Couleurs Neutres */
  --color-surface-offwhite: #F4F4F2;
  --color-surface-white: #FFFFFF;
  --color-surface-charcoal: #1C1E1D;

  /* Typographie */
  --font-serif: 'Playfair Display', Georgia, serif;
  --font-sans: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;

  /* Bordures & Rayons */
  --border-divider: 3px solid #C4A265;
  --border-media-frame: 4px solid #C4A265;
  --radius-pill: 9999px;
  --radius-sharp: 0px;
}

```