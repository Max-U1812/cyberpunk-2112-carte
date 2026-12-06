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
  /* La Seine : lignes issues d'OpenStreetMap (ODbL), instantané juillet 2020,
     stockées dans le dépôt. Tracé réel de référence et non modification canonique 2112. */
  const waterPane = map.createPane("hydrography");
  waterPane.style.zIndex = "410";
  waterPane.style.pointerEvents = "none";
  function setHydroStatus(message) {
    for (const id of ["hydro-status", "hydro-chip"]) {
      const element = document.getElementById(id);
      if (element) element.textContent = message;
    }
  }
  fetch("./data/seine-osm.geojson?v=03", {cache: "no-cache"})
    .then(response => { if (!response.ok) throw new Error("Seine HTTP " + response.status); return response.json(); })
    .then(geojson => {
      if (!geojson || geojson.type !== "FeatureCollection" || !Array.isArray(geojson.features) || !geojson.features.length) {
        throw new Error("Tracé de la Seine invalide");
      }
      /* Deux passes pour faire ressortir le fleuve sur le fond urbain sombre. */
      L.geoJSON(geojson, {
        pane: "hydrography", interactive: false,
        style: {color: "#177b9a", weight: 10, opacity: .46, lineCap: "round", lineJoin: "round"}
      }).addTo(map);
      L.geoJSON(geojson, {
        pane: "hydrography", interactive: false,
        style: {color: "#72dceb", weight: 3.5, opacity: .95, lineCap: "round", lineJoin: "round"}
      }).addTo(map);
      setHydroStatus("SEINE · ACTIVE");
    })
    .catch(error => {
      console.warn("Tracé de la Seine : chargement impossible", error);
      setHydroStatus("SEINE · NON CHARGÉE");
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
