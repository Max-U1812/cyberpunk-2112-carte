# Cyberpunk 2112 — Carte interactive de Paris

**Prototype public V1.2** du jeu de rôle original *Cyberpunk 2112*.

**Ouvrir la carte :** https://max-u1812.github.io/cyberpunk-2112-carte/

## Répertoire public : 92 lieux

Les lieux présents dans la carte correspondent à la proposition géographique approuvée par M, sans publication de secrets du MJ.

| Catégorie cartographique | Marqueurs |
| --- | ---: |
| Repères et monuments historiques | 10 |
| Institutions publiques (DSU, CMS, AMP, ARCHE, Exovie, La Fosse) | 10 |
| Hôpitaux publics majeurs | 4 |
| Directions parisiennes des sept corporations | 7 |
| Ateliers des raccordeurs nommés | 7 |
| Commerces et services (une implantation de référence par enseigne) | 54 |
| **TOTAL** | **92** |

**Les 54 établissements commerciaux** comprennent : 8 fast-foods, 5 supérettes, 6 cafés/bars, 7 enseignes de vêtements, 3 armureries, 5 magasins d'électronique, 5 points de mobilité/garages, 3 pharmacies, 4 enseignes d'occasion, 4 hébergements et 4 lieux de loisirs. Il s'agit d'une **première succursale de référence par marque**, et non du nombre total de ses magasins dans toute la métropole.

**Sept raccordeurs canoniques :** Diego Salazar (A), Élio Varenne (B), Kwame Mensah (C), Ethan Brooks (C), Samira El Mansouri (D), Lin Yuxi (E), Irena Vuković (F).

**Directions corporatives :** Wexler (A, Les Halles), Komtek (B, Arc de Gloire), Axiome (B, Concorde), Bluewake (C, Bassin de la Villette), Kantara (D, Bercy), Takahira (E, Bibliothèque François-Mitterrand), Synvolt (E, Montparnasse). Ce sont des **sièges parisiens, pas nécessairement mondiaux**.

## Localisation, statut et précision

- Les **noms, rôles, catégories et zones** des enseignes, raccordeurs, institutions et corporations reprennent le lore déjà approuvé dans Notion.
- Les **rues, intersections et positions sur la carte** matérialisent la proposition de localisation V1.2. Elles sont des **repères de secteur dans le Paris actuel**, et **non une adresse postale ou une entrée de bâtiment de 2112 garantie**.
- Chaque nouvelle fiche indique son secteur avec `anchor` et `precision: "secteur"`. Les points patrimoniaux conservent `precision: "historique"` lorsqu'ils correspondent au site réel d'un monument.
- Ne pas remplacer un monument déclaré préservé dans le lore par une implantation commerciale ou corporate.
- Les emplacements des neuf principaux services publics ont été affinés vers les rues/secteurs approuvés ; **La Fosse** conserve son emplacement de référence proche de Gonesse, **du côté F**.
- Aucun établissement commercial de référence n'est actuellement attribué à **G**. La zone reste disponible pour les nomades, friches, rencontres et lieux de scénario à imaginer.
- Les zones expriment des **fonctions dominantes et pas une ségrégation stricte** : commerces économiques et services premium peuvent cohabiter dans un même quartier.

## Fonctionnement de la carte

- Fond **Leaflet / OpenStreetMap** sombre, zoom et déplacement libre.
- **Sept zones A–G** colorées, avec bascule visible/masqué et légende.
- Périmètre extérieur accepté visuellement par M, **fond extérieur masqué par défaut**, sans suppression des données.
- **Recherche accent-insensible** dans noms, quartiers, secteurs, catégories et descriptions.
- **Filtres combinables** pour les catégories, avec listes déroulantes de **zone** et de **type de commerce**.
- Répertoire compact : nom, catégorie, repère de rue ; cliquer sur un lieu recentre la carte et ouvre sa fiche.
- Les marqueurs proches sont regroupés et se séparent progressivement au zoom.
- Lorsque toutes les catégories sont affichées, les détails secondaires apparaissent progressivement au zoom ; un filtre actif permet de voir immédiatement ses lieux, même en vue d'ensemble.
- Le bouton **Effacer** remet les sélections et la recherche à zéro.

## Géographie — éléments actés et provisoires

**Validé :** identité et ambiance générale des sept zones A–G ; enveloppe extérieure d'environ 25 km autour de Paris, acceptée visuellement par M.

**Encore provisoires :** limites des arrondissements de travail A–E, basées sur le Paris contemporain, et **séparation interne F/G**, construite pour la prévisualisation. Cette séparation ne suit pas encore de routes ni de limites administratives canoniques.

| Zone | Arrondissements contemporains de référence | Identité dominante |
| --- | --- | --- |
| A | 1 à 6 | Centre historique et populaire |
| B | 7, 8, 16, 17 | Cœur des affaires |
| C | 9, 10, 18, 19 | Nord industriel et transports |
| D | 11, 12, 20 | Est résidentiel et culturel |
| E | 13, 14, 15 | Sud technologique et vertical |
| F | Couronne autour de Paris | Couronne périurbaine |
| G | Jusqu'à l'enveloppe extérieure | Marges extérieures |

## Structure des fichiers

- `index.html` : interface, recherche, menus et légende.
- `styles.css` : direction artistique, calques, marqueurs et affichage responsive.
- `app.js` : carte Leaflet, filtres, regroupements, recherche, contours et marqueurs.
- `data/lieux-publics.json` : 20 lieux publics, dont les monuments, institutions déjà référencées et hôpitaux.
- `data/implantations-v12.json` : **72 implantations supplémentaires** : 54 boutiques, 7 raccordeurs, 4 institutions et 7 directions corporatives.
- `data/zones-paris-provisoires.geojson` : arrondissements contemporains simplifiés, zones A–E.
- `data/zones-fg-provisoires-v08.geojson` : polygones F/G **non canoniques**.
- `data/perimetre-proposition-v07.geojson` : enveloppe géographique générale de travail.

L'ancien répertoire de raccordeurs sans coordonnées (`data/raccordeurs-publics.json`) est remplacé par le fichier unifié `data/implantations-v12.json`. Les sept noms/zones sont intégralement conservés.

## Vérifications de la V1.2

**Contrôles de données réalisés :**
- 20 + 72 = **92 lieux**, 92 identifiants distincts.
- Respect exact des 54 enseignes et des sept raccordeurs approuvés.
- Concordance des 11 sous-catégories de commerce et de leurs effectifs.
- Chaque point appartient au polygone de sa **zone déclarée**.
- Aucun point à l'extérieur de l'enveloppe cartographique générale.
- Contrôles de syntaxe JavaScript, correspondance des identifiants entre le code et l'interface, absence de doublons HTML.
- Test d'exécution simulée : **92 → 54 commerces → 3 armureries → 1 armurerie en zone B → 92 après réinitialisation**.

**Limite de ces tests :** ils ne valident pas visuellement le rendu réel dans un navigateur ni l'exactitude d'une entrée de bâtiment fictive. Les emplacements correspondent aux secteurs de travail et peuvent être affinés après retour de M.

## Sources et licences

- [Leaflet](https://leafletjs.com/) — bibliothèque de carte libre.
- [OpenStreetMap](https://www.openstreetmap.org/copyright) — fond cartographique, attribution et licences ; [conditions d'utilisation des tuiles](https://operations.osmfoundation.org/policies/tiles/).
- [Ville de Paris — Open Data « Arrondissements »](https://opendata.paris.fr/explore/dataset/arrondissements/) (ODbL), géométries simplifiées/dérivées via [copie GeoJSON](https://github.com/Kaizer1er/Projet-Streamlit-Velo-Paris/blob/main/Donn%C3%A9es/arrondissements.geojson).
- Lore, noms et répartition métier : documentation Notion privée du projet *Cyberpunk 2112*.

## Confidentialité

Le dépôt GitHub est public. **Aucune planque, repaire secret, mission non révélée, donnée MJ confidentielle ou clé d'accès n'est enregistrée.** Les territoires des gangs et lieux clandestins ne sont pas publiés. Les sites visibles sont des établissements publics, commerces ou directions de référence.

## Tester

https://max-u1812.github.io/cyberpunk-2112-carte/

Si une ancienne version apparaît sur Mac après publication GitHub Pages : **⌘ + Maj + R** pour recharger sans le cache.

## Prochaines étapes possibles

1. Vérifier visuellement les 92 lieux, les regroupements et l'interface sur ordinateur puis mobile.
2. Ajuster seulement les marqueurs dont le secteur ne correspond pas à l'intention de M.
3. Développer une couche transport lorsque le réseau et les stations de 2112 seront cadrés.
4. Ajouter d'autres succursales seulement si elles rendent les parcours des joueurs plus utiles ; ne pas saturer la carte.
5. Conserver la séparation entre répertoire public du Terminal 2112 et informations MJ.
