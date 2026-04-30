# Analyse complète de la Homepage BUT.fr

> Date d'analyse : 24 avril 2026
> URL : https://www.but.fr/
> Méthode : Chrome DevTools MCP (snapshot a11y + JS inspection)

---

## Ordre d'apparition des zones (de haut en bas)

| # | Zone | Classe CSS | Hauteur (px) | Position Y (px) |
|---|---|---|---|---|
| 1 | Bandeau pre-header (carousel) | `header > carousel` | ~40 | 0 |
| 2 | Header (logo, recherche, panier, menu) | `header` | ~150 | 0 |
| 3 | Catégories icônes principales | `hp__category-icons` | 118 | 170 |
| 4 | Bento 5 blocs promos | `hp__crea-bento` / `bento` | 676 | 288 |
| 5 | Services (pictos) | `hp__services` | 345 | 994 |
| 6 | Catégories secondaires | `hp__secondCategories` | 193 | 1384 |
| 7 | Bannière tendance (full-width) | `hp__Tendency` | 521 | 1602 |
| 8 | MEA Trade (3 visuels) | `hp__mea` | 556 | 2122 |
| 9 | Top produits du moment (reco) | `hp__topMoment` | 420 | 2709 |
| 10 | Actualités (3 cartes) | `hp__TrendingTopics` | 390 | 3243 |
| 11 | Logos marques partenaires | `footer > carousel` | ~100 | footer |
| 12 | Newsletter | `footer` | ~60 | footer |
| 13 | Réseaux sociaux | `footer` | ~40 | footer |
| 14 | Texte SEO | `footer-seo` | 44 | 4178 |

**Hauteur totale de la page : ~4266px**

---

## 1. Bandeau Pre-Header

- **Type** : Carousel horizontal auto-défilant
- **Slides** : 2
- **Contenu** : Texte promo cliquable (lien vers PDF ou page promo)
- **Exemple** : _"Paiement en 5x sans frais* dès 80€ – à retrouver en magasin"_
- **Content type CS** : `bandeau_pre_bento` (global field — couleur de fond + texte rich text)
- **Note** : Ce bandeau est intégré comme global field dans `hero_banner` et `bento_3`, pas en tant que content type autonome. Il s'affiche au-dessus du contenu principal.

---

## 2. Catégories Icônes Principales

- **Classe CSS** : `hp__category-icons`
- **Disposition** : 6 icônes rondes en ligne horizontale
- **Chaque item** :
  - Image ronde (100×100 WebP)
  - Label texte sous l'image (heading h6)
  - Lien cliquable vers la catégorie

| Icône | Label | URL cible |
|---|---|---|
| ![](100x100) | Électro cuisine | /themes/relance-electro-tv-son/ |
| ![](100x100) | Canapé | /mobilier/canape-fauteuil/canape/ |
| ![](100x100) | Matelas | /chambre-literie/matelas/ |
| ![](100x100) | Armoire | /chambre-literie/chambre-adulte/armoire/ |
| ![](100x100) | Lit | /chambre-literie/chambre-adulte/lit/ |
| ![](100x100) | Luminaire | /decoration/luminaire/ |

- **Content type CS** : `categories`
  - `categorie_item` (group, multiple, min: 6)
    - `image` (global field → `image`)
    - `texte` (text)
    - `highlight` (boolean)
  - `couleur_de_fond` (extension color picker)

---

## 3. Bento 5 Blocs Promos

- **Classe CSS** : `hp__crea-bento` > `bento`
- **Hauteur totale** : 676px
- **Layout grille** :

```
┌────────────────────┬────────────┬──────────────────────┐
│                    │  block-2   │                      │
│     block-1        │  220×329   │                      │
│   (grand gauche)   ├────────────┤      block-4         │
│     680×673        │  block-3   │   (grand droite)     │
│                    │  220×329   │      450×673          │
├────────────────────┴────────────┤                      │
│         block-5 (bas)           │                      │
│         450×336                 │                      │
└─────────────────────────────────┴──────────────────────┘
```

| Bloc | Dimensions | Alt text | Lien |
|---|---|---|---|
| block-1 (grand gauche) | 680×673 | "Jusqu'à -50%*" | /themes/nos-offres-du-moment/ |
| block-2 (petit haut centre) | 220×329 | "-10%* pour l'achat d'un matelas + un accessoire literie" | /themes/french-days/ |
| block-3 (petit bas centre) | 220×329 | "Ultra promo jusqu'à -30%" | /themes/home-collection-toute-la-selection/ |
| block-4 (grand droite) | 450×673 | "DREAMEA Matelas ressorts 160x200 cm COMPLICE" | /produits/2099901544216/ |
| block-5 (bas droite) | 450×336 | "-40% sur toutes les cuisines*" | but-cuisines.fr |

- **Images hébergées sur** : `mea.but.fr/DESKTOP/HP/BENTO_*/`
- **Format** : WebP
- **Nommage des images** : `BENTO1-FRENCHDAYS-1089x1077-DESKTOP-GENERIQUE.webp`
- **Content type CS** : `bento_5`
  - `bento` (group, multiple, min: 5, max: 5)
    - `media` (global field → `media` : image desktop + mobile, auto_play, dimensions, lien)

---

## 4. Services (Pictos)

- **Classe CSS** : `hp__services`
- **Titre** : "Nos services"
- **Disposition** : 6 pictos en ligne avec icône SVG + label
- **Hauteur** : 345px (inclut espacement)

| # | Icône | Label |
|---|---|---|
| 1 | SVG | Paiement |
| 2 | SVG | Retrait |
| 3 | SVG | Livraison |
| 4 | SVG | Conseils |
| 5 | SVG | Reprise |
| 6 | SVG | Retour |

- **Content type CS** : `pictos`
  - `titre` (text — "Titre Ligne 1")
  - `titre_ligne_2` (text)
  - `description` (rich text)
  - `aplat_de_fond` (extension color picker)
  - `picto_item` (group, multiple, min: 3, max: 6)
    - `titre_picto` (text)
    - `image` (global field → `image`)
    - `legende` (text)
  - `cta` (global field → `cta`)

---

## 5. Catégories Secondaires

- **Classe CSS** : `hp__secondCategories`
- **Titre** : "Spécial cuisine"
- **Disposition** : Identique aux catégories principales (6 icônes rondes)
- **Hauteur** : 193px

| Icône | Label |
|---|---|
| ![](100x100) | Four |
| ![](100x100) | Réfrigérateur |
| ![](100x100) | Lave-vaisselle |
| ![](100x100) | Hotte |
| ![](100x100) | Meuble |
| ![](100x100) | Petit électro |

- **Content type CS** : `categories` (même CT, deuxième instance)
- **Note** : Le composant `categories` peut être réutilisé plusieurs fois sur la même page avec des données différentes.

---

## 6. Bannière Tendance (Full-Width)

- **Classe CSS** : `hp__Tendency`
- **Dimensions** : 1600×521 (full-width)
- **Contenu** : 1 image cliquable plein écran
- **Image** : `mea.but.fr/DESKTOP/HP/TENDANCE/CENTER/...TENDANCE-1700x550-DESKTOP-JARDIN.webp`
- **Alt** : "Spécial mobilier jardin"
- **Lien** : /themes/amenagez-votre-exterieur/

- **Content type CS** : `banniere`
  - `visuels` (group, multiple, min: 1, max: 2)
    - `visuel` (global field → `image` : desktop + mobile, dimensions, alt, lien)
- **Note** : Ici 1 seul visuel est utilisé. Le max de 2 permet d'afficher 2 bannières côte à côte.

---

## 7. MEA Trade — "En ce moment sur But"

- **Classe CSS** : `hp__mea`
- **Titre** : "En ce moment sur But"
- **Hauteur** : 556px
- **Disposition** : 3 cartes visuelles (1 grande gauche + 2 moyennes droite)

```
┌──────────────────────┬──────────────────┐
│                      │   Carte 2        │
│      Carte 1         │   463×487        │
│    (grande gauche)   ├──────────────────┤
│      633×487         │   Carte 3        │
│                      │   463×487        │
└──────────────────────┴──────────────────┘
```

| Carte | Dimensions | Alt | Format | Lien |
|---|---|---|---|---|
| 1 (grande) | 633×487 | "Spécial Lave-linge & Sèche-linge" | WebP | /themes/relance-toute-la-selection/ |
| 2 (moyenne) | 463×487 | "Promos Imbattables !" | **GIF animé** | /themes/selection-mkp/ |
| 3 (moyenne) | 463×487 | "LG Téléviseur OLED AI 55'' 4K" | WebP | /produits/8806096360576/ |

- **Images hébergées sur** : `mea.but.fr/DESKTOP/HP/TRADE_*/`
- **Nommage** : `TRADE1-S16-lavelinge-DESKTOP-650x500.webp`
- **Content type CS** : `trade`
  - `titre_ligne_1_bloc` (text)
  - `titre_ligne_2_bloc` (text)
  - `visuels` (group, multiple, min: 3, max: 3)
    - `visuel` (global field → `media` : image desktop + mobile, dimensions, lien, auto_play, alt, image de couverture)
- **Note** : La carte 2 utilise un GIF animé — le global field `media` supporte tous les formats de fichier.

---

## 8. Top Produits du Moment (Reco/Octipas)

- **Classe CSS** : `hp__topMoment`
- **Titre** : "Top produits du moment"
- **Hauteur** : 420px
- **Type** : Carrousel horizontal de fiches produit
- **Produits affichés** : 8 visibles, 83 chargés au total (scroll horizontal)
- **Taille carte produit** : 228×202 (image)

### Structure d'une fiche produit :
```
┌─────────────────┐
│    [Image]      │
│   228×202       │
├─────────────────┤
│ Titre produit   │
│ Prix barré      │
│ Prix actuel     │
│ -XX%            │
│ Vendu par...    │
└─────────────────┘
```

| Classes internes | Rôle |
|---|---|
| `pushProduct pushProduct-slider` | Conteneur slider |
| `products` | Grille produits |
| `products__product` | Carte produit |
| `products__product__infos__overview-title` | Titre |
| `products__product__infos__overview__prices-price` | Prix |
| `products__product__infos__overview__prices-stroke` | Prix barré |
| `products__product__infos__overview__prices-percent` | Remise % |
| `products__product__infos-soldBy` | Vendeur |

**Exemples de produits** :
- Canapé d'angle convertible OZ velours côtelé kaki
- Table basse NOLA Imitation chêne et noir
- Lave-linge hublot FAR LF510L23W G
- Téléviseur MiniLED 65'' SAMSUNG

- **Content type CS** : `reco`
  - `titre_ligne_2` (text)
  - `id_bloc_octipas` (text) — identifiant du widget de recommandation
- **Note** : Ce bloc est rendu par un script externe (Octipas/moteur de reco). Contentstack ne fournit que le titre et l'ID du bloc. Le front injecte un `<div id="...">` et le script externe le peuple.

---

## 9. Actualités — "Nos actualités"

- **Classe CSS** : `hp__TrendingTopics`
- **Titre** : "Nos actualités"
- **Hauteur** : 390px
- **Disposition** : 3 cartes horizontales

| # | Titre | Description | Image de fond (CSS bg) | Lien |
|---|---|---|---|---|
| 1 | Location Longue Durée | 1er loyer offert* | `media.but.fr/.../LLD.webp` | /Services/location-longue-duree |
| 2 | Guide cuisine | Retrouvez 118 pages d'inspiration pour votre futur projet | `media.but.fr/.../cuisine.webp` | guide-cuisine.but-cuisines.fr |
| 3 | Catalogues | Découvrez tous nos catalogues du moment | `media.but.fr/.../catalogue.webp` | /actualites/les-catalogues-but |

### Structure CSS d'une carte :
```
┌─────────────────────────┐
│  [Image de fond CSS]    │  ← class="card__image card__image--fidelity"
│                         │
│  Titre                  │
│  Description            │
└─────────────────────────┘
```

- **Content type CS** : **N'existe pas** — à créer
- **Proposition `actualites`** :
  - `title` (text, unique, required)
  - `titre_ligne_1` (text)
  - `titre_ligne_2` (text)
  - `actualite_item` (group, multiple, min: 2, max: 4)
    - `titre` (text, required)
    - `description` (rich text)
    - `image` (global field → `image`, required)
    - `lien` (link, required)
  - **Catégorie modular block** : `cartes_navigation` ou nouvelle catégorie

---

## 10. Logos Marques Partenaires

- **Position** : Footer (carousel)
- **Titre** : "Nos marques partenaires"
- **Type** : Slider horizontal avec boutons Précédent/Suivant
- **Nombre de logos** : 20

| # | Marque | Image |
|---|---|---|
| 1 | Bosch | `media.but.fr/.../Footer/bosch.png` |
| 2 | Beko | `media.but.fr/.../Footer/beko.png` |
| 3 | Brandt | `media.but.fr/.../Footer/brandt.png` |
| 4 | Calor | `media.but.fr/.../Footer/calor.png` |
| 5 | Candy | `media.but.fr/.../Footer/candy.png` |
| 6 | Dyson | `media.but.fr/.../Footer/dyson.png` |
| 7 | Electrolux | `media.but.fr/.../Footer/electrolux.png` |
| 8 | Haier | `media.but.fr/.../Footer/haier.png` |
| 9 | Hotpoint | `media.but.fr/.../Footer/hotpoint.png` |
| 10 | Indesit | `media.but.fr/.../Footer/indesit.png` |
| 11 | iRobot | `media.but.fr/.../Footer/irobot.png` |
| 12 | LG | `media.but.fr/.../Footer/lg.png` |
| 13 | Moulinex | `media.but.fr/.../Footer/moulinex.png` |
| 14 | Philips | `media.but.fr/.../Footer/philips.png` |
| 15 | Rowenta | `media.but.fr/.../Footer/rowenta.png` |
| 16 | Samsung | `media.but.fr/.../Footer/samsung.png` |
| 17 | Smeg | `media.but.fr/.../Footer/smeg.png` |
| 18 | TCL | `media.but.fr/.../Footer/tcl.png` |
| 19 | Tefal | `media.but.fr/.../Footer/tefal.png` |
| 20 | Whirlpool | `media.but.fr/.../Footer/whirlpool.png` |

- **Content type CS** : `logos`
  - `titre_ligne_2` (text)
  - `description` (rich text)
  - `logo_item` (group, multiple, min: 3)
    - `photo` (global field → `image`)

---

## 11. Newsletter

- **Position** : Footer
- **Titre** : "Inscrivez-vous à notre Newsletter"
- **Sous-texte** : "10€ OFFERTS lors de votre prochain achat"
- **Champs** : Input email + bouton "S'inscrire"
- **Content type CS** : **Aucun** — composant statique/hard-codé côté Next.js

---

## 12. Réseaux Sociaux

- **Position** : Footer
- **Titre** : "Suivez-nous sur les réseaux !"
- **Liens** : Instagram, TikTok, Facebook, Pinterest, Twitter
- **Content type CS** : **Aucun** — statique

---

## 13. Texte SEO

- **Classe CSS** : `footer-seo`
- **Contenu** : _"Achat Meubles, Electroménager, TV Son et High Tech, Matelas et sommiers, Cuisine équipée et Décoration. Commandez vos meubles, votre cuisine, votre matelas ou votre canapé pas cher sur But.fr votre magasin spécialiste de l'équipement et de la décoration de maison et appartement..."_
- **Section extensible** : bouton "À propos" (expandable)
- **Content type CS** : `seo_hp`
  - `titre` (rich text — bold)
  - `description` (rich text — advanced)

---

## Récapitulatif : Mapping Composants HP → Content Types

| # | Composant HP | Content Type CS | Catégorie Modular Block | Statut |
|---|---|---|---|---|
| 1 | Bandeau pre-header | `bandeau_pre_bento` (GF) | Intégré dans hero_banner/bento_3 | ✅ Existe |
| 2 | Catégories icônes | `categories` | `cartes_navigation` | ✅ Existe |
| 3 | Bento 5 promos | `bento_5` | `bento_hp` | ✅ Existe |
| 4 | Services pictos | `pictos` | `marques_services` | ✅ Existe |
| 5 | Catégories secondaires | `categories` (2ème instance) | `cartes_navigation` | ✅ Existe |
| 6 | Bannière tendance | `banniere` | `media_visuels` | ✅ Existe |
| 7 | MEA Trade | `trade` | `bento_hp` | ✅ Existe |
| 8 | Top produits (reco) | `reco` | `reco_blocs_externes` | ✅ Existe |
| 9 | Actualités | **`actualites`** | à déterminer | ❌ A créer |
| 10 | Logos marques | `logos` | `marques_services` | ✅ Existe |
| 11 | Newsletter | Statique | — | ⚪ Hard-codé |
| 12 | Réseaux sociaux | Statique | — | ⚪ Hard-codé |
| 13 | Texte SEO | `seo_hp` | `texte_editorial` | ✅ Existe |

---

## Composants non visibles le jour de l'analyse mais prévus

Ces composants font partie du design system BUT mais ne sont pas affichés sur la HP au moment de l'analyse (24/04/2026). Ils sont activés selon les opérations commerciales :

| Composant | Content Type CS | Quand utilisé |
|---|---|---|
| Hero Banner | `hero_banner` | Grands événements (soldes, Black Friday) |
| Bento 7 | `bento_7` | Variante 7 blocs |
| Bento 3 | `bento_3` | Variante 3 blocs |
| Sélection | `selection` | Mise en avant produit sélectionné |
| Selection + Trade | `selection_trade` | Combo sélection + trade |
| Inspiration | `inspiration` | 4 visuels ambiance |
| Univers | `univers` | Univers produits (5+ items) |
| Colonnes | `colonnes` | Contenu texte en colonnes |
| Octipas | `octipas` | Bloc reco externe Octipas |
| Shop the Look | `shop_the_look` | Image ambiance + produits tagués |
| Veasybl Produits | `veasybl_produits` | Reco produits Veasybl |
| Veasybl Bannière | `veasybl_banniere` | Bannière Veasybl |

---

## Informations techniques relevées

### Hébergement des images
- **Images produit/promo** : `mea.but.fr/DESKTOP/HP/` (CDN dédié)
- **Images catégories/footer** : `media.but.fr/Sources/` (CDN principal)
- **Nommage** : `{NOM}-{SEMAINE}-{DESCRIPTION}-{DIMENSIONS}-DESKTOP.webp`
- **Formats** : WebP principalement, GIF pour les animations, PNG pour les logos

### Convention de nommage des images MEA
```
mea.but.fr/DESKTOP/HP/{ZONE}/{POSITION}/{TIMESTAMP}{NOM}.webp
```
Exemples :
- `BENTO_UN/LEFT/` → Bento bloc 1 position gauche
- `TRADE_UN/LEFT/` → Trade carte 1 position gauche
- `TENDANCE/CENTER/` → Bannière tendance centrée

### Tracking (xtatc)
Chaque lien porte un paramètre `xtatc` pour le tracking :
```
?xtatc={CAMPAGNE}|{DATE}|{POSITION}
```
Exemples :
- `xtatc=FRENCH_DAYS_50|2026-04-24|DESKTOP_BENTO_1`
- `xtatc=Lave_Seche_S16|2026-04-14|DESKTOP_TRADE_1`
- `xtatc=Bosch||BrandLogos`

### Responsive
- Le site utilise des URLs d'images distinctes pour desktop et mobile
- Les images sont servies en WebP avec fallback
- La grille bento se réorganise sur mobile (empilement vertical)

### Lazy loading
- Le contenu sous le fold est chargé en lazy loading (scroll-triggered)
- Les zones `hp__mea`, `hp__topMoment`, `hp__TrendingTopics` se chargent au scroll

### Carrousels
- **Pre-header** : auto-défilant (roledescription="carousel")
- **Logos** : slider avec boutons Prev/Next (Swiper-like)
- **Top produits** : scroll horizontal natif (pas de Swiper)
