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

  /* Ne pas réinitialiser la vue sur le périmètre si un utilisateur a déjà
     demandé une navigation avant le chargement de la géographie. */
  let navigatedBeforeGeography = false;
  map.on("movestart", () => { navigatedBeforeGeography = true; });

  /* Une sélection rapide de plusieurs lieux ne doit pas ouvrir une ancienne
     fiche lorsque le mouvement de carte suivant se termine. */
  let pendingPopup = null;
  function cancelPendingPopup() {
    if (pendingPopup) map.off("moveend",pendingPopup);
    pendingPopup = null;
  }
  function focusOnPlace(lat,lng,zoom,popupContent,maxWidth=300) {
    cancelPendingPopup();
    const open = () => {
      map.off("moveend",open);
      pendingPopup = null;
      L.popup({maxWidth}).setLatLng([lat,lng])
        .setContent(popupContent).openOn(map);
    };
    if (map.getZoom() >= zoom &&
        map.getCenter().distanceTo([lat,lng]) < 30) {
      open();
    } else {
      pendingPopup = open;
      map.on("moveend",open);
      map.flyTo([lat,lng],zoom,{duration:.7});
    }
  }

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
    if (!navigatedBeforeGeography) map.fitBounds(perimeterBounds,{padding:[22,22]});
  })
  .catch(error => {
    console.warn("Chargement de la géographie A–G impossible", error);
    zoneToggle.textContent = "⚠ ZONES A–G INDISPONIBLES";
    perimeterToggle.textContent = "⚠ CONTOUR INDISPONIBLE";
    zoneLegend.hidden = true;
    perimeterExplainer.hidden = true;
  });

  /* V1.3 — quatre lignes express structurantes (non totalité du métro 2112).
     Les tracés relient des secteurs de pôles sans représenter des tunnels
     définitifs ni des durées de transport. */
  const transportToggle = document.getElementById("toggle-metro");
  const metroPanel = document.getElementById("metro-panel");
  const metroLines = document.getElementById("metro-lines");
  const metroSummary = document.getElementById("metro-summary");
  const transportStatus = document.getElementById("transport-status");
  const stationJump = document.getElementById("station-jump");
  const metroFocus = document.getElementById("metro-focus");
  const railPane = map.createPane("metro-routes");
  railPane.style.zIndex = "415";
  const metroStationPane = map.createPane("metro-stations");
  metroStationPane.style.zIndex = "625";
  const metroGroup = L.layerGroup();
  let transportData = null;
  let metroVisible = true;
  let enabledLines = new Set();
  const safeText = s => String(s ?? "").replace(/[&<>"']/g,ch=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
  const linesForStation = station => transportData.lines
    .filter(line => line.stops.includes(station.id));
  const stationPopup = station => {
    const served = linesForStation(station);
    const chips = served.map(line =>
      '<span class="metro-popup-line" style="border-color:'+line.color+';color:'+line.color+'">'+
      safeText(line.id)+'</span>').join(" ");
    return '<div class="popup-eyebrow">MÉTRO EXPRESS · ZONE '+safeText(station.zone)+'</div>'+
      '<h3 class="popup-title">'+safeText(station.name)+'</h3>'+
      '<div class="metro-popup-lines">'+chips+
      (served.length>1 ? ' <span>· correspondance</span>' : '')+'</div>'+
      '<div class="popup-anchor">SECTEUR · '+safeText(station.sector)+'</div>'+
      '<div class="popup-note">Station structurante de référence. Emplacement exact, accès, tracé souterrain et horaires non définis en 2112.</div>';
  };
  function renderMetro() {
    metroGroup.clearLayers();
    if (!transportData || !metroVisible) {
      map.removeLayer(metroGroup);
      return;
    }
    const stationsById = new Map(transportData.stations.map(s=>[s.id,s]));
    for (const line of transportData.lines) {
      if (!enabledLines.has(line.id)) continue;
      const coords = line.stops.map(id => {
        const station = stationsById.get(id);
        return [station.lat,station.lng];
      });
      L.polyline(coords,{
        pane:"metro-routes",color:"#091722",weight:9,
        opacity:.86,interactive:false,lineJoin:"round",lineCap:"round"
      }).addTo(metroGroup);
      L.polyline(coords,{
        pane:"metro-routes",color:line.color,weight:4.7,
        opacity:.94,lineJoin:"round",lineCap:"round"
      }).bindPopup('<div class="popup-eyebrow">RÉSEAU EXPRESS '+safeText(line.id)+'</div>'+
        '<h3 class="popup-title">'+safeText(line.name)+'</h3>'+
        '<div class="popup-desc">'+line.stops.map(id=>safeText(stationsById.get(id).name))
          .join(" · ")+'</div>'+
        '<div class="popup-note">Tracé schématique entre pôles. Aucun temps de trajet ni tunnel exact n’est fixé.</div>')
        .addTo(metroGroup);
    }
    /* Tronçons partagés : un rendu alterné rend les deux lignes visibles,
       même si leur chemin se superpose exactement sur la carte. */
    const shared = new Map();
    for (const line of transportData.lines) {
      if (!enabledLines.has(line.id)) continue;
      for (let i=1;i<line.stops.length;i++) {
        const a=line.stops[i-1],b=line.stops[i];
        const key=[a,b].sort().join("|");
        if (!shared.has(key)) shared.set(key,{a,b,lines:[]});
        shared.get(key).lines.push(line);
      }
    }
    for (const segment of shared.values()) {
      if (segment.lines.length<2) continue;
      const a=stationsById.get(segment.a);
      const b=stationsById.get(segment.b);
      const coords=[[a.lat,a.lng],[b.lat,b.lng]];
      L.polyline(coords,{
        pane:"metro-routes",color:"#071721",weight:8,
        opacity:.95,interactive:false,lineCap:"round"
      }).addTo(metroGroup);
      segment.lines.forEach((line,i) => {
        L.polyline(coords,{
          pane:"metro-routes",color:line.color,weight:5,
          opacity:1,dashArray:"12 12",dashOffset:String(i*12),
          interactive:false,lineCap:"butt"
        }).addTo(metroGroup);
      });
    }
    /* Les pôles apparaissent après zoom pour éviter 24 épingles en vue générale. */
    if (map.getZoom() >= 11) {
      for (const station of transportData.stations) {
        const served = linesForStation(station).filter(line=>enabledLines.has(line.id));
        if (!served.length) continue;
        const isTransfer = served.length > 1;
        const color = isTransfer ? "#fff0cb" : served[0].color;
        L.circleMarker([station.lat,station.lng],{
          pane:"metro-stations",radius:isTransfer?7:5,
          color,fillColor:"#0b1824",fillOpacity:1,
          weight:isTransfer?3:2,opacity:1
        }).bindTooltip(safeText(station.name)+" · "+safeText(served
          .map(l=>l.id).join(" / ")),{direction:"top",className:"metro-station-tooltip"})
          .bindPopup(stationPopup(station),{maxWidth:310})
          .addTo(metroGroup);
      }
    }
    metroGroup.addTo(map);
  }
  function refreshMetroControls() {
    transportToggle.disabled = !transportData;
    stationJump.disabled = !transportData;
    metroFocus.disabled = !transportData || !metroVisible || enabledLines.size===0;
    transportToggle.setAttribute("aria-pressed",String(metroVisible));
    transportToggle.textContent = metroVisible
      ? "▤ MASQUER LE MÉTRO EXPRESS" : "▤ AFFICHER LE MÉTRO EXPRESS";
    metroPanel.hidden = !metroVisible || !transportData;
    if (!transportData) return;
    metroLines.replaceChildren();
    for (const line of transportData.lines) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "metro-line-choice" +
        (enabledLines.has(line.id) ? " selected" : "");
      button.style.setProperty("--metro-color",line.color);
      button.textContent = line.id+" · "+line.name;
      button.setAttribute("aria-pressed",String(enabledLines.has(line.id)));
      button.title = "Afficher ou masquer "+line.id;
      button.addEventListener("click",() => {
        if (enabledLines.has(line.id)) enabledLines.delete(line.id);
        else enabledLines.add(line.id);
        refreshMetroControls();
        renderMetro();
      });
      metroLines.appendChild(button);
    }
    const selected = transportData.lines.filter(l=>enabledLines.has(l.id));
    const visibleStations = new Set(selected.flatMap(l=>l.stops));
    const visibleTransfers = transportData.stations.filter(station=>
      selected.filter(line=>line.stops.includes(station.id)).length>1).length;
    metroSummary.textContent = visibleStations.size+"/"+transportData.stations.length+
      " stations · "+visibleTransfers+" correspondances · "+
      enabledLines.size+"/"+transportData.lines.length+" lignes";
    transportStatus.textContent = "4 LIGNES EXPRESS";
  }
  transportToggle.addEventListener("click",() => {
    metroVisible = !metroVisible;
    refreshMetroControls();
    renderMetro();
  });
  metroFocus.addEventListener("click",() => {
    if (!transportData) return;
    cancelPendingPopup();
    const validIds = new Set(transportData.lines
      .filter(line=>enabledLines.has(line.id)).flatMap(line=>line.stops));
    const stations = transportData.stations.filter(s=>validIds.has(s.id));
    if (!stations.length) return;
    map.fitBounds(L.latLngBounds(stations.map(s=>[s.lat,s.lng])),{
      padding:[36,36],maxZoom:12
    });
  });
  stationJump.addEventListener("change",() => {
    if (!transportData || !stationJump.value) return;
    const station = transportData.stations.find(s=>s.id===stationJump.value);
    if (!station) return;
    metroVisible = true;
    for (const line of linesForStation(station)) enabledLines.add(line.id);
    refreshMetroControls();
    focusOnPlace(station.lat,station.lng,14,stationPopup(station),310);
  });
  map.on("zoomend",renderMetro);
  fetch("./data/reseau-transport-v13.json?v=14",{cache:"no-cache"})
    .then(r=>{if(!r.ok)throw new Error("Réseau HTTP "+r.status);return r.json();})
    .then(data=>{
      if (!data || !Array.isArray(data.stations) ||
          data.stations.length!==24 || !Array.isArray(data.lines) ||
          data.lines.length!==4)
        throw new Error("Réseau express incomplet");
      const stationIds = new Set(data.stations.map(s=>s.id));
      const allUsed = new Set(data.lines.flatMap(line=>line.stops));
      const transfers = data.stations.filter(s=>data.lines
        .filter(line=>line.stops.includes(s.id)).length>1);
      const valid = stationIds.size===24 && allUsed.size===24 &&
        transfers.length===13 &&
        data.stations.every(s=>Number.isFinite(s.lat)&&Number.isFinite(s.lng)&&
          /^[A-F]$/.test(s.zone) && typeof s.name==="string" &&
          typeof s.sector==="string") &&
        data.lines.every(line=>
          /^X[1-4]$/.test(line.id) && /^#[0-9A-Fa-f]{6}$/.test(line.color) &&
          Array.isArray(line.stops) && line.stops.length>=7 &&
          line.stops.every(id=>stationIds.has(id))) &&
        data.lines.find(line=>line.id==="X4")?.stops.at(-1)==="saint-ouen";
      if (!valid) throw new Error("Topologie des lignes invalide");
      transportData = data;
      enabledLines = new Set(data.lines.map(line=>line.id));
      stationJump.replaceChildren();
      const first = document.createElement("option");
      first.value = "";
      first.textContent = "Localiser une station…";
      stationJump.appendChild(first);
      for (const station of data.stations.slice().sort((a,b)=>
        a.name.localeCompare(b.name,"fr"))) {
        const option = document.createElement("option");
        option.value = station.id;
        option.textContent = station.name+" · "+station.zone;
        stationJump.appendChild(option);
      }
      refreshMetroControls();
        renderMetro();
    })
    .catch(error=>{
      console.warn("Réseau de transport indisponible",error);
      transportStatus.textContent = "INDISPONIBLE";
      metroSummary.textContent = "Le réseau ne peut pas être chargé.";
      metroPanel.hidden = true;
      transportToggle.disabled = true;
    });

  /* V1.5 — quinze cœurs de quartier dans les sept zones.
     Les contours schématiques restent distincts des macro-zones et du canon. */
  const quartierToggle = document.getElementById("toggle-quartiers");
  const quartierStatus = document.getElementById("quartier-status");
  const quartierNav = document.getElementById("quartier-nav");
  const quartierFillPane = map.createPane("quartier-polygons");
  quartierFillPane.style.zIndex = "380";
  const quartierLabelPane = map.createPane("quartier-labels");
  quartierLabelPane.style.zIndex = "405";
  quartierLabelPane.style.pointerEvents = "none";
  const quartierGroup = L.layerGroup();
  let quartierData = null;
  let quartiersVisible = true;

  const quartierPopup = quartier => {
    const p = quartier.properties;
    const listed = p.landmarks.map(name=>safeText(name)).join(" · ");
    return '<div class="popup-eyebrow">QUARTIER · ZONE '+safeText(p.zone)+'</div>'+
      '<h3 class="popup-title">'+safeText(p.name)+'</h3>'+
      '<div class="popup-desc">'+safeText(p.summary)+'</div>'+
      '<div class="quartier-popup-field"><strong>ARCHITECTURE</strong><span>'+
        safeText(p.architecture)+'</span></div>'+
      '<div class="quartier-popup-field"><strong>AMBIANCE</strong><span>'+
        safeText(p.ambiance)+'</span></div>'+
      '<div class="quartier-popup-field"><strong>'+
        (p.landmarkType==="geographic" ? "REPÈRES GÉOGRAPHIQUES" : "REPÈRES ET LIEUX")+'</strong><span>'+
        listed+'</span></div>'+
      '<div class="popup-note">Contour schématique à vérifier visuellement. Les limites des zones A–G, les monuments et les lieux déjà présents restent inchangés.</div>';
  };
  function renderQuartiers() {
    quartierGroup.clearLayers();
    if (!quartierData || !quartiersVisible || map.getZoom()<11) {
      map.removeLayer(quartierGroup);
      if (quartierData) quartierStatus.textContent =
        quartiersVisible ? "ZOOM ≥ 11" : "MASQUÉS";
      return;
    }
    const zoom = map.getZoom();
    /* À zoom intermédiaire, masquer les étiquettes qui se chevaucheraient.
       Tous les quartiers restent accessibles par leur polygone et le menu. */
    const placedLabels = [];
    for (const quartier of quartierData.features) {
      const p=quartier.properties;
      L.geoJSON(quartier,{
        pane:"quartier-polygons",
        style:{
          color:p.color,
          opacity:.95,
          weight:zoom>=13 ? 2.5 : 2,
          fillColor:p.color,
          fillOpacity:zoom>=13 ? .17 : .11,
          dashArray:"6 4",
          lineJoin:"round"
        }
      }).bindPopup(quartierPopup(quartier),{maxWidth:330})
        .addTo(quartierGroup);
      if (zoom>=13) {
        const labelPoint=map.latLngToLayerPoint(p.center);
        const collision=placedLabels.some(pt=>
          Math.abs(pt.x-labelPoint.x)<146 &&
          Math.abs(pt.y-labelPoint.y)<31);
        if (collision) continue;
        placedLabels.push(labelPoint);
        L.marker(p.center,{
          pane:"quartier-labels",keyboard:false,interactive:false,
          icon:L.divIcon({
            className:"quartier-map-icon",
            html:'<span class="quartier-map-label" style="--quartier-color:'+
              p.color+'">'+safeText(p.name)+'</span>',
            iconSize:[145,24],iconAnchor:[72,12]
          })
        }).addTo(quartierGroup);
      }
    }
    quartierGroup.addTo(map);
    quartierStatus.textContent = quartierData.features.length+" QUARTIERS";
  }
  function refreshQuartierControls() {
    quartierToggle.disabled = !quartierData;
    quartierToggle.setAttribute("aria-pressed",String(quartiersVisible));
    quartierToggle.textContent = quartiersVisible
      ? "▧ MASQUER LES QUARTIERS" : "▧ AFFICHER LES QUARTIERS";
    if (quartierData) quartierStatus.textContent = quartiersVisible
      ? (map.getZoom()<11 ? "ZOOM ≥ 11" : quartierData.features.length+" QUARTIERS")
      : "MASQUÉS";
  }
  quartierToggle.addEventListener("click",()=>{
    if (!quartierData) return;
    quartiersVisible = !quartiersVisible;
    refreshQuartierControls();
    renderQuartiers();
  });
  map.on("zoomend",renderQuartiers);
  fetch("./data/quartiers-pilotes-v15.geojson?v=15",{cache:"no-cache"})
    .then(r=>{
      if (!r.ok) throw new Error("Quartiers HTTP "+r.status);
      return r.json();
    })
    .then(data=>{
      if (data.type!=="FeatureCollection" || !Array.isArray(data.features) ||
          data.features.length!==15) throw new Error("Quartiers incomplets");
      const ids=new Set();
      for (const quartier of data.features) {
        const p=quartier.properties, ring=quartier.geometry?.coordinates?.[0];
        if (!p || typeof p.id!=="string" || ids.has(p.id) || !/^[A-G]$/.test(p.zone) ||
            typeof p.name!=="string" || typeof p.summary!=="string" ||
            typeof p.architecture!=="string" || typeof p.ambiance!=="string" ||
            !/^#[0-9A-Fa-f]{6}$/.test(p.color) ||
            !Array.isArray(p.landmarks) ||
            !p.landmarks.every(x=>typeof x==="string") ||
            !Array.isArray(p.center) || p.center.length!==2 ||
            !p.center.every(Number.isFinite) ||
            quartier.geometry?.type!=="Polygon" || !Array.isArray(ring) ||
            ring.length<5 || !ring.every(x=>Array.isArray(x)&&x.length===2&&x.every(Number.isFinite)) ||
            ring[0][0]!==ring[ring.length-1][0] ||
            ring[0][1]!==ring[ring.length-1][1]) {
          throw new Error("Géométrie ou fiche de quartier invalide");
        }
        ids.add(p.id);
      }
      quartierData=data;
      quartierNav.replaceChildren();
      let previousZone="";
      for (const quartier of data.features) {
        const p=quartier.properties;
        if (p.zone!==previousZone) {
          const heading=document.createElement("div");
          heading.className="quartier-nav-zone";
          heading.textContent="ZONE "+p.zone+" · "+
            (zoneInfo.find(z=>z.id===p.zone)?.name || "Secteurs");
          heading.style.setProperty("--quartier-zone-color",
            zoneInfo.find(z=>z.id===p.zone)?.color || "#79cad9");
          quartierNav.appendChild(heading);
          previousZone=p.zone;
        }
        const button=document.createElement("button");
        button.type="button";
        button.className="quartier-nav-button";
        button.style.setProperty("--quartier-color",p.color);
        button.textContent=p.name;
        button.setAttribute("aria-label","Localiser "+p.name+" sur la carte");
        button.addEventListener("click",()=>{
          quartiersVisible=true;
          refreshQuartierControls();
          focusOnPlace(p.center[0],p.center[1],14,
            quartierPopup(quartier),330);
        });
        quartierNav.appendChild(button);
      }
      refreshQuartierControls();
      renderQuartiers();
    })
    .catch(error=>{
      console.warn("Quartiers indisponibles",error);
      quartierStatus.textContent="INDISPONIBLES";
      quartierToggle.disabled=true;
      quartierNav.textContent="Impossible de charger les 15 quartiers.";
    });

  /* V1.6.1 — 94 lieux publics : repères, services, corporations,
     raccordeurs et boutiques. La carte ne divulgue aucun secret MJ. */
  const categories = [
    {id:"repere",label:"Repères",full:"Repères et monuments",icon:"◆",minZoom:8},
    {id:"institution",label:"Institutions",full:"Institutions publiques",icon:"⌂",minZoom:10},
    {id:"corporation",label:"Corpos",full:"Directions corporatives",icon:"▦",minZoom:11},
    {id:"sante",label:"Santé",full:"Hôpitaux publics",icon:"✚",minZoom:10},
    {id:"raccordeur",label:"Raccordeurs",full:"Ateliers de raccordeurs",icon:"⚙",minZoom:12},
    {id:"commerce",label:"Commerces",full:"Commerces et services",icon:"▣",minZoom:13}
  ];
  const byCategory = Object.fromEntries(categories.map(cat => [cat.id,cat]));
  const commerceTypes = {
    fastfood:"Restauration rapide",superette:"Supérette",cafe:"Café et bar",
    mode:"Mode",armurerie:"Armurerie",electronique:"Électronique",
    mobilite:"Véhicules et garages",pharmacie:"Pharmacie",
    occasion:"Seconde main",hotel:"Hébergement",loisirs:"Loisirs",
    quincaillerie:"Quincaillerie et atelier",cybercafe:"Cybercafé et studio DS"
  };
  const zoneFilter = document.getElementById("zone-filter");
  const shopFilter = document.getElementById("shop-filter");
  const clearFilters = document.getElementById("clear-filters");
  const zoomHint = document.getElementById("zoom-hint");
  let allPlaces = [];
  let profilesById = new Map();
  let activeCategories = null; // null = toutes les catégories.
  const escapeHtml = s => String(s ?? "").replace(/[&<>"']/g,ch=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
  const normalize = s => String(s ?? "").normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("fr");
  const searchValue = () => normalize(search.value.trim());
  const availableCategories = () =>
    categories.filter(cat => allPlaces.some(place => place.category === cat.id));
  const isSelected = id => activeCategories === null || activeCategories.has(id);
  const placeType = place => place.category === "commerce"
    ? commerceTypes[place.subcategory] || byCategory.commerce.full
    : byCategory[place.category].full;
  /* Les catalogues sont consultatifs : le marché du Terminal n'est pas
     un stock de boutique, une caisse ou un système de réservation. */
  const marketCatalogs = {
    armes:{
      url:"https://app.notion.com/p/42cc2ea8ec288189bfe8fdbe9b47cc8e",
      label:"Armes et grenades"
    },
    implants:{
      url:"https://app.notion.com/p/42cc2ea8ec28817d9d65f6c349f2d891",
      label:"Cyber-implants"
    },
    vehicules:{
      url:"https://app.notion.com/p/42cc2ea8ec2881d1b207ce1bc8a8a072",
      label:"Véhicules"
    }
  };
  const matchingPlaces = () => {
    const query = searchValue();
    const zone = zoneFilter.value;
    const shop = shopFilter.value;
    return allPlaces.filter(place =>
      isSelected(place.category) &&
      (!zone || place.zone === zone) &&
      (!shop || (place.category === "commerce" && place.subcategory === shop)) &&
      (!query || normalize([
        place.name,place.anchor,place.zone,place.description,
        byCategory[place.category].full,placeType(place),
        profilesById.get(place.id)?.specialty,
        ...(profilesById.get(place.id)?.services || [])
      ].join(" ")).includes(query))
    );
  };

  function updateFilters() {
    const available = availableCategories();
    filters.replaceChildren();
    function makeButton(id,label,count,pressed,callback) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "filter" + (pressed ? " active" : "");
      button.setAttribute("aria-pressed",String(pressed));
      button.textContent = label + " · " + count;
      button.addEventListener("click",callback);
      return button;
    }
    filters.appendChild(makeButton("all","Tous",allPlaces.length,
      activeCategories === null,() => {
        activeCategories = null;
        shopFilter.value = "";
        updateFilters();
        renderPlaces();
      }));
    for (const cat of available) {
      const count = allPlaces.filter(place => place.category === cat.id).length;
      filters.appendChild(makeButton(cat.id,cat.icon+" "+cat.label,count,
        activeCategories !== null && activeCategories.has(cat.id),() => {
          if (activeCategories === null) activeCategories = new Set([cat.id]);
          else if (activeCategories.has(cat.id)) activeCategories.delete(cat.id);
          else activeCategories.add(cat.id);
          if (!activeCategories.has("commerce")) shopFilter.value = "";
          if (activeCategories.size === available.length) activeCategories = null;
          updateFilters();
          renderPlaces();
        }));
    }
  }

  function placePopup(place) {
    const profile = profilesById.get(place.id);
    const sector = place.precision === "secteur";
    const note = sector
      ? "Repère de secteur : l'entrée exacte du bâtiment en 2112 n'est pas fixée."
      : "Site historique de référence ; son architecture peut avoir évolué en 2112.";
    const services = profile?.services?.length
      ? '<div class="place-services"><strong>SUR PLACE / ACTIVITÉS</strong>'+
          '<ul>'+profile.services.map(service=>
            '<li>'+escapeHtml(service)+'</li>').join("")+'</ul></div>'
      : "";
    const range = profile?.range
      ? '<div class="place-range">GAMME · '+escapeHtml(profile.range)+'</div>'
      : "";
    const catalog=profile?.catalog && marketCatalogs[profile.catalog];
    const catalogLink=catalog
      ? '<a class="place-catalog" href="'+catalog.url+
          '" target="_blank" rel="noopener noreferrer">CONSULTER · '+
          escapeHtml(catalog.label)+' ↗</a>'+
          '<div class="place-catalog-note">Catalogue du Terminal : informations de référence, pas stock local ni achat automatique. Accès selon le partage Notion.</div>'
      : "";
    return '<div class="place-popup">'+
      '<div class="popup-eyebrow">ZONE '+escapeHtml(place.zone)+
      ' · '+escapeHtml(placeType(place))+'</div>'+
      '<h3 class="popup-title">'+escapeHtml(place.name)+'</h3>'+
      (place.anchor
        ? '<div class="popup-anchor">SECTEUR · '+escapeHtml(place.anchor)+'</div>'
        : '')+
      (profile
        ? '<div class="place-specialty">'+escapeHtml(profile.specialty)+'</div>'
        : "")+
      '<div class="popup-desc">'+escapeHtml(place.description)+'</div>'+
      range+services+
      (profile?.note
        ? '<div class="place-advice">'+escapeHtml(profile.note)+'</div>'
        : "")+
      catalogLink+
      '<div class="popup-note">'+escapeHtml(note)+'</div></div>';
  }

  function markerFor(place) {
    const cat = byCategory[place.category];
    return L.marker([place.lat,place.lng],{
      title:place.name,keyboard:true,
      icon:L.divIcon({
        className:"custom-icon",
        html:'<div class="pin '+cat.id+'"><span aria-hidden="true">'+cat.icon+'</span></div>',
        iconSize:[28,28],iconAnchor:[14,30],popupAnchor:[0,-22]
      })
    }).bindPopup(placePopup(place),{maxWidth:365});
  }

  /* Agrégation adaptative des points proches et détail progressif au zoom. */
  function renderMarkers(filtered) {
    markerGroup.clearLayers();
    const zoom = map.getZoom();
    const focused = Boolean(searchValue() || zoneFilter.value ||
      shopFilter.value || activeCategories !== null);
    const eligible = filtered.filter(place =>
      focused || zoom >= byCategory[place.category].minZoom);
    const hiddenAtZoom = filtered.length - eligible.length;
    const maxDistance = zoom <= 10 ? 48 : zoom <= 12 ? 42 : zoom <= 14 ? 35 : 28;
    const groups = [];

    for (const place of eligible) {
      const point = map.latLngToLayerPoint([place.lat,place.lng]);
      let group = groups.find(g =>
        Math.hypot(g.px-point.x,g.py-point.y) < maxDistance);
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
      const cluster = L.marker([group.lat,group.lng],{
        title:group.items.length+" lieux à proximité",keyboard:true,
        icon:L.divIcon({
          className:"cluster-icon",
          html:'<span class="cluster-count">'+group.items.length+'</span>',
          iconSize:[37,37],iconAnchor:[18,18],popupAnchor:[0,-17]
        })
      }).addTo(markerGroup);
      const popupText = '<div class="popup-eyebrow">'+group.items.length+
        ' LIEUX REGROUPÉS</div><h3 class="popup-title">À proximité</h3>'+
        '<div class="cluster-popup-names">'+names.map(escapeHtml)
          .join('<span class="cluster-sep"> · </span>')+'</div>'+
        '<div class="popup-note">Utilise le répertoire ou rapproche la carte.</div>';
      cluster.on("click",() => {
        if (map.getZoom() < 18) {
          map.flyTo([group.lat,group.lng],Math.min(18,map.getZoom()+2),{duration:.55});
        } else {
          L.popup({maxWidth:300}).setLatLng([group.lat,group.lng])
            .setContent(popupText).openOn(map);
        }
      });
    }
    if (!filtered.length) {
      zoomHint.textContent = "Aucun lieu pour ces filtres.";
    } else if (hiddenAtZoom) {
      zoomHint.textContent = eligible.length+" sur la carte · "+
        hiddenAtZoom+" à découvrir en zoomant.";
    } else if (groups.length < eligible.length) {
      zoomHint.textContent = eligible.length+" lieux · "+groups.length+
        " repères regroupés. Clique sur un nombre pour zoomer.";
    } else {
      zoomHint.textContent = eligible.length+" lieux sur la carte.";
    }
  }

  function renderPlaces() {
    const filtered = matchingPlaces().slice().sort((a,b) =>
      a.zone.localeCompare(b.zone) ||
      categories.findIndex(c=>c.id===a.category) -
        categories.findIndex(c=>c.id===b.category) ||
      a.name.localeCompare(b.name,"fr"));
    list.replaceChildren();
    list.scrollTop = 0;
    counter.textContent = filtered.length+" / "+allPlaces.length;
    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = allPlaces.length
        ? "Aucun résultat. Change les filtres ou efface la recherche."
        : "Chargement des lieux…";
      list.appendChild(empty);
      renderMarkers(filtered);
      return;
    }
    let previousZone = null;
    for (const place of filtered) {
      if (place.zone !== previousZone) {
        const heading = document.createElement("div");
        heading.className = "location-zone";
        heading.textContent = "ZONE "+place.zone;
        list.appendChild(heading);
        previousZone = place.zone;
      }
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
      content.className = "location-content";
      const title = document.createElement("span");
      title.className = "location-name";
      title.textContent = place.name;
      const meta = document.createElement("span");
      meta.className = "location-meta";
      meta.textContent = placeType(place)+(place.anchor ? " · "+place.anchor : "");
      content.append(title,meta);
      button.append(code,content);
      button.addEventListener("click",() => {
        const zoom = Math.max(map.getZoom(),cat.minZoom,15);
        focusOnPlace(place.lat,place.lng,zoom,placePopup(place),365);
      });
      list.appendChild(button);
    }
    renderMarkers(filtered);
  }

  reset.addEventListener("click",() => {
    cancelPendingPopup();
    map.closePopup();
    if (perimeterBounds) map.fitBounds(perimeterBounds,{padding:[22,22]});
    else map.flyTo(HOME,ZOOM,{duration:.7});
  });
  search.addEventListener("input",renderPlaces);
  zoneFilter.addEventListener("change",() => {
    cancelPendingPopup();
    renderPlaces();
    if (!zoneFilter.value || searchValue()) return;
    const matches = matchingPlaces();
    if (matches.length) {
      const bounds = L.latLngBounds(matches.map(p=>[p.lat,p.lng]));
      map.fitBounds(bounds,{padding:[60,60],maxZoom:12});
    } else {
      const zone = zoneInfo.find(z=>z.id===zoneFilter.value);
      if (zone) map.flyTo(zone.center,zone.id==="G"||zone.id==="F" ? 10 : 12,
        {duration:.6});
    }
  });
  shopFilter.addEventListener("change",() => {
    if (shopFilter.value) activeCategories = new Set(["commerce"]);
    updateFilters();
    renderPlaces();
  });
  clearFilters.addEventListener("click",() => {
    search.value = "";
    zoneFilter.value = "";
    shopFilter.value = "";
    activeCategories = null;
    updateFilters();
    renderPlaces();
  });
  map.on("zoomend",() => renderMarkers(matchingPlaces()));
  updateFilters();

  const fetchPlaces = async path => {
    const response = await fetch(path,{cache:"no-cache"});
    if (!response.ok) throw new Error("HTTP "+response.status+" : "+path);
    return response.json();
  };
  Promise.all([
    fetchPlaces("./data/lieux-publics.json?v=12"),
    fetchPlaces("./data/implantations-v12.json?v=161")
  ])
  .then(([base,added]) => {
    if (!Array.isArray(base) || base.length!==20 ||
        !Array.isArray(added) || added.length!==74)
      throw new Error("Le répertoire doit comporter 20 + 74 lieux.");
    const combined = [...base,...added];
    const valid = combined.every(p =>
      p && typeof p.id==="string" && typeof p.name==="string" &&
      typeof p.description==="string" &&
      (p.anchor == null || typeof p.anchor==="string") &&
      "ABCDEFG".includes(p.zone) && p.zone.length===1 &&
      Boolean(byCategory[p.category]) &&
      typeof p.lat==="number" && Number.isFinite(p.lat) &&
      typeof p.lng==="number" && Number.isFinite(p.lng) &&
      p.lat>=-90 && p.lat<=90 && p.lng>=-180 && p.lng<=180 &&
      ["secteur","historique"].includes(p.precision) &&
      (p.category!=="commerce" || Boolean(commerceTypes[p.subcategory])));
    if (!valid || new Set(combined.map(p=>p.id)).size!==94 ||
        added.filter(p=>p.category==="commerce").length!==56 ||
        added.filter(p=>p.category==="raccordeur").length!==7 ||
        added.filter(p=>p.category==="institution"||p.category==="corporation").length!==11)
      throw new Error("Intégrité du répertoire des 94 lieux invalide.");
    allPlaces = combined;
    updateFilters();
    renderPlaces();
  })
  .catch(error => {
    console.warn("Répertoire de lieux indisponible",error);
    list.replaceChildren();
    const failed = document.createElement("div");
    failed.className = "empty";
    failed.textContent = "Impossible de charger les lieux. Recharge la page.";
    list.appendChild(failed);
    counter.textContent = "—";
    zoomHint.textContent = "Données indisponibles.";
  });
  /* Enrichissement indépendant de la géographie et des 94 lieux :
     si ce fichier secondaire manque, la carte de base reste utilisable. */
  fetchPlaces("./data/fiches-lieux-v16.json?v=161")
    .then(data => {
      if (!data || !Array.isArray(data.profiles) || data.profiles.length!==94)
        throw new Error("Fiches V1.6 incomplètes");
      const next=new Map();
      for (const profile of data.profiles) {
        if (!profile || typeof profile.id!=="string" ||
            next.has(profile.id) ||
            typeof profile.specialty!=="string" || !profile.specialty ||
            !Array.isArray(profile.services) || !profile.services.length ||
            !profile.services.every(s=>typeof s==="string" && s.length>0) ||
            (profile.range!=null && typeof profile.range!=="string") ||
            (profile.note!=null && typeof profile.note!=="string") ||
            (profile.catalog!=null && !marketCatalogs[profile.catalog]))
          throw new Error("Fiche publique invalide ou dupliquée");
        next.set(profile.id,profile);
      }
      if (allPlaces.length && (allPlaces.some(p=>!next.has(p.id)) ||
          next.size!==allPlaces.length))
        throw new Error("Fiches et lieux incohérents");
      profilesById=next;
      if (allPlaces.length) renderPlaces();
    })
    .catch(error=>console.warn("Fiches de lieux enrichies indisponibles",error));

  window.addEventListener("resize",()=>map.invalidateSize());
})();
