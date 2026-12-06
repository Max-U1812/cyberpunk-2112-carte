# Cyberpunk 2112 — Carte interactive de Paris

**Prototype public V1.1** du jeu de rôle original *Cyberpunk 2112*.

## Carte générale

- Carte Leaflet sur GitHub Pages, fond sombre OpenStreetMap ; infrastructure gratuite.
- Sept grandes zones **A à G**, colorées et visibles par défaut.
- Enveloppe extérieure acceptée visuellement par M, fond extérieur **masqué** par défaut (masque réversible).
- **Les frontières F/G restent provisoires** : elles ne sont pas encore des limites géographiques canoniques.
- Bouton « Recentrer » sur l'ensemble du territoire.
- Registre de lieux, recherche, calques combinables, regroupement des marqueurs proches et affichage adapté au zoom.
- **Aucune surcouche Seine expérimentale** (seulement les cours d'eau du fond OSM).

## V1.1 — registre public des raccordeurs, sans fausses adresses

Sept raccordeurs canoniques sont maintenant visibles dans le panneau latéral **« Raccordeurs · zones connues »**, replié par défaut pour préserver la lisibilité :

| Personnage | Zone | Localisation de l'atelier |
| --- | --- | --- |
| Diego Salazar | A | À définir |
| Élio Varenne | B | À définir |
| Kwame Mensah | C | À définir |
| Ethan Brooks | C | À définir |
| Samira El Mansouri | D | À définir |
| Lin Yuxi | E | À définir |
| Irena Vuković | F | À définir |

Un bouton **« Voir zone »** recentre la carte sur la zone canonique correspondante, en rétablissant l'affichage des zones si nécessaire. **Ce centrage indique une zone générale et jamais la position du raccordeur**. Aucun marqueur n'est ajouté avant validation d'une implantation précise.

Les sept entrées sont dans `data/raccordeurs-publics.json` et portent explicitement `"precision":"zone"` ; elles n'ont **pas de coordonnées**. Le calque « Raccordeurs » reste classé parmi les « Calques à venir », puisqu'aucun point géolocalisé n'existe encore. Les boutiques ne sont pas ajoutées sans implantation canoniquement définie.

## V1.0 — nouveaux lieux publics et institutions

Le répertoire passe de **10 à 20 points** (10 ajouts : 4 repères/monuments, 3 commissariats DSU, 2 hôpitaux publics et 1 prison principale). Le canon est repris des pages Notion du projet, **sans adresse inventée**.

### Repères historiques et monuments (10)

- Notre-Dame de Paris ; Les Halles ; Arc de Gloire ; hologramme de la tour Eiffel ; Gare du Nord ; Sacré-Cœur (déjà sur la carte).
- **Le Louvre** (restructuré), **Opéra Garnier** (modernisé), **Mégastructure Montparnasse** (ancienne tour transformée/remplacée), **Place de la République** (conservée) — nouveaux.

Les sites volontairement disparus en 2112, comme le Panthéon et les Invalides, ne sont **pas** ajoutés comme monuments conservés.

### Police et détention (6 sites publics majeurs)

Les cinq sites DSU, tous ancrés dans les secteurs validés :
1. Siège central de la DSU (D, République).
2. Commissariat des Halles (A, Les Halles).
3. **Commissariat de l'Ouest** (B, Arc de Gloire) — nouveau.
4. **Commissariat du Nord** (C, Gare du Nord) — nouveau.
5. **Commissariat du Sud** (E, place d'Italie) — nouveau.

La place de la République se trouve au carrefour des arrondissements servant actuellement de repère aux zones A, C et D. Son marqueur patrimonial reste à l'emplacement réel, tandis que le repère **indicatif** du siège DSU est volontairement situé juste à côté, **dans D**, pour rester cohérent avec le canon sans inventer d'adresse précise.

La sixième institution de la catégorie n'est **pas un commissariat supplémentaire** : c'est **La Fosse — Complexe pénitentiaire du Nord-Est**, mégastructure carcérale principale située canoniquement en **bordure F/G du côté F, vers Gonesse**. Le marqueur est posé sur un repère de secteur, pas sur une adresse exacte. L'administration pénitentiaire n'est pas assimilée à la DSU.

### Santé publique (4 grands hôpitaux)

- **Hôpital des Rives** (A, centre près de la Seine) — nouveau.
- **Hôpital du Nord** (C, secteur Gare du Nord) — nouveau.
- Hôpital de l'Est (D, Nation) — déjà présent.
- Hôpital du Sud (E, place d'Italie) — déjà présent.

Les spécialisations décrites ne sont pas exclusives : ces établissements assurent aussi des soins généraux et des urgences. Les pharmacies, raccordeurs, CMS et Exovie restent des services distincts.

### Précision et confidentialité

Les lieux portent désormais un indicateur de précision dans `data/lieux-publics.json` :

- `"precision":"historique"` : emplacement historique validé ; le bâtiment peut avoir changé en 2112.
- `"precision":"secteur"` : point de repère **indicatif**, destiné à signaler le quartier/secteur approuvé, pas une adresse de bâtiment. Le champ `anchor` décrit le secteur retenu.

Les fiches de lieux affichent la différence. Les marqueurs des sièges AMP (A), CMS (C), Exovie (B) et ARCHE (E) **n'ont pas été ajoutés** : leurs zones sont approuvées mais leurs bâtiments/adresses précis restent à définir. Ces quatre sièges figurent plutôt dans la section **repliée par défaut « Institutions à localiser »** du répertoire latéral, avec leurs zones canoniques, sans faux marqueur. Aucun site corporatif, repaire clandestin, lieu de mission ni donnée MJ secrète n'a été publié.

## Categories et filtrage V0.9 conservés

Catégories reconnues : `repere`, `institution`, `sante`, `raccordeur`, `commerce`, `transport`. Ces trois dernières sont encore vides et s'afficheront comme « Calques à venir » jusqu'à l'ajout de lieux publics à position validée.

- Filtres combinables avec bouton « Tous ».
- Regroupement adaptatif des marqueurs proches.
- Les catégories secondaires apparaissent progressivement au zoom.
- Tout lieu reste consultable par recherche et dans le répertoire latéral, indépendamment du zoom.

## Géographie — éléments validés vs proposés

**Validé :** identité des sept zones et enveloppe extérieure d'environ 25 km autour de Paris, acceptée visuellement comme territoire de travail.

**Contours A–E provisoires :** arrondissements contemporains approximatifs, non des frontières administratives définitives :

| Zone | Arrondissements actuels repères | Fonction |
| --- | --- | --- |
| A | 1 à 6 | Centre historique et populaire |
| B | 7, 8, 16, 17 | Cœur des affaires |
| C | 9, 10, 18, 19 | Nord industriel et transports |
| D | 11, 12, 20 | Est résidentiel et culturel |
| E | 13, 14, 15 | Sud technologique et vertical |

**Contours F et G à valider :**
- **F — Couronne périurbaine :** de la limite urbaine approximative du Paris actuel jusqu'à une frontière intermédiaire irrégulière, grossièrement à 14–17 km du centre.
- **G — Marges extérieures :** de la limite F/G jusqu'au contour général, vers 24–28 km du centre selon la direction.
- Le trait F/G est **un tracé de présentation construit pour la V0.8**. Il ne suit pas encore de routes ni de limites communales.

## Structure des fichiers

- `index.html` : interface, calques, version et légende.
- `styles.css` : direction artistique, design responsive, marqueurs et regroupements.
- `app.js` : Leaflet, catégories, filtres combinables, regroupements, recherche, masque extérieur et géographie.
- `data/lieux-publics.json` : 20 points publics avec type de précision.
- `data/raccordeurs-publics.json` : 7 raccordeurs publics connus par zone, sans coordonnées d'atelier.
- `data/zones-paris-provisoires.geojson` : 20 arrondissements contemporains simplifiés, répartis en A–E.
- `data/zones-fg-provisoires-v08.geojson` : polygones F/G **non canoniques**, à confirmer par M.
- `data/perimetre-proposition-v07.geojson` : enveloppe géographique de travail, acceptée visuellement par M.

## Sources et licences

- [Leaflet](https://leafletjs.com/) : bibliothèque libre.
- [OpenStreetMap — attribution et licence](https://www.openstreetmap.org/copyright), fond cartographique, [conditions d'utilisation des tuiles](https://operations.osmfoundation.org/policies/tiles/).
- [Ville de Paris — Open Data « Arrondissements »](https://opendata.paris.fr/explore/dataset/arrondissements/) (ODbL), données d'arrondissement via [copie GeoJSON](https://github.com/Kaizer1er/Projet-Streamlit-Velo-Paris/blob/main/Donn%C3%A9es/arrondissements.geojson). Géométries simplifiées/dérivées pour la webcartographie.
- Références de coordonnées des monuments et places contemporaines : sites cartographiques publics (cartographie actuelle). Les positions de bâtiments fictifs restent indicatives.

## Confidentialité

Le dépôt GitHub est public : **aucun secret du MJ**, repaire non révélé, mission confidentielle, clé d'accès ou donnée privée ne doit y être enregistré. Les données existantes correspondent aux seuls repères déjà publics et à une géographie d'étude non scénaristique.

## Tester

https://max-u1812.github.io/cyberpunk-2112-carte/

Si une ancienne version apparaît, recharge complètement avec **⌘ + Maj + R** sur macOS après déploiement.

## Prochaines étapes

1. Vérifier la lisibilité des 20 lieux, du regroupement et des fiches de précision.
2. Choisir les implantations précises publiques des sièges AMP, CMS, Exovie et ARCHE ou différer ces quatre marqueurs.
3. Définir les adresses des 7 raccordeurs avant de publier leurs épingles (leurs noms et zones sont accessibles dans le répertoire V1.1).
4. Placer les établissements commerciaux sans confondre une enseigne et un point de vente.
5. Préserver la séparation entre contenu public du Terminal 2112 et informations MJ.
