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

  let allPlaces = [];
  let activeFilter = "all";
  const escapeHtml = s => String(s ?? "").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

  const markerFor = place => {
    const kind = Object.hasOwn(labels,place.category) ? place.category : "repere";
    return L.marker([place.lat,place.lng],{
      title:place.name,
      icon:L.divIcon({className:"custom-icon",html:'<div class="pin '+kind+'"></div>',iconSize:[28,28],iconAnchor:[14,30],popupAnchor:[0,-22]})
    }).bindPopup(
      '<div class="popup-eyebrow">ZONE '+escapeHtml(place.zone)+' · '+escapeHtml(labels[kind])+'</div>'+
      '<h3 class="popup-title">'+escapeHtml(place.name)+'</h3>'+
      '<div class="popup-desc">'+escapeHtml(place.description)+'</div>'+
      '<div class="popup-note">Position géographique indicative — aucun bâtiment exact de 2112 n’est fixé par ce point.</div>',
      {maxWidth:280}
    );
  };

  function updateFilters(){
    filters.innerHTML="";
    Object.entries(labels).forEach(([key,label])=>{
      const button=document.createElement("button");
      button.type="button"; button.className="filter"+(activeFilter===key?" active":"");
      button.textContent=label;button.setAttribute("aria-pressed",String(activeFilter===key));
      button.addEventListener("click",()=>{activeFilter=key;updateFilters();render()});
      filters.appendChild(button);
    });
  }
  function render(){
    const query=search.value.trim().toLocaleLowerCase("fr");
    const visible=allPlaces.filter(p=>(activeFilter==="all"||p.category===activeFilter)&&
      (!query || [p.name,p.zone,p.description].join(" ").toLocaleLowerCase("fr").includes(query)));
    markerGroup.clearLayers();
    list.innerHTML="";
    counter.textContent=String(visible.length).padStart(2,"0");
    if(!visible.length){list.innerHTML='<div class="empty">Aucun repère ne correspond à la recherche.</div>';return;}
    visible.forEach(p=>{
      const marker=markerFor(p).addTo(markerGroup);
      const button=document.createElement("button");
      button.type="button";button.className="location";button.dataset.kind=p.category;
      const symbol = p.category==="institution"?"⌂":p.category==="sante"?"✚":"⌖";
      button.innerHTML='<span class="location-code" aria-hidden="true">'+symbol+'</span><span><span class="location-name">'+escapeHtml(p.name)+'</span><span class="location-meta">ZONE '+escapeHtml(p.zone)+' · '+escapeHtml(labels[p.category]||"Repère")+'</span></span>';
      button.addEventListener("click",()=>{map.flyTo([p.lat,p.lng],Math.max(map.getZoom(),14),{duration:.7});marker.openPopup();});
      list.appendChild(button);
    });
  }
  reset.addEventListener("click",()=>{
    map.closePopup();
    if (perimeterBounds) map.fitBounds(perimeterBounds,{padding:[22,22]});
    else map.flyTo(HOME,ZOOM,{duration:.7});
  });
  search.addEventListener("input",render);
  updateFilters();
  fetch("./data/lieux-publics.json",{cache:"no-cache"})
    .then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json();})
    .then(data=>{
      if(!Array.isArray(data))throw new Error("Format de données invalide");
      allPlaces=data.filter(p=>p&&typeof p.name==="string"&&typeof p.lat==="number"&&typeof p.lng==="number"&&p.lat>=-90&&p.lat<=90&&p.lng>=-180&&p.lng<=180&&Object.hasOwn(labels,p.category)&&p.category!=="all");
      render();
    })
    .catch(()=>{list.innerHTML='<div class="empty">Impossible de charger les repères. Recharge la page.</div>';counter.textContent="—";});
  window.addEventListener("resize",()=>map.invalidateSize());
})();
