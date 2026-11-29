# v12 — retrouver les gestes des projets smldms

Sources étudiées :
- https://github.com/smldms/SVG-ASYNC-CURVES (`obj/action.js`, `setup.js`, `tools/feature.js`) et setup SVG/action_asyncCurve fournis dans la conversation.
- https://github.com/smldms/TRACES-FOR-PLOTTERS (les deux modes du sketch).
- https://github.com/smldms/Circular-growth (agents, limites et rotation par image).
- https://github.com/smldms/Dear_Lorenz-P5js (`sketch.js`, `tools/lorentz.js` ; l’action présente dans obj n’est pas chargée par la page).
- https://github.com/smldms/TEXT2POINTS (`textToPoints.js`).

## Corrections

Async Curves : la version précédente était une interprétation en rosette, avec des contrôles inventés et une rotation de137,5°. Elle reste disponible sous **Rosette de Béziers**. Le mode Async Curves utilise maintenant les décalages et vitesses indépendantes des huit coordonnées, la fréquence0,0618, la vitesse0,5,500 images et la rotation1°/image du setup fourni. La transformation repart du centre à chaque image comme dans p5. Deux compositions (rotation ou miroir), cinq gestes (Béziers, quadrilatères, arcs, courbes libres, triangles). Les gestes alternatifs sont des adaptations vectorielles ; transparence, ombres et remplissages du projet raster sont exclus. Les références basées sur millis utilisent une horloge virtuelle60fps.

Text2Points : départs sur tous les contours, contreformes comprises. Les coordonnées des points évoluent dans deux canaux d’un noise3D. Ils dessinent les lettres par leurs trajectoires ; pas de lettres pleines imposées. L’ancien effet descendant reste disponible sous **Racines suspendues**. Les unités sont converties en millimètres et la police est celle choisie dans PLOTR ; une seedPLOTR ne correspond pas à un fxhash d’origine.

## Nouvelles adaptations

TRACES continu : angle=noise×amplitude. TRACES fracturé : angle=fract(noise×bandes)×amplitude. La discontinuité du deuxième champ est conservée. Les agents quittant la page recommencent ailleurs sans liaison artificielle.

Circular Growth : départ central, double bruit, vitesse individuelle, permutation des coordonnées aux limites et rotation propre à chaque segment. Les empreintes rectangulaires restent réglables. Les différences de contraste avec les captures originales viennent notamment de la suppression des effets d’opacité et de variation d’épaisseur.

Dear Lorenz : deux intégrations par image, chaque trajectoire croissante est redessinée en miroir, puis les anciens sommets dérivent. Paramètres sigma/rho/bêta, durée, pas des empreintes, dérive, rotation et projectionXY/XZ/YZ. Une empreinte toutes les5 images par défaut réduit les superpositions pour la plume ; régler1 pour tous les passages. Une trajectoire finale sans accumulation est également proposée.

Le noise p5-compatible partage une tableLCG, l’interpolation cosinus et les octaves de p5. La géométrie dépend uniquement des paramètres et de la graine, jamais de la vitesse réelle du navigateur. Ceci restitue les mécanismes des projets, sans promettre de retrouver une ancienne image à partir d’un fxhash non fourni.

## Validation

Comparaison numérique des points de départ Async aux équations du setup, images0/1/499. Tests des dix combinaisons geste/composition, six combinaisons Lorenz/projection, réglages effectifs, répétabilité, bornes, typographie depuis toutes les contreformes et SVG sans texte dépendant d’une police. Contrôle visuel dans l’interface. Tous les ateliers antérieurs restent accessibles et le mode affiche utilise les mêmes tracés.
