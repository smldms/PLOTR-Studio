# PLOTR v11 — pistes créatives et réalisation

## Références étudiées

- https://bookofshapes.com/patterns/flow_dots : peigne de points régulièrement espacés, déviation progressive par ondes. Adaptation originale : dérive, zone calme, fréquence, pas vertical et Plexus optionnel.
- https://bookofshapes.com/patterns/flow_lines : intégration bidirectionnelle et ensemencement adjacent pour distribuer des lignes dans un champ. Trois champs arithmétiques et contrôle de séparation.
- https://bookofshapes.com/patterns/noise_circle_1 : perturbation des points d’un cercle. Déclinaison en contours concentriques avec cohérence réglable.
- https://bookofshapes.com/patterns/sliced_word : découpes et déplacements du texte. Réalisation de bandes orientables et d’une fragmentation par cellules.
- https://bookofshapes.com/patterns/wild_slice : référence demandée, page non récupérable lors de la recherche ; aucune prétention de reproduction exacte.
- https://spacetypegenerator.com/shine : rayonnement typographique, dispersion et paramètres intérieur/extérieur. Piste retenue : faire naître les lignes sur les contours réels des caractères.
- https://natureofcode.com/autonomous-agents/ : champs de direction et trajectoires guidées. Application aux racines typographiques et aux marcheurs d’image.

Les algorithmes ajoutés sont des implémentations originales, sans reprise de code tiers de ces sites.

## Typographie : quatre approches implémentées

Découpes : orientation des bandes, quantité, décalage, modulation. Fragmentation : grille, déplacement, rotation des fragments. Racines : départ sur la silhouette inférieure des lettres, longueur, courbure, fréquence, branches. Ruban : déformation continue des contours et hachures. Les contreformes restent vides grâce au remplissage vectoriel pair/impair. Les textes d’habillage du mode affiche restent indépendants du motif typographique.

## Adaptation des scripts de smldms

`action_asyncCurve.js` : évolution bruitée des points de contrôle et rotation accumulée, converties en une famille déterministe de Béziers. Pas de dépendance à l’horloge : une graine retrouve la composition.

`action.js`, `sketch.js`, `main.js` : variations tonales, cellules orientées, cercles, oscillations et marches aléatoires ont inspiré cinq traitements Image : anneaux tonals, pixels tournants, photographie en oscillations, gravure adaptative et marcheurs d’ombre. Les ombres résultent de géométrie tracée, pas d’un remplissage raster ni d’une plume virtuellement plus épaisse.

## Prochaines pistes, non implémentées

Extrusion typographique avec suppression des arêtes cachées ; texte suivant une spirale ; érosion des contours ; réseau entre points du squelette des lettres ; stippling par relaxation de Voronoï pondérée (recherche primaire : https://www.cs.ubc.ca/labs/imager/tr/2002/secord2002b/).

## Limites explicites

Plexus : graphe limité à 6 000 points échantillonnés, les autres points restent dessinés. Oscillations Image : échantillonnage adaptatif plafonné à 350 000 sommets. Jonctions circulaires : recherche limitée à 24 000 segments et 500 000 comparaisons, avec message dans l’interface ; rayon commun et raccords sur le périmètre, pas un cercle passant par tous les points éloignés. Les exportations utilisent les mêmes chemins que l’aperçu.
