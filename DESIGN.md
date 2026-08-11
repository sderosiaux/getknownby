# KnownBy — Design System

Identité : **« le rapport d'analyste vivant »**. Un dossier d'intelligence de marché imprimé sur papier ivoire, traversé par un graphe d'influence qui se dessine sous vos yeux. Éditorial (FT/Economist) dans la typographie et les filets, vivant (motion, constellation) dans l'exécution.

Audience : Head of Marketing / CMO / fondateurs. L'impression compte — le wow vient de la précision et du motion, jamais du clinquant.

## Direction

- **Base éditoriale** : fond ivoire, encre chaude, serif display, filets fins, petites capitales, folios de section (01, 02, …).
- **Signature graphique** : la *constellation de trust* — nœuds et arêtes SVG fins qui traversent le hero, la section Influence Graph et le footer. Jamais dense, jamais décorative-gratuite : elle illustre littéralement le produit (Person × Topic × Company).
- **Accent unique** : orange brûlé (ember). Réservé aux CTA, surlignages, nœuds actifs du graphe. Tout le reste est encre/ivoire.
- **Interdits** (spec) : stock photos, imagerie lifestyle, gradients Instagram, clichés creator economy, dark theme.

## Couleurs

| Token | Valeur | Usage |
|---|---|---|
| `paper` | `#FBF9F4` | fond de page |
| `paper-deep` | `#F4EFE6` | surfaces alternées, bandeaux |
| `card` | `#FFFDF8` | cartes (bordure hairline, pas d'ombre lourde) |
| `ink` | `#1B1917` | texte, titres, boutons primaires |
| `ink-soft` | `#565049` | corps de texte secondaire |
| `ink-faint` | `#918A7E` | légendes, microcopy |
| `line` | `#E7E1D4` | filets, bordures |
| `line-strong` | `#CFC6B2` | filets appuyés (têtes de section) |
| `ember` | `#C4501B` | CTA, liens, nœuds actifs |
| `ember-deep` | `#A23F12` | hover CTA |
| `ember-wash` | `#F8E7DA` | surlignage, ::selection, badges |

Règle : l'ember couvre < 5 % de la page. C'est ce qui le rend précieux.

## Typographie

| Rôle | Fonte | Usage |
|---|---|---|
| Display | **Bricolage Grotesque** (variable, weight 700, tracking -0.02em) | H1/H2/H3, chiffres clés, citations. Emphase = mot en ember, jamais d'italique. |
| Corps | **Instrument Sans** | paragraphes, UI, formulaires |
| Data | **Spline Sans Mono** | labels du graphe, scores, tags `DEMO DATA`, folios, petites caps techniques |

NOTE (2026-08-11) : Fraunces abandonnée — le serif à italiques ember est devenu
le cliché des landings générées par IA. La grotesque lourde à ink traps porte
l'identité seule.

- Labels : mono, uppercase, `letter-spacing: 0.14em`, 11–12 px, couleur `ink-faint` ou `ember`.
- H1 hero : Fraunces ~clamp(2.75rem → 5rem), `font-weight` 380, `opsz` élevé, interlignage serré (1.02).
- Hiérarchie éditoriale : folio mono `01 — Problem` + filet au-dessus de chaque section.

## Motion

Principe : **une orchestration de chargement soignée + des reveals au scroll**, pas des micro-animations dispersées.

- Chargement hero : stagger (descriptor → headline ligne à ligne → form → demo) en fade + translateY 12px, ease `cubic-bezier(0.22,1,0.36,1)`, 600 ms.
- Constellation : arêtes tracées en `stroke-dashoffset`, nœuds ember qui pulsent doucement (4 s, décalés).
- Scroll : `IntersectionObserver` → `.revealed` (opacity/translate), délais en cascade via `--reveal-delay`.
- Search demo : submit → état « scanning » bref (barre qui balaie) → résultats en stagger.
- Hover : cartes lift 2px + bordure qui fonce ; liens avec soulignement ember qui se dessine.
- `prefers-reduced-motion` : tout est neutralisé (opacité seule, aucune translation ni tracé).

## Interdits d'exécution

- Pas d'ombre portée diffuse « SaaS 2020 » — profondeur par hairlines + surfaces.
- Pas de coins très arrondis : radius 2–6 px max (objet imprimé, pas jouet).
- Pas de bleu. Pas de violet. Pas de gradient multicolore.
- Jamais deux accents en concurrence dans un même écran.
