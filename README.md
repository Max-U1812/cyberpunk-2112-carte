# Cyberpunk 2112 — Carte interactive de Paris

**Prototype public V0.7** du jeu de rôle original *Cyberpunk 2112*.

## Fonctionnalités disponibles

- Interface futuriste responsive, navigation et zoom avec Leaflet.
- Recherche, filtres « Repères », « Institutions » et « Santé ».
- Dix points de démonstration publics et cliquables (positions indicatives).
- Fond cartographique sombre basé sur la géographie actuelle d'OpenStreetMap.
- **Couche facultative « Zones A–E »** : colorisation légère, lettre d'identification, légende et bouton pour masquer. **Désactivée par défaut** pour préserver la lisibilité.
- **Périmètre métropolitain — proposition V0.7** : un second bouton affiche/masque un contour irrégulier d'environ 24 à 28 km de portée à partir des Halles, avec les quatre communes-repères validées (Louvres, Torcy, Montlhéry et Poissy). Le bouton recentre sur l'ensemble lorsqu'on ouvre le contour. **Ce périmètre n'a PAS été validé** et n'est affiché que sur demande ; le fond au-delà reste visible.
- **Aucune surcouche Seine artificielle** : les expérimentations ont été retirées. Les cours d'eau restent visibles uniquement sur le fond cartographique normal.

## Statut du zonage

**A–E : délimitations expérimentales**, calées provisoirement sur les limites administratives actuelles :

| Zone | Arrondissements actuels utilisés pour la démonstration |
| --- | --- |
| A | 1 à 6 |
| B | 7, 8, 16, 17 |
| C | 9, 10, 18, 19 |
| D | 11, 12, 20 |
| E | 13, 14, 15 |

Ces contours ne sont **pas des frontières approuvées** du Paris de 2112. La division administrative future et les noms officiels restent à déterminer. Les zones **F** (couronne périurbaine) et **G** (marges extérieures) ont une identité narrative déjà définie, mais leur périmètre n'a pas encore été établi : elles sont donc **absentes du calque cartographique**.

Source des polygones d'arrondissements : [Ville de Paris — Open Data, « Arrondissements »](https://opendata.paris.fr/explore/dataset/arrondissements/) via [copie GeoJSON dans le dépôt Kaizer1er/Projet-Streamlit-Velo-Paris](https://github.com/Kaizer1er/Projet-Streamlit-Velo-Paris/blob/main/Donn%C3%A9es/arrondissements.geojson). Géométries simplifiées pour le chargement web. Respecter les conditions de réutilisation et d'attribution de la source.

## Architecture future, sans surcharger la carte

La gestion des lieux sera progressive :

1. **Grand zoom / vue d'ensemble :** zones, repères majeurs et institutions publiques.
2. **Zoom intermédiaire :** raccordeurs accessibles et principaux commerces connus, après définition de leurs emplacements.
3. **Zoom rapproché :** boutiques supplémentaires, lieux d'ambiance et établissements secondaires. Regroupement des marqueurs proches et filtres par usage.

Le lore comporte déjà **sept raccordeurs nommés**, considérés comme des PNJ individuels, et **54 enseignes validées** dans les autres catégories du répertoire commercial. **Ne pas confondre une enseigne et un point de vente** : chaque chaîne peut avoir plusieurs établissements. Les noms et les identités sont conservés dans le Notion du projet. Aucune adresse inconnue ne sera inventée pour remplir la carte.

## Tester le site

Après activation de GitHub Pages sur `main` / `/(root)` :

https://max-u1812.github.io/cyberpunk-2112-carte/

Si le navigateur affiche une ancienne version, effectuer un rechargement complet (⌘+Maj+R sur macOS) après publication.

## Fichiers

- `index.html` : interface et en-tête de version
- `styles.css` : direction artistique, design responsive et légende
- `app.js` : carte Leaflet, recherche, filtres, fenêtres d'information et couche de zones
- `data/lieux-publics.json` : points visibles autorisés
- `data/zones-paris-provisoires.geojson` : 20 arrondissements simplifiés regroupés provisoirement en 5 macro-zones
- `data/perimetre-proposition-v07.geojson` : une **hypothèse de contour global**, géométrie de travail irrégulière dessinée pour discussion et quatre repères géographiques validés. Les points intermédiaires sont construits pour visualiser une enveloppe approximative et ne correspondent pas à des frontières administratives.

## Sources et licences

- Leaflet, bibliothèque libre et gratuite.
- [OpenStreetMap — attribution et licence](https://www.openstreetmap.org/copyright).
- [Politique des tuiles OpenStreetMap](https://operations.osmfoundation.org/policies/tiles/).
- [Ville de Paris — Open Data, Arrondissements](https://opendata.paris.fr/explore/dataset/arrondissements/).

## Confidentialité

Ce dépôt est **public**. Ne jamais y intégrer les secrets du MJ, repaires non révélés, missions secrètes, clés d'accès, données personnelles ou contenus du Notion privé. Un marqueur « caché » dans du code public n'est pas secret. La géographie et la voirie affichées sont **contemporaines**, pas le Paris canonique de 2112.

## Suite

1. **V0.7 :** faire examiner par M la première proposition de contour global, visible via « Voir périmètre proposé » ; ajuster avant toute canonisation.
2. Une fois le contour total validé, séparer F et G et discuter les transitions internes, sans imposer de frontières simplistes ni forcément des anneaux concentriques.
3. Après validation complète, masquer visuellement l'extérieur en utilisant un polygone inversé Leaflet ; vérifier les contraintes de navigation.
4. Réserver les catégories « Raccordeurs » et « Commerces », à renseigner **uniquement avec les lieux validés et rendus publics**.
5. Mettre progressivement à jour la carte sans publier de données confidentielles.
