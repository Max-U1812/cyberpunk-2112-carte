# Cyberpunk 2112 — Carte interactive de Paris

**Prototype public V1.6.1 — 94 lieux, dont deux établissements indépendants de PNJ rencontrés** du jeu de rôle original *Cyberpunk 2112*.

**Ouvrir la carte :** https://max-u1812.github.io/cyberpunk-2112-carte/

## Répertoire public : 94 lieux

Les lieux présents dans la carte correspondent à la proposition géographique approuvée par M, sans publication de secrets du MJ.

| Catégorie cartographique | Marqueurs |
| --- | ---: |
| Repères et monuments historiques | 10 |
| Institutions publiques (DSU, CMS, AMP, ARCHE, Exovie, La Fosse) | 10 |
| Hôpitaux publics majeurs | 4 |
| Directions parisiennes des sept corporations | 7 |
| Ateliers des raccordeurs nommés | 7 |
| Commerces et services (54 enseignes + 2 établissements indépendants) | 56 |
| **TOTAL** | **94** |

**Les 54 établissements commerciaux** comprennent : 8 fast-foods, 5 supérettes, 6 cafés/bars, 7 enseignes de vêtements, 3 armureries, 5 magasins d'électronique, 5 points de mobilité/garages, 3 pharmacies, 4 enseignes d'occasion, 4 hébergements et 4 lieux de loisirs. Il s'agit d'une **première succursale de référence par marque**, et non du nombre total de ses magasins dans toute la métropole.

**Sept raccordeurs canoniques :** Diego Salazar (A), Élio Varenne (B), Kwame Mensah (C), Ethan Brooks (C), Samira El Mansouri (D), Lin Yuxi (E), Irena Vuković (F).

**Directions corporatives :** Wexler (A, Les Halles), Komtek (B, Arc de Gloire), Axiome (B, Concorde), Bluewake (C, Bassin de la Villette), Kantara (D, Bercy), Takahira (E, Bibliothèque François-Mitterrand), Synvolt (E, Montparnasse). Ce sont des **sièges parisiens, pas nécessairement mondiaux**.

## V1.6.1 — Deux lieux récurrents de la campagne (6 décembre 2026)

Deux repères publics ont été ajoutés aux **92 lieux existants**, sans déplacer les anciens points ni modifier les zones, quartiers et lignes express :

- **Quincaillerie d’Alex Papadopoulos**, zone A, secteur de la **rue Berger · Les Halles** (48.8626, 2.3471), fournitures techniques et atelier indépendant.
- **Cybercafé de Maya Tanaka — Studio DS**, zone A, secteur de la **rue des Gravilliers · Arts-et-Métiers** (48.8639, 2.3572), cybercafé et studio de danses sensorielles.

**94 points cartographiés = 20 lieux publics de base + 74 implantations** (dont **56 commerces et services**). Les deux nouveaux établissements ont des fiches de lieu publiques (data/fiches-lieux-v16.json) et des types de commerces dédiés. Les coordonnées désignent un **secteur de jeu, pas une entrée d'immeuble** ; la proximité est compatible avec l'intention narrative d'un trajet d'environ cinq à six minutes en voiture, sans constituer une mesure de temps réel. Aucun secret du MJ, inventaire de boutique, capacité cachée, information sur le construct ou disponibilité automatique n'a été publié.

La section V1.6 ci-dessous conserve le détail historique du lot initial de 92 lieux.

## V1.6 — Fiches de lieux enrichies

**Objectif :** rendre les 92 lieux déjà référencés immédiatement utiles aux joueurs, **sans déplacer un point, changer une enseigne ou inventer de stocks, prix de boutique ou règles d'accès**.

### Contenu des fiches

- **92 profils indépendants** dans `data/fiches-lieux-v16.json`, chacun rattaché à un identifiant public existant. Les **54 commerces** utilisent leur spécialité et leur gamme validées ; les **7 raccordeurs** présentent leurs prestations propres ; les **4 hôpitaux** leurs dominantes de soins ; les **10 institutions**, **7 directions corporatives** et **10 repères historiques** leur rôle déjà documenté.
- Clic sur une épingle ou un lieu du répertoire : **nom, zone, secteur, spécialité, description, services/activités**, gamme lorsqu'elle est connue, puis notes de contexte et prudences sur la géolocalisation.
- La **recherche** trouve désormais également les spécialités et activités des fiches (exemple : « Double Croûte » retrouve CROÛTE), sans modifier les catégories et filtres existants.
- Pour les **3 armureries, 7 raccordeurs et 5 enseignes de véhicules/garages**, un lien ciblé ouvre le **catalogue correspondant du Marché du Terminal** dans Notion : armes/grenades, cyber-implants, ou véhicules. **Ce lien est purement consultatif : aucune réservation, disponibilité locale, acquisition ni accès à un grade n'en découle.** Le partage des pages Notion détermine si la consultation est possible.
- Le popup possède un **défilement interne** et une largeur bornée pour éviter de cacher toute la carte sur les petits écrans.
- **Chargement indépendant et non bloquant** : si `fiches-lieux-v16.json` n'est pas accessible, les 92 lieux et leurs anciennes descriptions restent disponibles.

### Garanties de cohérence

- Activités et gammes des marques tirées des décisions validées dans **Paris 2112 — enseignes commerciales et identités visuelles** ; compétences des raccordeurs tirées du **casting final validé** ; profils publics DSU, CMS, hôpitaux et La Fosse tirés des références Notion canoniques.
- Le **Marché** du Terminal est un catalogue de consultation et non un inventaire physique commun à toutes les succursales ; la rareté des armes, l'autorisation du MJ, les grades et les contacts restent déterminants.
- Pas de nouveaux établissements, emplois, secrets MJ, offres inventées, tarifs, heures d'ouverture, capacité de stock ou règles juridiques imposées.
- Les **15 quartiers**, **7 zones**, **4 lignes express et 24 stations**, ainsi que l'intégralité des **92 lieux**, ne changent pas.
- La géométrie des quartiers et des points demeure schématique : V1.6 n'entérine aucun numéro de rue ou seuil administratif.

**Vérifications automatisées :** 92 profils pour 92 identifiants distincts ; vérification des catégories et champs ; syntaxe JavaScript et CSS ; correspondance HTML/JavaScript ; recherche par spécialité ; armurerie, raccordeur, hôpital, siège corpo et monument ; filtres et réinitialisation ; maintien des quartiers et transports ; test de chargement dégradé (fiches indisponibles, carte de base toujours fonctionnelle).

**Limite :** les tests sont réalisés sur code et moteur simulé. Le rendu visuel en navigateur et les droits d'accès des joueurs aux pages Notion liées nécessitent un contrôle utilisateur. L'interface ne sait pas si un compte a accès à un catalogue privé.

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

## Réseau de transport — V1.4 (lignes X1–X4 conservées)

**M a validé quatre axes express structurants**, soit **24 stations de secteur uniques et 13 stations de correspondance**. Il ne s'agit **pas** de tout le métro de 2112 : le lore définit un réseau extrêmement étendu, bien plus dense qu'aujourd'hui, dont les dessertes locales restent à développer.

| Ligne | Identité | Couleur | Stations principales |
| --- | --- | --- | --- |
| **X1** | La Transversale · Ouest / Est | Cyan `#11A6BE` | Courbevoie → Arc de Gloire → Saint-Lazare → Opéra → Châtelet–Les Halles → République → Bastille → Nation → Vincennes |
| **X2** | La Méridienne · Nord / Sud | Ambre `#E7A338` | Saint-Ouen → Montmartre (Lamarck-Caulaincourt) → Gare du Nord → Châtelet–Les Halles → Saint-Michel → Montparnasse → Place d'Italie → Ivry |
| **X3** | L'Artère · Nord-Est / Sud-Est | Vert `#63B78D` | Aubervilliers → Bassin de la Villette → Gare de l'Est → République → Bastille → Gare de Lyon → Bercy → Bibliothèque François-Mitterrand → Ivry |
| **X4** | La Ceinture · Boucle | Mauve `#B17DDF` | Saint-Ouen → Gare du Nord → Bassin de la Villette → Ménilmontant → Nation → Bercy → Bibliothèque François-Mitterrand → Place d'Italie → Montparnasse → Trocadéro → Arc de Gloire → **retour à Saint-Ouen** |

**Correspondances (13) :** Arc de Gloire, Châtelet–Les Halles, République, Bastille, Nation, Saint-Ouen, Gare du Nord, Montparnasse, Place d'Italie, Ivry-sur-Seine, Bassin de la Villette, Bercy et Bibliothèque François-Mitterrand.

### Correctifs ergonomiques V1.3.1

- **Suppression totale** des quatre corridors routiers du fichier de données et du JavaScript, ainsi que du bouton et des styles dédiés ; seuls les tracés du métro express subsistent.
- Hauteur de l'application **limitée à celle de la fenêtre**, avec défilement indépendant du répertoire des 92 lieux à gauche. Le volume du répertoire n'agrandit plus la carte.
- Panneau de droite **plafonné en hauteur**, à défilement interne. Les explications longues du périmètre et la légende A–G sont désormais **repliées par défaut** et peuvent être ouvertes à la demande.
- Bouton **Recentrer** déplacé vers le haut à gauche de la carte, sous l'indicateur de secteur, sur ordinateur et mobile.
- Sur petits écrans, filtres horizontaux défilables et répertoire compact pour préserver une surface cartographique exploitable.

### Commandes de la carte

- Le **métro express est visible par défaut**, mais un bouton dédié permet de le masquer entièrement.
- Chaque **ligne X1–X4** dispose d'une commande pour l'afficher ou la masquer individuellement ; les correspondances s'adaptent aux lignes visibles.
- Les voies colorées restent visibles en vue générale ; **les symboles des stations apparaissent à partir du zoom 11** pour éviter la saturation.
- Un menu « **Localiser une station…** » donne accès aux 24 points et à leurs fiches : zone, secteur, lignes desservies, correspondances.
- « **Voir le réseau** » recadre la carte sur les lignes actuellement sélectionnées.
- Les **92 lieux du répertoire** restent distincts des 24 pôles de transport et ne sont ni remplacés ni artificiellement comptés une seconde fois.

**Statut cartographique :** les stations sont placées au niveau de secteurs référencés sur le fond 2026. **Les segments entre les stations sont des tracés schématiques**, pas des tunnels définitifs ni des voies réelles. Ni les tarifs, ni les horaires, ni la forme des rames, ni les autres lignes locales n'ont été fixés. Le métro dominant, les autobus très minoritaires et les grandes gares modernisées restent le cadre déjà approuvé.

## V1.4 — audit et corrections de stabilité

**Périmètre :** stabilisation technique et ergonomie uniquement. Les **92 lieux, 7 zones et 4 lignes / 24 stations / 13 correspondances canoniques** restent inchangés. Aucun retour des axes routiers et aucune donnée privée de MJ.

**Corrections appliquées :**

- Colonne gauche divisée en deux régions réellement indépendantes : **recherche/filtres** (défilement propre si la fenêtre est basse) et **répertoire** (défilement propre, espace minimal réservé à la liste).
- Filtres légèrement compactés, sections ajustées aux petits écrans et retour au **début du répertoire lors d'un changement de recherche ou de filtre**.
- Commandes de la carte portées au premier plan, au-dessus des couches Leaflet (marqueurs et contrôles natifs), pour éviter des boutons recouverts ou inaccessibles.
- Les stations de métro sont maintenant au-dessus des épingles de lieux, sans supprimer les épingles.
- Les **trois tronçons partagés** (République–Bastille X1/X3 ; Montparnasse–Place d'Italie X2/X4 ; Bercy–Bibliothèque François-Mitterrand X3/X4) affichent les deux couleurs en segments alternés quand les lignes concernées sont activées.
- Les compteurs de stations et correspondances s'adaptent aux lignes visibles ; le bouton « Voir le réseau » est désactivé si aucune ligne n'est sélectionnée.
- Le bouton « Recentrer » reste accessible en haut à gauche ; il se réduit à son symbole sur les écrans très étroits, avec un nom accessible pour les lecteurs d'écran.
- En cas de sélection rapide de plusieurs lieux/stations, les anciennes ouvertures de fiches en attente sont annulées afin de ne pas afficher le mauvais lieu ; le cadrage initial du périmètre ne doit pas annuler une navigation utilisateur déjà commencée.
- Les contenus des popups peuvent retourner à la ligne sur petit écran.

**Vérifications automatisées :** syntaxe JavaScript, correspondance des identifiants HTML/JS, structure des panneaux, ordre des couches, intégrité des données publiques, 92/92 lieux, filtres (3 armureries, 1 en zone B), remises à zéro, quatre lignes individuelles, 24 stations, comptage des correspondances visibles, absence d'axes routiers et navigation par station. Simulation des interactions sans avertissement JavaScript.

**Limite explicite :** les tests ci-dessus sont des analyses de code et des simulations du moteur Leaflet. Un test visuel du site complet dans un vrai navigateur, pour les tailles d'écran de M, reste nécessaire avant d'affirmer que tous les problèmes de superposition sont résolus. Il ne faut pas présenter cette version comme visuellement certifiée tant que ce contrôle n'a pas été effectué.

### Contrôle visuel manuel à effectuer avant de passer à la V1.5

1. Sur le Mac : vérifier le répertoire et les filtres à fenêtre normale, réduite en largeur et réduite en hauteur ; les deux panneaux doivent rester utilisables.
2. Sur la carte : ouvrir les légendes, masquer/afficher zones et métro, tester X1 puis X3 ensemble sur République–Bastille, puis X2 et X4 sur Montparnasse–Place d'Italie.
3. Depuis le répertoire : choisir un lieu, puis un autre immédiatement ; seul le dernier doit ouvrir une fiche. Tester également une station et « Recentrer ».
4. Si possible, vérifier la carte sur téléphone : bouton Recentrer, sélecteur de stations, filtres et défilement dans chaque panneau.

## V1.5 — Les quinze quartiers de Paris 2112

**Validation de M :** les descriptions des 15 quartiers sont approuvées pour les sept zones. Les 3 périmètres pilotes de la zone A ont été conservés **sans aucune modification** ; les 12 autres quartiers ont été ajoutés dans une seule mise à jour. Toutes les limites restent **des périmètres schématiques de travail**, non administratifs, susceptibles d'être ajustés après examen visuel.

| Zone | Quartiers inclus | Nombre |
| --- | --- | ---: |
| **A** · Centre historique et populaire | Les Halles Basses ; Rives Civiques ; Passages Saint-Michel | 3 |
| **B** · Cœur des affaires | Axe de Gloire ; Haussmann-Concorde | 2 |
| **C** · Nord industriel et transports | Nœud Magenta ; Villette Technique ; Montmartre Haute | 3 |
| **D** · Est résidentiel et culturel | Bastille-Charonne ; Belleville-Ménilmontant ; Bercy-Nation | 3 |
| **E** · Sud technologique et vertical | Montparnasse Stratifiée ; Tolbiac-France | 2 |
| **F** · Couronne périurbaine | Ateliers de Saint-Ouen | 1 |
| **G** · Marges extérieures | Lisières de Gonesse | 1 |
| **TOTAL** | **15 quartiers** | **15** |

### Interactions et lisibilité

- Bouton « **Masquer/Afficher les quartiers** » indépendant des calques de zones A–G et des quatre lignes de métro X1–X4.
- **Contours colorés et cliquables dès le zoom 11** ; étiquettes de noms à partir du **zoom 13**, avec prévention des chevauchements : une étiquette peut être omise si elle masquerait une autre, mais son quartier reste accessible.
- **Menu « Explorer les 15 quartiers »** replié par défaut dans la colonne droite. Les quartiers sont **regroupés par zone A–G**, avec une liste à défilement interne limitée en hauteur.
- Cliquer sur un quartier dans le menu recadre la carte et ouvre sa fiche : **description, architecture, ambiance et repères**.
- Les 15 zones de quartier ne représentent pas un découpage administratif exhaustif : ce sont des **cœurs urbains pilotes**. L'espace entre deux polygones n'est donc ni inaccessible ni sans quartier.
- Les descriptions soulignent la **mixité des populations** et les activités multiples plutôt que la séparation des classes sociales.

### Préservations et contrôles

- **92 lieux publics préservés**, sans déplacement, changement de nom ou nouvelle adresse.
- **24 stations de métro et 4 lignes X1–X4 préservées**, avec leurs 13 correspondances.
- **7 macro-zones et périmètre extérieur préservés** ; les 3 quartiers A d'origine sont identiques dans les données.
- **Aucun chevauchement** entre les 15 polygones ; contrôles des frontières (60 échantillons par segment), de points intérieurs, des centres et de l'appartenance à la bonne zone A–G.
- **Haussmann-Concorde** reste à l'intérieur de B, avec les deux directions d'Axiome et d'Exovie ; **Bercy-Nation** reste en D et inclut Kantara. Les formes sont des corridors urbains schématiques, pas des limites de rues définitives.
- **Lisières de Gonesse** se trouve dans G selon le découpage actuel ; **La Fosse reste en F** et n'est pas incorporée au quartier G. La séparation entre F et G demeure **provisoire** et ne doit pas être présentée comme une frontière canonique.
- Aucun quartier secret, repaire de gang, scénario non révélé ou information réservée au MJ n'est ajouté au dépôt public.

**Fichier de données :** `data/quartiers-pilotes-v15.geojson` (nom conservé pour maintenir le chargement existant), contenant désormais **15** fonctionnalités GeoJSON et leurs descriptions publiques.

**Limite de validation :** les contrôles géographiques et les interactions simulées ne remplacent pas une inspection réelle du rendu cartographique, notamment des noms à zoom 13, des corridors B/D et des calques sur mobile. Une passe de validation visuelle par M reste nécessaire avant de déclarer les limites définitives.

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
- `data/reseau-transport-v13.json` : quatre lignes express X1–X4, 24 stations et 13 correspondances, **sans corridors routiers**.
- `data/quartiers-pilotes-v15.geojson` : **15 contours de quartiers non administratifs A–G**, leurs fiches publiques et leurs centres de navigation (nom historique du fichier conservé).
- `data/fiches-lieux-v16.json` : **92 profils publics de services et de spécialités**, chargés séparément de la géographie et du répertoire.
- `data/lieux-publics.json` : 20 lieux publics, dont les monuments, institutions déjà référencées et hôpitaux.
- `data/implantations-v12.json` : **72 implantations supplémentaires** : 54 boutiques, 7 raccordeurs, 4 institutions et 7 directions corporatives.
- `data/zones-paris-provisoires.geojson` : arrondissements contemporains simplifiés, zones A–E.
- `data/zones-fg-provisoires-v08.geojson` : polygones F/G **non canoniques**.
- `data/perimetre-proposition-v07.geojson` : enveloppe géographique générale de travail.

L'ancien répertoire de raccordeurs sans coordonnées (`data/raccordeurs-publics.json`) est remplacé par le fichier unifié `data/implantations-v12.json`. Les sept noms/zones sont intégralement conservés.

## Vérifications de la V1.2 à la V1.6

**Contrôles de données réalisés :**
- 20 + 72 = **92 lieux**, 92 identifiants distincts.
- Respect exact des 54 enseignes et des sept raccordeurs approuvés.
- Concordance des 11 sous-catégories de commerce et de leurs effectifs.
- Chaque point appartient au polygone de sa **zone déclarée**.
- Aucun point à l'extérieur de l'enveloppe cartographique générale.
- Contrôles de syntaxe JavaScript, correspondance des identifiants entre le code et l'interface, absence de doublons HTML.
- Test d'exécution simulée : **92 → 54 commerces → 3 armureries → 1 armurerie en zone B → 92 après réinitialisation**.

**V1.3–V1.3.1 — contrôles supplémentaires :** 24 stations uniques, 13 correspondances, quatre lignes dont X4 bouclée ; appartenance de chaque station à sa zone A–F, aucun point hors du périmètre ; correspondance des identifiants DOM ; syntaxe JavaScript ; simulation d'exécution des boutons de calques métro, du sélecteur de stations, de la recherche et du répertoire 92/92, sans erreur JavaScript ni chargement manquant.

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

## Prochaines étapes (roadmap approuvée)

1. **Clôturer V1.4** : contrôle visuel par M sur Mac et, si possible, sur mobile ; corriger uniquement les éventuelles anomalies restantes.
2. **Clôturer V1.5** : vérifier visuellement les 15 quartiers en zones A–G sur ordinateur et mobile ; ajuster les formes uniquement si nécessaire, sans déplacer les implantations ni transformer les frontières schématiques en canon.
3. **Clôturer V1.6** : valider sur le site les fiches publiques enrichies et vérifier qu'un joueur autorisé peut ouvrir le Marché du Terminal depuis les liens intégrés.
4. **V1.7 — Terminal 2112** : accès à la carte depuis Notion, si l'intégration est confortable.
5. **V1.8 et suivantes** : métro local, tests de jeu et identité cartographique 2112 renforcée ; conserver le découplage strict entre carte publique et données privées MJ.
