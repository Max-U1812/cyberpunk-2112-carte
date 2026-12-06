# Cyberpunk 2112 — Carte interactive de Paris

**Prototype public V0.9** du jeu de rôle original *Cyberpunk 2112*.

## Carte et territoire

- Carte Leaflet sur GitHub Pages, fond sombre OpenStreetMap ; utilisation gratuite.
- Sept grandes zones **A à G**, colorées et visibles par défaut.
- Contour extérieur accepté visuellement, avec fond de carte situé en dehors **masqué** par défaut (masque réversible).
- **Les frontières F/G restent provisoires** : elles ne sont pas encore des limites géographiques canoniques.
- Le bouton « Recentrer » recadre le territoire entier.
- Les repères et lieux déjà publics conservent leurs descriptions.

## Nouveautés V0.9 — calques de lieux

- **Registre de catégories extensible :** repères, institutions, santé, raccordeurs, commerces et transports. L'ajout futur d'un lieu avec l'une de ces catégories active automatiquement son filtre.
- **Filtres combinables :** « Tous » pour voir tous les lieux disponibles ; sélectionner une catégorie pour l'isoler, puis d'autres pour les ajouter à la sélection. Aucun lieu fictif n'a été ajouté pour remplir une catégorie vide.
- **Catégories en attente :** raccordeurs, commerces et transports apparaissent dans la rubrique « Calques à venir » jusqu'à l'ajout d'un lieu public et géolocalisé.
- **Symboles dédiés :** repère ◆, institution ⌂, santé ✚, raccordeur ⚙, commerce ▣, transport ▤.
- **Regroupement automatique :** des lieux trop proches à l'écran sont remplacés par un marqueur numéroté. Cliquer sur ce regroupement rapproche la vue, ou présente la liste des noms à zoom maximum.
- **Détail progressif avec le zoom :** grandes icônes de repères dès la vue générale ; établissements et catégories secondaires au zoom rapproché. Les lieux restent accessibles dans le répertoire latéral, même quand leurs marqueurs ne sont pas encore affichés au zoom courant. Cliquer un lieu dans le répertoire rapproche la carte et ouvre sa fiche.
- **Recherche textuelle :** les résultats de recherche sont toujours rendus visibles sur la carte, même lorsqu'ils appartiennent à une catégorie normalement réservée au zoom rapproché.

### Données publiques actuelles

**10 lieux au total :** 6 repères, 2 institutions et 2 établissements de santé. Aucun emplacement de raccordeur, commerce, transport supplémentaire ou lieu de mission n'a été inventé.

La catégorie d'un lieu est déclarée dans `data/lieux-publics.json` par la propriété `category`. Les valeurs reconnues sont :
`repere`, `institution`, `sante`, `raccordeur`, `commerce`, `transport`.

### Règle de publication des futurs lieux

- Les **7 raccordeurs** sont des PNJ individuels dont les noms et zones ont déjà été validés ; leurs **adresses précises ne le sont pas**.
- Les **54 enseignes commerciales** validées représentent des marques et non un total de 54 magasins. Une enseigne peut avoir plusieurs établissements.
- Ajouter uniquement les points **connus des joueurs**, après validation de la localisation et du libellé public.
- Ne pas inclure les secrets du MJ, repaires clandestins non révélés, missions secrètes ou autres informations non publiques dans ce dépôt public, même en données prétendument « cachées ».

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
- La frontière F/G est **un tracé de présentation construit pour la V0.8**. Elle ne suit pas encore de routes ni de limites communales. La carte ne doit pas faire croire que la séparation est canonique.

## Structure des fichiers

- `index.html` : interface, calques, version et légende.
- `styles.css` : direction artistique, design responsive, marqueurs et regroupements.
- `app.js` : Leaflet, catégories, filtres combinables, regroupements, recherche, masque extérieur et calques de zones.
- `data/lieux-publics.json` : 10 points publics (positions indicatives).
- `data/zones-paris-provisoires.geojson` : 20 arrondissements contemporains simplifiés, répartis en A–E.
- `data/zones-fg-provisoires-v08.geojson` : polygones F/G **non canoniques**, à confirmer par M.
- `data/perimetre-proposition-v07.geojson` : enveloppe géographique de travail, acceptée visuellement par M.

## Sources et licences

- [Leaflet](https://leafletjs.com/) : bibliothèque libre.
- [OpenStreetMap — attribution et licence](https://www.openstreetmap.org/copyright), fond cartographique, [conditions d'utilisation des tuiles](https://operations.osmfoundation.org/policies/tiles/).
- [Ville de Paris — Open Data « Arrondissements »](https://opendata.paris.fr/explore/dataset/arrondissements/) (ODbL), données d'arrondissement via [copie GeoJSON](https://github.com/Kaizer1er/Projet-Streamlit-Velo-Paris/blob/main/Donn%C3%A9es/arrondissements.geojson). Géométries simplifiées/dérivées pour la webcartographie.

## Tester

https://max-u1812.github.io/cyberpunk-2112-carte/

Si une ancienne version apparaît, recharge complètement avec **⌘ + Maj + R** sur macOS après déploiement.

## Prochaines étapes

1. Vérifier la lisibilité et les interactions des filtres, symboles et regroupements de la V0.9.
2. Choisir et localiser progressivement les prochains lieux institutionnels déjà prévus dans le canon.
3. Définir les adresses des 7 raccordeurs avant de les publier.
4. Placer les établissements commerciaux sans confondre une enseigne et un point de vente.
5. Conserver la séparation entre contenu public du Terminal 2112 et informations MJ.
