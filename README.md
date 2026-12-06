# Cyberpunk 2112 — Carte interactive de Paris

**Prototype public V0.8** du jeu de rôle original *Cyberpunk 2112*.

## Carte actuelle

- Site statique et gratuit GitHub Pages + Leaflet, fond contemporain OpenStreetMap teinté anthracite.
- **Sept macro-zones colorées A–G**, visibles au chargement, avec légende et bouton pour les masquer.
- **Masque extérieur noir**, visible au chargement, cachant le reste de la carte. Un deuxième bouton permet de réafficher le fond extérieur pour comparaison. Les données cartographiques ne sont pas supprimées.
- Contour général irrégulier conforme à l'enveloppe acceptée visuellement par M, avec **Louvres, Torcy, Montlhéry et Poissy** comme repères, sans transformation fictionnelle supplémentaire.
- Dix marqueurs publics, recherche, catégories « Repères », « Institutions » et « Santé », descriptions cliquables. **Aucune surcouche Seine expérimentale**.
- La commande « Recentrer » affiche maintenant le territoire entier.

## Géographie — éléments validés vs proposés

**Validé :** vocation des sept zones et enveloppe extérieure d'environ 25 km autour de Paris, acceptée visuellement comme territoire de travail.

**Contours A–E provisoires :** arrondissements actuels comme première approximation, **pas** nouvelles frontières administratives définitives :

| Zone | Arrondissements contemporains approximatifs | Fonction |
| --- | --- | --- |
| A | 1 à 6 | Centre historique et populaire |
| B | 7, 8, 16, 17 | Cœur des affaires |
| C | 9, 10, 18, 19 | Nord industriel et transports |
| D | 11, 12, 20 | Est résidentiel et culturel |
| E | 13, 14, 15 | Sud technologique et vertical |

**Contours F et G à valider :**
- **F — Couronne périurbaine :** de la limite urbaine approximative du Paris actuel jusqu'à une frontière intermédiaire irrégulière, située grossièrement à 14–17 km du centre. Le caractère périphérique/moins vertical de F est canonique ; sa frontière ne l'est pas.
- **G — Marges extérieures :** de la limite F/G jusqu'au contour général, vers 24–28 km du centre selon la direction. G comprend friches, espaces abandonnés et **seulement des secteurs localement arides**, pas un désert continu.
- La limite urbaine entre A–E et F est dérivée d'une silhouette géométrique des arrondissements contemporains, générée par échantillonnage à environ 70 m. La frontière F/G est construite comme **hypothèse visuelle** à partir de l'enveloppe : elle ne suit pas encore de routes ni de frontières communales. Les deux anneaux peuvent encore être corrigés librement.

## Structure des fichiers

- `index.html` : interface, boutons des calques, version et légende
- `styles.css` : style sombre, panneaux et marqueurs
- `app.js` : navigation, filtres, rendu A–G, masque inversé et recentrage
- `data/lieux-publics.json` : 10 points publics (positions indicatives)
- `data/zones-paris-provisoires.geojson` : 20 arrondissements contemporains simplifiés, répartis en A–E
- `data/zones-fg-provisoires-v08.geojson` : polygones F/G **non canoniques**, à confirmer par M
- `data/perimetre-proposition-v07.geojson` : enveloppe géographique de travail, acceptée visuellement par M

## Raccordeurs et commerces — étape ultérieure

Le canon compte **7 raccordeurs nommés**, distincts des enseignes, et **54 enseignes commerciales** dans 11 autres catégories. Les noms et les identités sont déjà établis dans le Notion du projet. Les points de vente ne sont pas encore localisés. Une enseigne peut avoir plusieurs établissements. **Ne pas inventer de boutiques/adresses géolocalisées sans validation**, ni publier d'informations MJ secrètes.

Pour éviter la surcharge : à grande échelle, n'afficher que les grandes zones et les lieux majeurs ; à l'échelle intermédiaire, afficher les raccordeurs et principaux commerces connus ; en zoom rapproché, détailler le reste par catégorie, avec regroupement des marqueurs proches.

## Sources et licences

- [Leaflet](https://leafletjs.com/) : bibliothèque libre.
- [OpenStreetMap — attribution et licence](https://www.openstreetmap.org/copyright), fond cartographique, [conditions d'utilisation des tuiles](https://operations.osmfoundation.org/policies/tiles/).
- [Ville de Paris — Open Data « Arrondissements »](https://opendata.paris.fr/explore/dataset/arrondissements/) (ODbL), données d'arrondissement via [copie GeoJSON](https://github.com/Kaizer1er/Projet-Streamlit-Velo-Paris/blob/main/Donn%C3%A9es/arrondissements.geojson). Géométries simplifiées/dérivées pour la webcartographie.

## Confidentialité

Le dépôt GitHub est public : **aucun secret du MJ**, repaire non révélé, mission confidentielle, clé d'accès ou donnée privée ne doit y être enregistré. Les données existantes correspondent aux seuls repères déjà publics et à une géographie d'étude non scénaristique.

## Tester

https://max-u1812.github.io/cyberpunk-2112-carte/

Quand une version précédente s'affiche, recharger complètement avec **⌘ + Maj + R** sur macOS après déploiement.

## Prochaine validation

1. Vérifier la V0.8 et la lisibilité des couleurs A–G.
2. Ajuster et valider la séparation F/G.
3. Ajuster les éventuelles limites A–E et le rendu des masques.
4. Préparer progressivement les fiches/cartes des raccordeurs, commerces et services validés, avec des filtres et une gestion de l'échelle.
