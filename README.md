# Cyberpunk 2112 — Carte interactive de Paris

**Prototype public V0.5** du jeu de rôle original *Cyberpunk 2112*.

## Fonctionnalités déjà disponibles

- Interface futuriste responsive, navigation et zoom avec Leaflet.
- Recherche, filtres « Repères », « Institutions » et « Santé ».
- Dix points de démonstration publics et cliquables (positionnements indicatifs).
- Fond cartographique sombre basé sur la géographie actuelle d'OpenStreetMap.
- **Aucune surcouche Seine artificielle** : les essais V0.2–V0.4 ont été retirés. Les voies d'eau restent visibles uniquement sur le fond cartographique normal, comme les autres éléments géographiques.

## Tester le site

Après activation de GitHub Pages sur `main` / `/(root)` :

https://max-u1812.github.io/cyberpunk-2112-carte/

Si le navigateur affiche une ancienne version, effectuer un rechargement complet (⌘+Maj+R sur macOS) après publication.

## Structure

- `index.html` : interface et en-tête de version
- `styles.css` : direction artistique, design responsive
- `app.js` : carte Leaflet, recherche, filtres et fenêtres d'information
- `data/lieux-publics.json` : points visibles autorisés

## Carte et sources

- Leaflet (libre) et données de fond OpenStreetMap avec attribution sur la carte.
- [OpenStreetMap — attribution et licence](https://www.openstreetmap.org/copyright)
- [Politique des tuiles OpenStreetMap](https://operations.osmfoundation.org/policies/tiles/)
- La géographie et la voirie affichées sont **contemporaines**, pas le Paris canonique de 2112.
- Les limites officielles des futures zones, les bâtiments fictionnels et les révélations de scénario restent à valider avant publication.

## Confidentialité

Ce dépôt est **public**. Ne jamais y intégrer les secrets du MJ, repaires non révélés, missions secrètes, clés d'accès, données personnelles ou contenus du Notion privé. Un marqueur « caché » dans du code public n'est pas secret.

## Suite

1. Vérifier la mise en ligne de la V0.5 (sans surcouche fluviale).
2. Valider la composition de la carte à grande échelle et les informations destinées aux joueurs.
3. Développer séparément les couches d'ambiance/territoires publics, transports, lieux et interactions, en distinguant propositions et éléments validés.
4. Mettre à jour la carte sans publier de données confidentielles.
