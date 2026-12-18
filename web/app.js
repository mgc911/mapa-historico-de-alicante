(function () {
  "use strict";

  // Orden del recorrido: de la ciudad más antigua a la más reciente.
  var ORDEN = [
    "lucentum", "benacantil", "santa-barbara", "santa-maria", "santa-faz",
    "san-nicolas", "ayuntamiento", "portal-elche", "santa-cruz", "san-fernando",
    "teatro-principal", "estacion-madrid", "postiguet", "explanada",
    "casa-carbonell", "luceros", "mercado", "refugio-seneca", "puerto-stanbrook"
  ];

  var ERAS = window.ERAS;
  var porId = {};
  window.LUGARES.forEach(function (l) { porId[l.id] = l; });
  // Cualquier lugar nuevo que no esté en ORDEN se añade al final.
  window.LUGARES.forEach(function (l) { if (ORDEN.indexOf(l.id) < 0) ORDEN.push(l.id); });

  var esTactil = window.matchMedia("(hover: none)").matches;
  var esMovil = function () { return window.innerWidth < 820; };

  var mapa = L.map("mapa", { zoomControl: !esTactil, tap: false }).setView([38.3465, -0.4840], 15);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(mapa);

  var marcadores = {};
  var eraActiva = null; // null = todas
  var actual = null;

  function icono(lugar, activo) {
    var c = ERAS[lugar.era].color;
    if (lugar.imprescindible) {
      return L.divIcon({
        className: "",
        html: '<div class="punto-grande' + (activo ? " activo" : "") + '" style="--c:' + c + '">' + lugar.emoji + "</div>",
        iconSize: [38, 38], iconAnchor: [19, 19]
      });
    }
    return L.divIcon({
      className: "",
      html: '<div class="punto' + (activo ? " activo" : "") + '" style="--c:' + c + '"></div>',
      iconSize: [22, 22], iconAnchor: [11, 11]
    });
  }

  window.LUGARES.forEach(function (lugar) {
    var m = L.marker([lugar.lat, lugar.lng], {
      icon: icono(lugar, false),
      title: lugar.nombre,
      riseOnHover: true,
      zIndexOffset: lugar.imprescindible ? 500 : 0
    });
    if (lugar.imprescindible) {
      // Nombre siempre visible, desplazado a un lado para no tapar el marcador.
      m.bindTooltip(lugar.nombre, { permanent: true, direction: "right", offset: [20, 0], className: "etiqueta" });
    } else if (!esTactil) {
      // En táctil no hay tooltip: un toque abre solo la ficha.
      m.bindTooltip(lugar.nombre, { direction: "top", offset: [0, -12], className: "etiqueta" });
    }
    m.on("click", function () { abrir(lugar.id); });
    m.addTo(mapa);
    marcadores[lugar.id] = m;
  });

  // Botones de época
  var nav = document.getElementById("eras");
  function boton(texto, clave, color) {
    var b = document.createElement("button");
    b.className = "era-boton" + (clave ? "" : " todas");
    b.textContent = texto;
    if (color) b.style.setProperty("--c", color);
    b.dataset.era = clave || "";
    b.addEventListener("click", function () { filtrar(clave); });
    nav.appendChild(b);
  }
  boton("Todas", null);
  Object.keys(ERAS).forEach(function (k) { boton(ERAS[k].nombre, k, ERAS[k].color); });

  function visibles() {
    return ORDEN.filter(function (id) { return !eraActiva || porId[id].era === eraActiva; });
  }

  function filtrar(era) {
    eraActiva = era;
    Array.prototype.forEach.call(nav.children, function (b) {
      b.classList.toggle("apagada", !!era && b.dataset.era !== era);
    });
    window.LUGARES.forEach(function (l) {
      var m = marcadores[l.id];
      var ver = !era || l.era === era;
      if (ver && !mapa.hasLayer(m)) m.addTo(mapa);
      if (!ver && mapa.hasLayer(m)) mapa.removeLayer(m);
    });
    if (era) {
      var grupo = L.featureGroup(visibles().map(function (id) { return marcadores[id]; }));
      mapa.flyToBounds(grupo.getBounds(), { paddingTopLeft: [40, 40], paddingBottomRight: [180, 40], maxZoom: 16 });
    }
    if (actual && era && porId[actual].era !== era) cerrar();
    actualizarBotones();
  }

  // Ficha
  var ficha = document.getElementById("ficha");
  var bienvenida = document.getElementById("bienvenida");
  var el = function (id) { return document.getElementById(id); };

  function centrar(lugar) {
    var zoom = Math.max(mapa.getZoom(), 16);
    var p = mapa.project([lugar.lat, lugar.lng], zoom);
    if (esMovil()) p = p.add([0, ficha.offsetHeight / 2 || window.innerHeight * 0.3]);
    else p = p.add([200, 0]);
    mapa.flyTo(mapa.unproject(p, zoom), zoom, { duration: 0.8 });
  }

  function abrir(id) {
    var lugar = porId[id];
    if (!lugar) return;
    if (actual && marcadores[actual]) marcadores[actual].setIcon(icono(porId[actual], false));
    actual = id;
    marcadores[id].setIcon(icono(lugar, true));

    var era = ERAS[lugar.era];
    var chip = el("ficha-era");
    chip.textContent = era.nombre;
    chip.style.setProperty("--c", era.color);
    el("ficha-nombre").textContent = lugar.nombre;
    el("ficha-fecha").textContent = lugar.fecha;
    var h = el("ficha-historia");
    h.innerHTML = "";
    lugar.historia.forEach(function (t) {
      var p = document.createElement("p");
      p.textContent = t;
      h.appendChild(p);
    });
    el("ficha-maps").href = "https://www.google.com/maps/search/?api=1&query=" + lugar.lat + "," + lugar.lng;
    el("ficha-wiki").href = "https://es.wikipedia.org/w/index.php?search=" + encodeURIComponent(lugar.buscar || lugar.nombre);

    bienvenida.classList.remove("abierta");
    ficha.hidden = false;
    ficha.scrollTop = 0;
    requestAnimationFrame(function () {
      ficha.classList.add("abierta");
      centrar(lugar);
    });
    actualizarBotones();
    history.replaceState(null, "", "#" + id);
  }

  function cerrar() {
    ficha.classList.remove("abierta");
    if (actual && marcadores[actual]) marcadores[actual].setIcon(icono(porId[actual], false));
    actual = null;
    history.replaceState(null, "", location.pathname);
  }

  function actualizarBotones() {
    var lista = visibles();
    var i = lista.indexOf(actual);
    el("anterior").disabled = i <= 0;
    el("siguiente").disabled = i < 0 || i >= lista.length - 1;
  }

  function mover(paso) {
    var lista = visibles();
    var i = lista.indexOf(actual);
    var j = i + paso;
    if (j >= 0 && j < lista.length) abrir(lista[j]);
  }

  el("cerrar").addEventListener("click", cerrar);
  el("anterior").addEventListener("click", function () { mover(-1); });
  el("siguiente").addEventListener("click", function () { mover(1); });
  el("empezar").addEventListener("click", function () { abrir(visibles()[0]); });
  el("explorar").addEventListener("click", function () { bienvenida.classList.remove("abierta"); });
  document.addEventListener("keydown", function (e) {
    if (!actual) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "ArrowRight") mover(1);
    if (e.key === "ArrowLeft") mover(-1);
  });

  // Abrir un lugar compartido por enlace (#id)
  var inicial = location.hash.replace("#", "");
  if (porId[inicial]) abrir(inicial);
})();
