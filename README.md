# Cyberpunk 2112 — Carte interactive de Paris

Prototype public V0.4 de la carte interactive du JDR original **Cyberpunk 2112**.

## État actuel

- Carte géographique contemporaine de référence, teintée sombre et à contraste renforcé (ce **n'est pas** encore le fond cartographique définitif de Paris en 2112).
- La Seine est représentée par **un ruban cartographique continu**, bleu sombre, dérivé d'un tracé public OpenStreetMap (2020). Sa largeur d'environ 92 mètres est **illustrative** et ne représente pas les contours géographiques exacts des berges. Les branches incomplètes et le doublonnage de la V0.3 ne sont plus affichés. L'emplacement du ruban sert de référence, non de tracé fictionnel canonique pour 2112.
- Interface futuriste responsive, navigation, zoom, recherche et filtres de catégories.
- Dix points publics/repères canoniques localisés à titre **indicatif** près de leurs ancrages historiques : monuments, sites DSU et hôpitaux.
- **Aucun secret MJ**, adresse fictive définitive ou emplacement de repaire de gang n'est inclus.

## Tester le site

Les fichiers sont prêts à être publiés via **GitHub Pages** depuis la branche `main` et le dossier `/(root)`.

Une fois GitHub Pages activé dans Settings → Pages → Build and deployment → Deploy from a branch, l'adresse du site sera normalement :

https://max-u1812.github.io/cyberpunk-2112-carte/

La publication dépend de l'activation effective de GitHub Pages par le propriétaire du dépôt.

## Structure

- `index.html` : interface HTML
- `styles.css` : direction artistique et ergonomie
- `app.js` : Leaflet, interactions, recherche et filtres
- `data/lieux-publics.json` : points visibles, stockés sans informations privées
- `data/seine-osm.geojson` : lignes originales de la Seine (OpenStreetMap, ODbL ; conservées pour référence)
- `data/seine-ruban-v04.geojson` : ruban polygonal approximatif utilisé pour l'affichage

## Données cartographiques

Fond technique basé sur les tuiles OpenStreetMap et la bibliothèque Leaflet. Les fonds de carte portent l'attribution OpenStreetMap dans l'interface. Respecter les [conditions d'utilisation des tuiles](https://operations.osmfoundation.org/policies/tiles/) et la [licence des données](https://www.openstreetmap.org/copyright).

Source hydrographique : [OpenStreetMap — données sous ODbL](https://www.openstreetmap.org/copyright), via [jwoLondon/mobv — parisRivers.json](https://github.com/jwoLondon/mobv/blob/master/data/paris/geo/parisRivers.json) (instantané 2020-07-15). Le ruban V0.4 est dérivé de cinq segments consécutifs de la voie principale par élargissement illustratif de 46 mètres de chaque côté (pas des berges relevées).

Aucun service de cartes payant requis. Le fond actuel utilise Internet pour charger les tuiles et Leaflet via CDN. Il sera remplacé ou adapté au fil de la construction de Paris 2112.

## Règles de confidentialité

**Dépôt public :** ne jamais pousser de fichiers MJ, de révélations de scénario, de territoires secrets, de clés API ni de données personnelles. Le contenu d'une carte publique ne doit jamais contenir des marqueurs masqués censés rester secrets.

## Prochaines étapes

1. Activer GitHub Pages.
2. Tester la carte dans un navigateur sur ordinateur et mobile.
3. Définir les limites et la projection du véritable fond futuriste à partir de la géographie de Paris.
4. Mettre progressivement à jour les lieux publics autorisés, tout en conservant le canon dans Notion.
