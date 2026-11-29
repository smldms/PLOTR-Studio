# PLOTR // Studio

Static browser-side generative studio. No build step. `dist/index.html` loads nine vector engines and the poster compositor.

## Poster edition

- Existing engines, seeds, animation, formats, palettes, favorites and SVG downloads remain available.
- Type Playground: repeated patterns or a single multiline composition, tracking, horizontal scale, line spacing, size, slant and alignment.
- Poster tab: up to six independent multiline vector text blocks, visibility, field participation, color, stroke width, position, alignment, rotation and double-line style.
- Overlay, reserve and repulsion work with all four engines. Emission starts Flow Field paths on sampled letter strokes. Switching to another engine changes emission to repulsion.
- Three starter compositions: Editorial, Emission, Optical. Templates replace current parameters; favorites preserve full state including animation phase.
- A3 portrait/landscape added to square and A4 formats.

## Geometry and exports

Coordinates and SVG physical dimensions are in millimeters. Poster and Type Playground share the original single-line alphabet plus locally bundled Archivo Black, Bebas Neue, Roboto (400), and Space Grotesk (500). Real font outlines preserve Latin accents and case; the original monoline transliterates accents and uppercases text. Unsupported characters fall back to `?`. All artwork exports as contours with no runtime font dependency. The Corps control measures capital height in mm to keep the families visually comparable.

Repulsion uses a sampled distance/force field around actual glyph strokes. Flow integrates this force into line trajectories; other engines displace sampled paths. Reserve clips line fragments around strokes. Field sampling is 2 mm, with glyph samples at most 1.5 mm apart; this is an artistic interaction rather than exact geometric offsetting.

Artwork is clipped to safe margins. Preview and export share the same final path list. Each text block exports to its own labeled SVG layer with its own ink and stroke width; thickness simulates a pen and does not physically vary a plotter nib. Export includes serialized composition metadata. Favorites are local to the browser and old favorites acquire defaults on restoration.

No user-imported fonts, full DTP shaping, automatic word wrapping, PDF export or physical plotter control is implemented. Enter line breaks explicitly. Partial overlap merging is not implemented; cleanup removes matching segments and optimizes travel by a nearest-endpoint heuristic.

## Typography edition

- Independent repeat-mode capital height (1–80 mm) and row count (1–120). Compose mode retains its own size. A fit action sets row count using 1.4 × capital height.
- Legacy favorites without repeat size acquire their former automatic size when opened. Font choice is preserved per poster block and in Type Playground favorites.
- Original fonts and SIL OFL notices are bundled in `dist/fonts`. `scripts/build-font-outlines.py` compiles Latin glyph contours and GPOS kerning pairs; source URLs and source SHA-256 are embedded in `font-data.js`. Rebuild with Python/fontTools. Roboto is instantiated at weight 400 / width 100, Space Grotesk at weight 500.
- Quadratic/cubic outlines are flattened to deterministic polylines with 0.001 capital-height tolerance, then normalized coordinates are rounded to 4 decimal places. Letters are outlined for plotting, not automatically filled. Font previews use the locally hosted TTFs.
- Dense repeated layouts cap at 18,000 characters across all rows and show an explicit notice if truncated. Large exports use spatial buckets before local nearest-endpoint ordering to avoid quadratic full-page routing costs.


## Superformula and Isogrid edition

- **Superformula:** Gielis radial equation with even symmetry (2–16), a/b, n1/n2/n3, 1–90 nested contours, decay, twist, morph, rotation and up to 4 × 5 tiles. Four starting shapes: Corolle, Étoile, Carré souple, Coquille. Animation rotates the composition. The seed does not change an analytic shape with fixed parameters; Happy accident selects new harmonious parameters.
- **Isogrid:** original browser implementation of isometric voxel height fields, with terrain, towers and stepped pyramid modes; 4–22 cells per side, 1–12 levels, occupation, four viewpoints and orientation-dependent hatching. Projected face depth clips hidden line fragments before drawing. The result contains only visible vector segments, without opaque SVG fills masking hidden paths. Isogrid is static; change its seed or use Happy accident to explore.
- Both engines support palettes, favorites, physical page sizes, clipping, SVG cleanup and the poster's overlay/reserve/repulsion. Emission remains specific to Flow Fields. Poster repulsion is applied after visibility clipping and can deliberately distort the isometric structure.
- Dense supershape arrays adapt sampling to approximately 240,000 vertices; extreme exponent combinations are bounded for numerical stability. Detailed isometric cities and optimized exports may take longer than simple compositions.
- Run numerical/export checks with `node tests/geometry.cjs` (Node.js; no packages required).

### Creative references

[SuperformulaSVG by Jason Webb](https://github.com/jasonwebb/SuperformulaSVG) inspired the nested radial exploration, and [isogrid by Frederik Vanhoutte / wblut](https://github.com/wblut/isogrid) inspired the isometric exploration. Both referenced projects target Processing. `dist/geometry-engines.js` is an original JavaScript implementation for PLOTR, not a bundled copy or complete port of either library. The isometric engine uses height fields; it does not implement the full original library's arbitrary voxel operations.


## Multi-scale cubes

Isogrid now opens in **Cubes multi-échelles** mode. Recursive octree subdivision creates disjoint cubes of genuinely different widths, depths and heights. Up to three size levels (1:2:4), subdivision probability, occupancy, cube spacing and 1–3 vertical modules control fragmented volumes and towers. At 0% subdivision the large leaves remain; at 100% all leaves have the smallest size. Occupancy removes entire leaves to create cavities. Occlusion is computed on the resulting faces before SVG export. Favorites retain all settings. Existing terrain/city/steps favorites keep their original construction.

Isogrid framing offers **Structure entière** and **Remplir la zone**. Fill fits the printable rectangle inside the projected convex hull, then clips geometry to the margins. It preserves isometric proportions, with 50–250% zoom and horizontal/vertical pan. Geometric cavities remain empty. Terrain/city/steps keep a fixed world footprint independent of cell count and height. Vertical face courses follow cell spacing, with a partial course at the top where necessary. Increasing grid density no longer flattens the relief.

## Exploration étendue (v6 ; les réglages image ont depuis été regroupés dans IMAGE)

- **Optical** : horizontales/verticales, plis angulaires, protection contre le croisement des lignes (hors anneaux et déformations Affiche).
- **Superformula** : zoom 25–300 %, avec découpe aux marges.
- **Trames modulaires** : cercles décentrés, éventails, carrés tournoyants, méandres et circuits ; grille, rotation et variation déterministes .
- **Rubans** : organiques ou angulaires, superposition avec suppression géométrique des portions cachées. Aucun aplat blanc de masquage.
- **Type Playground** : motifs découpés dans les contours des lettres (contreformes préservées), échos de distance autour du texte, préréglages « Lettres matières » et « Texte & échos ». Les polices épaisses et grands corps donnent les motifs les plus lisibles.
- **Affiche** : matière typographique par bloc, motif et taille des modules réglables.

Les images importées restent locales. Les échos sont des contours de distance échantillonnés à 1,1 mm, et non une reproduction exacte des affiches de référence. Les motifs internes peuvent comporter des intersections intentionnelles ; l’occultation concerne les superpositions de rubans. Le mode Affiche peut déformer les tracés après leur génération.

Vérification : `node tests/geometry.cjs` et `node tests/creative.cjs`.


## IMAGE · atelier photo pour plume (v7)

Choisir **IMAGE** dans les moteurs, puis importer ou déposer un JPG, PNG ou WebP. **Essayer une étude** fournit une petite nature morte si aucune photo n’est disponible. Le cadrage et la source sont communs à tous les procédés. Seul IMAGE utilise la photo ; les huit autres moteurs restent autonomes.

- **Pointillisme** : points fins, petites tailles ou grains en spirale. Le grain s’enroule sur le papier pour obtenir des noirs avec une plume de largeur fixe.
- **Taille-douce, lignes de gravure, relief optique** : orientation libre, tailles croisées par seuil de luminosité, traits interrompus ou déplacés. Pour des lignes verticales, choisir 90°.
- **Fil griffonné**, **trame de formes**, **portrait ASCII**, **microtypographie** : boucles orientées par les gradients, cercles/carrés/losanges/croix, alphabet tonal personnalisable, ou texte personnel dont le corps varie avec l’image.
- **Sillon continu** : la spirale vibre dans les zones sombres. Le recadrage peut la diviser en plusieurs chemins. **Courbes de niveau** : contours de gris assemblés en polylignes.
- Pas en millimètres, encrage, niveaux automatiques, contraste, gamma, réserve des blancs, renfort des détails, lissage de la trame source et inversion. Cadrage entier/remplir, zoom et décalages.
- Le traitement est local, jusqu’à 1024 pixels sur le grand côté. Les favoris incluent une copie compacte de la photo ; le SVG contient seulement des chemins de dessin et des métadonnées sans bitmap. Affiche permet d’ajouter du texte et une réserve autour des lettres.
- Pour un premier portrait : essayer Pointillisme avec un pas de 0,8 à 1 mm. Si le papier se couvre trop, augmenter la réserve des blancs. Une photo déjà tramée peut bénéficier d’un lissage plus élevé.

Tests : `node tests/image.cjs`. Les captures et photos de référence privées ne sont pas distribuées avec le projet.

## PLOTR Editions — version 8

New visual form browser with 24 original procedural constructions, category filters and search. All nine existing engines remain accessible through the engine selector.

Create a poster from any engine: nine editorial layouts (cover, diptych, sidebar, window, band, triptych, medallion, diagonal, full), editable title/subtitle/signature, auto-fitting vector typography, physical hatch lettering, independent motif scale/pan and contain/cover/stretch placement. Crops and medallions are explicit clipped paths, not white fills or SVG masks. Existing freeform blocks remain available.

Random supports full direction, artwork, layout, inks, or current-engine parameters. Artwork/layout/ink/typography locks constrain exploration; text content is preserved. Undo/redo stores the most recent 16 generated selections in the session; Favorites persist complete configurations locally. Undo is for exploration actions, not every slider movement.

IMAGE adds serpentine error-diffusion stippling, gradient-oriented engraving, hatched triangle mosaics and woven portraits (14 techniques total). Each technique has a distinct construction. Same source, poster compositor and path-only SVG export. Dense drawings can take longer to render/export and generate many pen lifts. A physical plotter test is still recommended before a large print.

Validation: `node tests/geometry.cjs`, `node tests/creative.cjs`, `node tests/image.cjs`, `node tests/editions.cjs`. The last suite covers all 24 constructions, all nine poster layouts, new image techniques, finite/clipped/deterministic paths, SVG, Random locks, ink-only changes and history.

Design research: Book of Shapes was reviewed for its gallery-to-poster workflow and independent composition/palette variations. No site code, SVG assets, node graphs or pattern definitions were imported. The implementations in `studio-next.js` are original mathematical constructions.

## Version 9 — additive navigation and relevant controls

All ten engines now have one visible direct entry: Flow, Cellular, Type Playground, Optical, Superformula, Isometric/Isogrid, Modules, Ribbons, IMAGE and the added Shapes collection. Switching engines preserves each engine's parameters, custom text and force points within the current exploration (also saved with Favorites). Random defaults to the selected engine's settings when switching engines.

Each of the 24 Shapes exposes only its effective parameters via an explicit capability map. Rayonnement exposes density, amplitude, scale and rotation; no ineffective torsion, complexity or grid controls. Optical's angular-segment control appears only for angular lines. Module orientation is labelled separately from actual torsion.

`node tests/navigation.cjs` checks unique engine entries, generation for all ten engines, round-trip settings preservation, all 134 visible shape parameters and inactive parameter invariance.

## Version 10 — Explorer → atelier

Le catalogue d’entrée rassemble 78 recettes dans 11 ateliers. Il propose des filtres par atelier, une recherche et des aperçus statiques issus des vrais générateurs. Chaque sélection ouvre un espace de travail dédié. Les réglages de chaque recette restent disponibles pendant la session ; les favoris conservent les compositions explicitement enregistrées.

Flow comprend le champ original à attracteurs et huit constructions supplémentaires : Curl noise, courants laminaires, orbites fluides, champ hyperbolique, vagues convergentes, dipôle magnétique, particules et aiguilles. Les réglages exposés dépendent du champ. L’espacement est contrôlé par une recherche spatiale entre trajectoires.

Pulsar ajoute cinq constructions : pics, dunes, strates fracturées, échos et maille. Paramètres : densité, amplitude, fréquence, rugosité, enveloppe, position, profondeur, cohérence, nombre de massifs et résolution. L’occultation découpe les segments au niveau de l’horizon calculé ; aucun fond blanc ni masque n’est nécessaire à l’export. Les algorithmes sont originaux, inspirés des familles mathématiques de champs et de reliefs, sans reprise de code ou d’assets Book of Shapes.

Tous les ateliers restent utilisables en affiche. Random conserve l’atelier choisi et peut varier ses constructions, la mise en page et les encres. Les textes d’affiche et les verrous restent pris en compte. Les images du catalogue sont des études de démonstration ; aucune photo utilisateur n’y est intégrée.

Validation : `node tests/flow-lab.cjs`, ainsi que les suites geometry, creative, image, editions et navigation. Régénération des aperçus : `node scripts/catalog-thumbnails.cjs`. Servir `dist/` sans étape de compilation. Les aperçus SVG sont chargés à la demande ; les exports demeurent des chemins vectoriels en millimètres.

## v11 — Flow, Shape, Type and Image Labs

91 catalogue entries across the existing 11 engines. New Flow Dot and evenly spaced Flow Lines; optional distance-bounded Plexus; multipole magnetic fields; orbit noise. Shape Lab adds Noise Circle and deterministic Async Curves adapted from smldms’ sketch. Type Lab adds sliced, shattered, rooted and ribbon lettering. Image Lab adds five physically plotted tonal techniques. Trace settings add shared noise distortion and circular junction trimming. Existing engines and poster mode remain available.

Research and limitations: [creative-research-v11.md](docs/creative-research-v11.md).

Focused verification: `node tests/flow-expansion.cjs`, `node tests/shape-vector-lab.cjs`, `node tests/type-lab.cjs`, `node tests/image-lab.cjs`. `node scripts/catalog-thumbnails.cjs` exercises all 91 recipes, checks nonempty finite geometry and regenerates catalogue previews.

## v12 — smldms originals

Corrected Async Curves from the supplied SVG setup, all-contour Text2Points, Traces continu/fracturé, Circular Growth and accumulated Dear Lorenz. Previous rosette and hanging roots retained under their own names. See [adaptation notes](docs/smldms-v12.md) and [credits](dist/credits.html). Focused tests: `node tests/artist-shapes.cjs`, `node tests/artist-flow.cjs`, `node tests/text2points.cjs`.
