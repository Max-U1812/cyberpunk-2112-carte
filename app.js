/* Paris 2112 — carte de démonstration publique. Aucune donnée MJ privée. */
(() => {
  const HOME = [48.8631, 2.3447];
  const ZOOM = 12;
  const labels = {all:"Tous",repere:"Repères",institution:"Institutions",sante:"Santé"};
  const list = document.getElementById("location-list");
  const filters = document.getElementById("filters");
  const search = document.getElementById("search");
  const counter = document.getElementById("counter");
  const reset = document.getElementById("reset-view");

  if (!window.L) {
    list.textContent = "Le moteur cartographique n'a pas pu être chargé. Vérifie ta connexion Internet.";
    return;
  }
  const map = L.map("map", {zoomControl:false,scrollWheelZoom:true}).setView(HOME,ZOOM);
  L.control.zoom({position:"bottomright"}).addTo(map);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom:19,
    attribution:'Données cartographiques &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    crossOrigin:true
  }).addTo(map);
  const markerGroup = L.layerGroup().addTo(map);

  /* V0.8 — sept macro-zones colorées. A–E suivent encore les arrondissements
     contemporains; la frontière F/G est une PROPOSITION de travail.
     Le contour extérieur a été accepté visuellement par M. */
  const zoneToggle = document.getElementById("toggle-zones");
  const zoneLegend = document.getElementById("zone-legend");
  const perimeterToggle = document.getElementById("toggle-perimeter");
  const perimeterExplainer = document.getElementById("perimeter-explainer");
  const zonePaintPane = map.createPane("zone-paint");
  zonePaintPane.style.zIndex = "330";
  zonePaintPane.style.pointerEvents = "none";
  const zonePane = map.createPane("zone-boundaries");
  zonePane.style.zIndex = "350";
  zonePane.style.pointerEvents = "none";
  const zoneLabelPane = map.createPane("zone-labels");
  zoneLabelPane.style.zIndex = "440";
  zoneLabelPane.style.pointerEvents = "none";
  const outsidePane = map.createPane("outer-mask");
  outsidePane.style.zIndex = "500";
  outsidePane.style.pointerEvents = "none";
  const perimeterPane = map.createPane("perimeter-border");
  perimeterPane.style.zIndex = "510";
  perimeterPane.style.pointerEvents = "none";

  const zoneGroup = L.layerGroup();
  const perimeterGroup = L.layerGroup();
  let zonesVisible = true;
  let perimeterVisible = true;
  let geographyReady = false;
  let perimeterBounds = null;
  const zoneInfo = [
    {id:"A", name:"Centre historique et populaire", color:"#559CAD", center:[48.8547,2.3435]},
    {id:"B", name:"Cœur des affaires", color:"#AA8BAF", center:[48.865,2.290]},
    {id:"C", name:"Nord industriel et transports", color:"#809FB5", center:[48.882,2.362]},
    {id:"D", name:"Est résidentiel et culturel", color:"#C09478", center:[48.851,2.397]},
    {id:"E", name:"Sud technologique et vertical", color:"#72AA93", center:[48.837,2.318]},
    {id:"F", name:"Couronne périurbaine", color:"#B5A16B", center:[48.960,2.300]},
    {id:"G", name:"Marges extérieures", color:"#A97465", center:[48.787,2.628]}
  ];

  zoneLegend.replaceChildren();
  const legendIntro = document.createElement("div");
  legendIntro.className = "zone-legend-title";
  legendIntro.textContent = "SEPT ZONES · PARIS 2112";
  zoneLegend.appendChild(legendIntro);
  for (const z of zoneInfo) {
    const row = document.createElement("div");
    row.className = "zone-legend-row";
    const dot = document.createElement("span");
    dot.className = "zone-legend-dot";
    dot.style.backgroundColor = z.color;
    const label = document.createElement("span");
    label.textContent = z.id + " · " + z.name;
    row.append(dot, label);
    zoneLegend.appendChild(row);
  }
  const zoneFoot = document.createElement("p");
  zoneFoot.className = "zone-legend-foot";
  zoneFoot.textContent = "A–E : contours 2026 indicatifs (Ville de Paris). F/G : séparation proposée, non validée. © Ville de Paris / ODbL.";
  zoneLegend.appendChild(zoneFoot);

  function syncLayers() {
    if (geographyReady) {
      if (zonesVisible) zoneGroup.addTo(map);
      else map.removeLayer(zoneGroup);
      if (perimeterVisible) perimeterGroup.addTo(map);
      else map.removeLayer(perimeterGroup);
    }
    zoneToggle.setAttribute("aria-pressed", String(zonesVisible));
    zoneToggle.textContent = zonesVisible ? "◫ MASQUER LES ZONES A–G" : "◫ AFFICHER LES ZONES A–G";
    zoneLegend.hidden = !zonesVisible || !geographyReady;
    perimeterToggle.setAttribute("aria-pressed", String(perimeterVisible));
    perimeterToggle.textContent = perimeterVisible ? "◇ AFFICHER L'EXTÉRIEUR" : "◇ MASQUER L'EXTÉRIEUR";
    perimeterExplainer.hidden = !perimeterVisible || !geographyReady;
  }
  zoneToggle.addEventListener("click", () => {
    zonesVisible = !zonesVisible;
    syncLayers();
  });
  perimeterToggle.addEventListener("click", () => {
    perimeterVisible = !perimeterVisible;
    syncLayers();
  });
  zoneToggle.disabled = true;
  perimeterToggle.disabled = true;
  syncLayers();

  /* V1.1 — navigation par zones pour les 7 raccordeurs.
     Pas de coordonnées d'atelier inventées : aucune épingle sur la carte. */
  const raccordeurDirectory = document.getElementById("raccordeur-directory");
  const raccordeurFeedback = document.getElementById("raccordeur-feedback");
  fetch("./data/raccordeurs-publics.json?v=11", {cache:"no-cache"})
    .then(response => {
      if (!response.ok) throw new Error("Raccordeurs HTTP " + response.status);
      return response.json();
    })
    .then(people => {
      if (!Array.isArray(people) || people.length !== 7 ||
          new Set(people.map(person => person.id)).size !== 7 ||
          people.some(person =>
            !person || typeof person.name !== "string" ||
            typeof person.id !== "string" ||
            person.precision !== "zone" ||
            !zoneInfo.some(zone => zone.id === person.zone) ||
            person.lat !== undefined || person.lng !== undefined
          )) throw new Error("Répertoire des raccordeurs invalide");
      raccordeurDirectory.replaceChildren();
      for (const person of people) {
        const zone = zoneInfo.find(zone => zone.id === person.zone);
        const row = document.createElement("div");
        row.className = "raccordeur-entry";
        const identity = document.createElement("div");
        identity.className = "raccordeur-identity";
        const name = document.createElement("span");
        name.className = "raccordeur-name";
        name.textContent = person.name;
        const sector = document.createElement("span");
        sector.className = "raccordeur-zone";
        sector.textContent = "ZONE " + zone.id + " · Atelier à localiser";
        identity.append(name, sector);
        const focus = document.createElement("button");
        focus.type = "button";
        focus.className = "raccordeur-focus";
        focus.textContent = "Voir zone " + zone.id;
        focus.setAttribute("aria-label",
          "Afficher la zone " + zone.id + " ; atelier de " + person.name + " non localisé");
        focus.addEventListener("click", () => {
          zonesVisible = true;
          syncLayers();
          map.closePopup();
          map.flyTo(zone.center, zone.id === "F" || zone.id === "G" ? 10 : 12,
            {duration:0.65});
          raccordeurFeedback.textContent = person.name + " : zone " + zone.id +
            " affichée. La position exacte de l'atelier n'est pas encore connue.";
          raccordeurFeedback.hidden = false;
        });
        row.append(identity, focus);
        raccordeurDirectory.appendChild(row);
      }
    })
    .catch(error => {
      console.warn("Répertoire raccordeurs indisponible",error);
      raccordeurDirectory.textContent = "Le répertoire des raccordeurs est indisponible.";
    });

  const fetchGeo = async path => {
    const response = await fetch(path, {cache:"no-cache"});
    if (!response.ok) throw new Error("Géographie HTTP " + response.status + " — " + path);
    return response.json();
  };
  Promise.all([
    fetchGeo("./data/zones-paris-provisoires.geojson?v=08"),
    fetchGeo("./data/zones-fg-provisoires-v08.geojson?v=08"),
    fetchGeo("./data/perimetre-proposition-v07.geojson?v=08")
  ])
  .then(([cityZones, outerZones, perimeter]) => {
    if (!Array.isArray(cityZones.features) || cityZones.features.length !== 20 ||
        !Array.isArray(outerZones.features) || outerZones.features.length !== 2 ||
        !Array.isArray(perimeter.features)) throw new Error("Sept zones : données incomplètes");
    const envelope = perimeter.features.find(feature => feature.geometry?.type === "Polygon");
    if (!envelope || envelope.geometry.coordinates[0]?.length < 8)
      throw new Error("Frontière extérieure introuvable");

    /* F et G, sous le Paris intramuros : polygones avec trous (Paris, puis F). */
    L.geoJSON(outerZones, {
      pane:"zone-paint",interactive:false,
      style: feature => ({
        color:feature.properties.fill, weight:2.2,opacity:.83,
        dashArray:"6 5",fillColor:feature.properties.fill,fillOpacity:.28,
        fillRule:"evenodd",lineJoin:"round"
      })
    }).addTo(zoneGroup);
    L.geoJSON(cityZones, {
      pane:"zone-boundaries",interactive:false,
      style: feature => ({
        color:feature.properties.fill,weight:1.35,opacity:.88,
        fillColor:feature.properties.fill,fillOpacity:.24,
        fillRule:"evenodd",lineJoin:"round"
      })
    }).addTo(zoneGroup);
    for (const z of zoneInfo) {
      L.marker(z.center, {
        interactive:false,keyboard:false,pane:"zone-labels",
        icon:L.divIcon({
          className:"zone-marker",
          html:'<span class="zone-letter" style="--zone-ink:' + z.color + '">' + z.id + '</span>',
          iconSize:[35,35],iconAnchor:[17,17]
        })
      }).addTo(zoneGroup);
    }

    /* Inverse masque : la géographie située hors de la frontière apparaît noire,
       sans supprimer les données de fond ni gêner l'usage des contrôles. */
    const borderCoords = envelope.geometry.coordinates[0].map(([lng,lat]) => [lat,lng]);
    const worldFrame = [[-85,-179],[-85,179],[85,179],[85,-179]];
    L.polygon([worldFrame,borderCoords], {
      pane:"outer-mask",interactive:false,
      stroke:false,fill:true,fillColor:"#050b12",fillOpacity:.98,
      fillRule:"evenodd",smoothFactor:0
    }).addTo(perimeterGroup);
    const border = L.polygon(borderCoords, {
      pane:"perimeter-border",interactive:false,
      color:"#e4b580",weight:2.8,opacity:.92,dashArray:"8 5",
      fill:false,lineCap:"round",lineJoin:"round"
    }).addTo(perimeterGroup);
    perimeterBounds = border.getBounds();
    geographyReady = true;
    zoneToggle.disabled = false;
    perimeterToggle.disabled = false;
    syncLayers();
    map.fitBounds(perimeterBounds,{padding:[22,22]});
  })
  .catch(error => {
    console.warn("Chargement de la géographie A–G impossible", error);
    zoneToggle.textContent = "⚠ ZONES A–G INDISPONIBLES";
    perimeterToggle.textContent = "⚠ CONTOUR INDISPONIBLE";
    zoneLegend.hidden = true;
    perimeterExplainer.hidden = true;
  });

  /* V0.9 — calques de lieux : registre extensible, sans faux établissements.
     Les catégories vides restent préparées et ne produisent pas de marqueurs. */
  const categories = [
    {id:"repere", label:"Repères", full:"Repères & monuments", icon:"◆", minZoom:8},
    {id:"institution", label:"Institutions", full:"Institutions publiques", icon:"⌂", minZoom:9},
    {id:"sante", label:"Santé", full:"Santé & hôpitaux", icon:"✚", minZoom:10},
    {id:"raccordeur", label:"Raccordeurs", full:"Ateliers de raccordeurs", icon:"⚙", minZoom:12},
    {id:"commerce", label:"Commerces", full:"Boutiques & commerces", icon:"▣", minZoom:13},
    {id:"transport", label:"Transports", full:"Transports & infrastructures", icon:"▤", minZoom:11}
  ];
  const byCategory = Object.fromEntries(categories.map(cat => [cat.id,cat]));
  const filterSummary = document.getElementById("filter-summary");
  const futureCategories = document.getElementById("future-categories");
  const zoomHint = document.getElementById("zoom-hint");
  let allPlaces = [];
  let activeCategories = null; // null = tous les calques disponibles.
  const escapeHtml = s => String(s ?? "").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

  const availableCategories = () => categories.filter(cat => allPlaces.some(place => place.category === cat.id));
  const isSelected = id => activeCategories === null || activeCategories.has(id);
  const searchValue = () => search.value.trim().toLocaleLowerCase("fr");
  const matchingPlaces = () => {
    const query = searchValue();
    return allPlaces.filter(place =>
      isSelected(place.category) &&
      (!query || [place.name,place.zone,place.description,byCategory[place.category].full]
        .join(" ").toLocaleLowerCase("fr").includes(query))
    );
  };

  function updateFilters() {
    const available = availableCategories();
    filters.replaceChildren();
    const allButton = document.createElement("button");
    allButton.type = "button";
    allButton.className = "filter" + (activeCategories === null ? " active" : "");
    allButton.setAttribute("aria-pressed", String(activeCategories === null));
    allButton.textContent = "Tous · " + allPlaces.length;
    allButton.addEventListener("click", () => {
      activeCategories = null;
      updateFilters();
      renderPlaces();
    });
    filters.appendChild(allButton);
    for (const cat of available) {
      const count = allPlaces.filter(place => place.category === cat.id).length;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "filter filter-" + cat.id +
        (activeCategories !== null && activeCategories.has(cat.id) ? " active" : "");
      button.setAttribute("aria-pressed", String(activeCategories !== null && activeCategories.has(cat.id)));
      button.textContent = cat.icon + " " + cat.label + " · " + count;
      button.addEventListener("click", () => {
        if (activeCategories === null) activeCategories = new Set([cat.id]);
        else if (activeCategories.has(cat.id)) activeCategories.delete(cat.id);
        else activeCategories.add(cat.id);
        if (activeCategories && activeCategories.size === available.length) activeCategories = null;
        updateFilters();
        renderPlaces();
      });
      filters.appendChild(button);
    }
    const waiting = categories.filter(cat => !available.some(x => x.id === cat.id));
    futureCategories.textContent = waiting.length
      ? "CALQUES À VENIR · " + waiting.map(cat => cat.label).join(" · ")
      : "TOUS LES CALQUES SONT DISPONIBLES";
    filterSummary.textContent = activeCategories === null
      ? "Toutes les catégories disponibles sont affichées. Sélectionne une catégorie, puis d'autres pour les combiner."
      : activeCategories.size
        ? activeCategories.size + " catégorie(s) sélectionnée(s). Clique « Tous » pour réinitialiser."
        : "Aucune catégorie sélectionnée. Clique « Tous » pour rétablir les lieux.";
  }

  function placePopup(place) {
    const cat = byCategory[place.category];
    const sector = place.precision === "secteur";
    const anchor = sector && place.anchor
      ? '<div class="popup-anchor">REPÈRE DE SECTEUR · ' + escapeHtml(place.anchor) + '</div>' : '';
    const note = sector
      ? "La position du marqueur situe uniquement le secteur validé. Le bâtiment exact de 2112 n'est pas encore fixé."
      : place.precision === "historique"
        ? "Point placé sur l'emplacement géographique historique, conservé dans le lore de Paris 2112. L'architecture peut avoir changé."
        : "Emplacement géographique indicatif ; aucune adresse fictive définitive n'est présumée.";
    return '<div class="popup-eyebrow">ZONE ' + escapeHtml(place.zone) + ' · ' + escapeHtml(cat.full) + '</div>' +
      '<h3 class="popup-title">' + escapeHtml(place.name) + '</h3>' +
      '<div class="popup-desc">' + escapeHtml(place.description) + '</div>' +
      anchor +
      '<div class="popup-note">' + escapeHtml(note) + '</div>';
  }

  function markerFor(place) {
    const cat = byCategory[place.category];
    return L.marker([place.lat,place.lng], {
      title:place.name,
      keyboard:true,
      icon:L.divIcon({
        className:"custom-icon",
        html:'<div class="pin ' + cat.id + '"><span aria-hidden="true">' + cat.icon + '</span></div>',
        iconSize:[28,28],iconAnchor:[14,30],popupAnchor:[0,-22]
      })
    }).bindPopup(placePopup(place),{maxWidth:280});
  }

  /* Agrégation légère en pixels : pas de dépendance ni de requête externe.
     Les clusters se recalculent à chaque changement de zoom, pas à chaque mouvement. */
  function renderMarkers(filtered) {
    markerGroup.clearLayers();
    const zoom = map.getZoom();
    const searching = Boolean(searchValue());
    const eligible = filtered.filter(place => searching || zoom >= byCategory[place.category].minZoom);
    const hiddenAtZoom = filtered.length - eligible.length;
    const maxDistance = zoom <= 10 ? 48 : zoom <= 12 ? 42 : zoom <= 14 ? 35 : 28;
    const groups = [];

    for (const place of eligible) {
      const point = map.latLngToLayerPoint([place.lat,place.lng]);
      let group = groups.find(g =>
        Math.hypot(g.px-point.x,g.py-point.y) < maxDistance
      );
      if (!group) {
        group = {items:[],px:point.x,py:point.y,lat:0,lng:0};
        groups.push(group);
      }
      group.items.push(place);
      const n = group.items.length;
      group.px += (point.x-group.px)/n;
      group.py += (point.y-group.py)/n;
      group.lat += (place.lat-group.lat)/n;
      group.lng += (place.lng-group.lng)/n;
    }

    for (const group of groups) {
      if (group.items.length === 1) {
        markerFor(group.items[0]).addTo(markerGroup);
        continue;
      }
      const names = group.items.map(place => place.name);
      const cluster = L.marker([group.lat,group.lng], {
        title:group.items.length + " lieux : " + names.join(", "),
        keyboard:true,
        icon:L.divIcon({
          className:"cluster-icon",
          html:'<span class="cluster-count">' + group.items.length + '</span>',
          iconSize:[37,37],iconAnchor:[18,18],popupAnchor:[0,-17]
        })
      }).addTo(markerGroup);
      const popupText = '<div class="popup-eyebrow">REGROUPEMENT · ' + group.items.length + ' LIEUX</div>' +
        '<h3 class="popup-title">Lieux à proximité</h3>' +
        '<div class="cluster-popup-names">' + names.map(escapeHtml).join('<span class="cluster-sep"> · </span>') + '</div>' +
        '<div class="popup-note">Sélectionne un lieu dans le répertoire ou rapproche la carte pour les distinguer.</div>';
      cluster.on("click", () => {
        if (map.getZoom() < 16) {
          map.flyTo([group.lat,group.lng],Math.min(16,map.getZoom()+2),{duration:.55});
        } else {
          L.popup({maxWidth:280}).setLatLng([group.lat,group.lng])
            .setContent(popupText).openOn(map);
        }
      });
    }
    if (filtered.length === 0) {
      zoomHint.textContent = activeCategories?.size === 0
        ? "Aucun calque actif. Clique « Tous » pour retrouver les repères."
        : "Aucun lieu ne correspond aux filtres ou à la recherche.";
    } else if (hiddenAtZoom > 0) {
      zoomHint.textContent = eligible.length + " lieu(x) sur la carte · " +
        hiddenAtZoom + " lieu(x) apparaîtront en zoomant. Le répertoire reste accessible.";
    } else if (groups.length < eligible.length) {
      zoomHint.textContent = eligible.length + " lieux référencés · " + groups.length +
        " marqueur(s) visibles après regroupement. Clique sur un nombre pour zoomer.";
    } else {
      zoomHint.textContent = eligible.length + " lieu(x) affiché(s) · zoome pour plus de détails.";
    }
  }

  function renderPlaces() {
    const filtered = matchingPlaces();
    list.replaceChildren();
    counter.textContent = String(filtered.length).padStart(2,"0");
    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = allPlaces.length === 0
        ? "Chargement des lieux..."
        : "Aucun lieu ne correspond à la sélection.";
      list.appendChild(empty);
      renderMarkers(filtered);
      return;
    }
    for (const place of filtered) {
      const cat = byCategory[place.category];
      const button = document.createElement("button");
      button.type = "button";
      button.className = "location";
      button.dataset.kind = place.category;
      const code = document.createElement("span");
      code.className = "location-code";
      code.textContent = cat.icon;
      code.setAttribute("aria-hidden","true");
      const content = document.createElement("span");
      const title = document.createElement("span");
      title.className = "location-name";
      title.textContent = place.name;
      const meta = document.createElement("span");
      meta.className = "location-meta";
      meta.textContent = "ZONE " + place.zone + " · " + cat.full +
        (place.precision === "secteur" ? " · Repère de secteur" : "");
      content.append(title,meta);
      button.append(code,content);
      button.addEventListener("click", () => {
        const newZoom = Math.max(map.getZoom(),cat.minZoom,15);
        const open = () => L.popup({maxWidth:280})
          .setLatLng([place.lat,place.lng]).setContent(placePopup(place)).openOn(map);
        if (map.getZoom() >= newZoom && map.getCenter().distanceTo([place.lat,place.lng]) < 30) {
          open();
        } else {
          map.once("moveend",open);
          map.flyTo([place.lat,place.lng],newZoom,{duration:.7});
        }
      });
      list.appendChild(button);
    }
    renderMarkers(filtered);
  }

  reset.addEventListener("click", () => {
    map.closePopup();
    if (perimeterBounds) map.fitBounds(perimeterBounds,{padding:[22,22]});
    else map.flyTo(HOME,ZOOM,{duration:.7});
  });
  search.addEventListener("input", renderPlaces);
  map.on("zoomend", () => renderMarkers(matchingPlaces()));
  updateFilters();
  fetch("./data/lieux-publics.json?v=10", {cache:"no-cache"})
    .then(r => {if (!r.ok) throw new Error("HTTP " + r.status);return r.json();})
    .then(data => {
      if (!Array.isArray(data)) throw new Error("Liste de lieux invalide");
      allPlaces = data.filter(place =>
        place && typeof place.name === "string" &&
        typeof place.description === "string" &&
        typeof place.zone === "string" &&
        typeof place.lat === "number" && Number.isFinite(place.lat) &&
        typeof place.lng === "number" && Number.isFinite(place.lng) &&
        place.lat >= -90 && place.lat <= 90 && place.lng >= -180 && place.lng <= 180 &&
        (place.precision == null || ["secteur","historique"].includes(place.precision)) &&
        Boolean(byCategory[place.category])
      );
      updateFilters();
      renderPlaces();
    })
    .catch(error => {
      console.warn("Répertoire de lieux indisponible",error);
      list.innerHTML = '<div class="empty">Impossible de charger les repères. Recharge la page.</div>';
      counter.textContent = "—";
      zoomHint.textContent = "Données des lieux indisponibles.";
    });
  window.addEventListener("resize",()=>map.invalidateSize());
})();
