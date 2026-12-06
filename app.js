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

  // Prévisualisation facultative : zones A–E calquées sur les arrondissements actuels.
  // Ce ne sont PAS des frontières administratives canoniques de Paris 2112.
  const zoneToggle = document.getElementById("toggle-zones");
  const zoneLegend = document.getElementById("zone-legend");
  const zonePane = map.createPane("zone-boundaries");
  zonePane.style.zIndex = "350";
  zonePane.style.pointerEvents = "none";
  const zoneLabelPane = map.createPane("zone-labels");
  zoneLabelPane.style.zIndex = "440";
  zoneLabelPane.style.pointerEvents = "none";
  const zoneLayer = L.layerGroup();
  let zonesAreLoaded = false;
  let zonesAreLoading = false;
  let zonesVisible = false;
  const zoneInfo = [
    {id:"A", name:"Centre historique et populaire", color:"#559CAD", center:[48.8547,2.3435]},
    {id:"B", name:"Cœur des affaires", color:"#AA8BAF", center:[48.865,2.290]},
    {id:"C", name:"Nord industriel et transports", color:"#809FB5", center:[48.882,2.362]},
    {id:"D", name:"Est résidentiel et culturel", color:"#C09478", center:[48.851,2.397]},
    {id:"E", name:"Sud technologique et vertical", color:"#72AA93", center:[48.837,2.318]}
  ];
  function refreshZoneToggle() {
    zoneToggle.setAttribute("aria-pressed", String(zonesVisible));
    zoneToggle.textContent = zonesAreLoading ? "◫ CHARGEMENT..." :
      zonesVisible ? "◫ MASQUER LES ZONES" : "◫ AFFICHER ZONES A–E";
    zoneLegend.hidden = !zonesVisible;
  }
  zoneLegend.replaceChildren();
  const legendIntro = document.createElement("div");
  legendIntro.className = "zone-legend-title";
  legendIntro.textContent = "ZONES · TRACÉS PROVISOIRES";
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
  zoneFoot.textContent = "Contours contemporains indicatifs · © Ville de Paris / ODbL · F et G à définir.";
  zoneLegend.appendChild(zoneFoot);
  zoneToggle.addEventListener("click", () => {
    if (zonesAreLoading) return;
    if (zonesVisible) {
      zonesVisible = false;
      map.removeLayer(zoneLayer);
      refreshZoneToggle();
      return;
    }
    zonesVisible = true;
    if (zonesAreLoaded) {
      zoneLayer.addTo(map);
      refreshZoneToggle();
      return;
    }
    zonesAreLoading = true;
    refreshZoneToggle();
    fetch("./data/zones-paris-provisoires.geojson?v=06")
      .then(response => {if (!response.ok) throw new Error("Zones HTTP " + response.status); return response.json();})
      .then(geojson => {
        if (!Array.isArray(geojson.features) || geojson.features.length !== 20) throw new Error("Zonage incomplet");
        L.geoJSON(geojson, {
          pane:"zone-boundaries",
          interactive:false,
          style: feature => ({
            color:feature.properties.fill, weight:1.2, opacity:.58,
            dashArray:"4 5", fillColor:feature.properties.fill, fillOpacity:.10
          })
        }).addTo(zoneLayer);
        for (const z of zoneInfo) {
          L.marker(z.center, {
            interactive:false, keyboard:false, pane:"zone-labels",
            icon:L.divIcon({
              className:"zone-marker",
              html:'<span class="zone-letter" style="--zone-ink:' + z.color + '">' + z.id + '</span>',
              iconSize:[35,35], iconAnchor:[17,17]
            })
          }).addTo(zoneLayer);
        }
        zonesAreLoaded = true;
        if (zonesVisible) zoneLayer.addTo(map);
      })
      .catch(error => {
        console.warn("Zones A–E indisponibles", error);
        zonesVisible = false;
        zoneToggle.textContent = "⚠ ZONES INDISPONIBLES";
      })
      .finally(() => {
        zonesAreLoading = false;
        if (zonesAreLoaded) refreshZoneToggle();
        else zoneLegend.hidden = true;
      });
  });
  refreshZoneToggle();

  /* V0.7 — contour extérieur PROPOSÉ, en attente d'arbitrage du MJ.
     Aucun masquage ni limite de navigation avant validation explicite de M. */
  const perimeterToggle = document.getElementById("toggle-perimeter");
  const perimeterExplainer = document.getElementById("perimeter-explainer");
  const perimeterPane = map.createPane("perimeter-preview");
  perimeterPane.style.zIndex = "395";
  perimeterPane.style.pointerEvents = "none";
  const perimeterGroup = L.layerGroup();
  let perimeterReady = false;
  let perimeterLoading = false;
  let perimeterVisible = false;
  let perimeterBounds = null;
  let perimeterError = false;
  function refreshPerimeterToggle() {
    perimeterToggle.disabled = perimeterLoading;
    perimeterToggle.setAttribute("aria-pressed", String(perimeterVisible));
    perimeterToggle.textContent = perimeterLoading ? "◇ CHARGEMENT..." :
      perimeterVisible ? "◇ MASQUER LE PÉRIMÈTRE" :
      perimeterError ? "⚠ RÉESSAYER LE PÉRIMÈTRE" : "◇ VOIR PÉRIMÈTRE PROPOSÉ";
    perimeterExplainer.hidden = !perimeterVisible;
  }
  perimeterToggle.addEventListener("click", () => {
    if (perimeterLoading) return;
    if (perimeterVisible) {
      map.removeLayer(perimeterGroup);
      perimeterVisible = false;
      refreshPerimeterToggle();
      return;
    }
    perimeterVisible = true;
    if (perimeterReady) {
      perimeterGroup.addTo(map);
      if (perimeterBounds) map.fitBounds(perimeterBounds, {padding:[28,28]});
      refreshPerimeterToggle();
      return;
    }
    perimeterLoading = true;
    perimeterError = false;
    refreshPerimeterToggle();
    fetch("./data/perimetre-proposition-v07.geojson?v=07", {cache:"no-cache"})
      .then(response => {if (!response.ok) throw new Error("Périmètre HTTP " + response.status); return response.json();})
      .then(data => {
        if (data.type !== "FeatureCollection" || !Array.isArray(data.features)) throw new Error("Données de périmètre invalides");
        const polygon = data.features.find(f => f.geometry?.type === "Polygon");
        const points = data.features.filter(f => f.geometry?.type === "Point");
        if (!polygon || polygon.geometry.coordinates[0]?.length < 8 || points.length !== 4)
          throw new Error("Périmètre incomplet");
        const poly = L.geoJSON(polygon, {
          pane:"perimeter-preview", interactive:false,
          style:{color:"#f5bf7d",weight:3.2,opacity:.94,dashArray:"10 7",
                 fillColor:"#b18b5c",fillOpacity:.045,lineCap:"round",lineJoin:"round"}
        }).addTo(perimeterGroup);
        perimeterBounds = poly.getBounds();
        for (const point of points) {
          const [lng, lat] = point.geometry.coordinates;
          const name = String(point.properties?.name || "Repère");
          const dot = L.circleMarker([lat,lng], {
            pane:"perimeter-preview",radius:5,interactive:false,keyboard:false,
            color:"#fff0d6",weight:2,fillColor:"#d79b53",fillOpacity:1
          }).addTo(perimeterGroup);
          dot.bindTooltip(name, {
            permanent:true,direction:"top",opacity:.95,offset:[0,-4],
            className:"perimeter-anchor-tooltip"
          });
        }
        perimeterReady = true;
        if (perimeterVisible) perimeterGroup.addTo(map);
        map.fitBounds(perimeterBounds, {padding:[28,28]});
      })
      .catch(error => {
        console.warn("Aperçu de périmètre indisponible", error);
        perimeterVisible = false;
        perimeterError = true;
      })
      .finally(() => {
        perimeterLoading = false;
        refreshPerimeterToggle();
      });
  });
  refreshPerimeterToggle();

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
  reset.addEventListener("click",()=>{map.closePopup();map.flyTo(HOME,ZOOM,{duration:.7});});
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
