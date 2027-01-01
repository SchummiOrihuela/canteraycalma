// Mapa de "Dónde comer" y "Qué visitar". Leaflet se descarga solo cuando el visitante se acerca al mapa.
(function () {
  var sec = document.getElementById('mapa');
  if (!sec || !window.CC_LUGARES) return;
  var lienzo = sec.querySelector('.mapa-lienzo'), lista = sec.querySelector('.mapa-lista'), aviso = sec.querySelector('.mapa-aviso');
  var filtros = [].slice.call(sec.querySelectorAll('[data-filtro]'));
  var L_ = window.CC_LUGARES.filter(function (l) { return l.lat != null && l.lng != null; });
  var casa = L_.filter(function (l) { return l.tipo === 'casa'; })[0];
  var filtro = 'todo', mapa = null, pines = {}, carga = null;
  var tactil = window.matchMedia('(pointer: coarse)').matches;
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ICONO = { casa: 'fa-house', comer: 'fa-utensils', visitar: 'fa-camera' };

  function limpio(u) { return String(u).split('?')[0]; }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function visibles() { return L_.filter(function (l) { return filtro === 'todo' || l.tipo === filtro || l.tipo === 'casa'; }); }
  function medir(nombre, l) {
    if (typeof gtag === 'function') gtag('event', nombre, { lugar: l.nombre, categoria: l.tipo, page_path: location.pathname });
  }
  // Distancia en línea recta desde el hospedaje.
  function distancia(l) {
    if (!casa || l === casa) return '';
    var r = Math.PI / 180, x = (l.lng - casa.lng) * r * Math.cos(casa.lat * r), y = (l.lat - casa.lat) * r;
    var m = Math.sqrt(x * x + y * y) * 6371000;
    return (m < 950 ? Math.round(m / 50) * 50 + ' m' : (m / 1000).toFixed(1) + ' km') + ' en línea recta';
  }

  function cargar() {
    if (carga) return carga;
    carga = new Promise(function (ok, mal) {
      var c = document.createElement('link');
      c.rel = 'stylesheet'; c.href = '/mapa/leaflet/leaflet.css';
      var s = document.createElement('script');
      s.src = '/mapa/leaflet/leaflet.js';
      var faltan = 2, listo = function () { if (!--faltan) ok(); };
      c.onload = s.onload = listo; c.onerror = s.onerror = mal;
      document.head.appendChild(c); document.head.appendChild(s);
    }).then(crear);
    carga.catch(function () {
      carga = null;
      aviso.hidden = false; aviso.textContent = 'No se pudo cargar el mapa. Toca aquí para intentar de nuevo.';
      aviso.onclick = function () { aviso.onclick = null; cargar(); };
    });
    return carga;
  }

  function activar(si) {
    if (!mapa) return;
    mapa.dragging[si ? 'enable' : 'disable']();
    aviso.hidden = si;
  }

  function crear() {
    mapa = L.map(lienzo, { scrollWheelZoom: false, dragging: !tactil, zoomControl: false }).setView([18.9515, -99.4985], 15);
    L.control.zoom({ position: 'topright', zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(mapa);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(mapa);
    // En celular el dedo sigue bajando la página hasta que se toca el mapa; en computadora la rueda pide un clic.
    aviso.textContent = 'Toca el mapa para moverlo';
    aviso.hidden = !tactil;
    mapa.on('click', function () { if (tactil) activar(true); else mapa.scrollWheelZoom.enable(); });
    mapa.on('mouseout', function () { mapa.scrollWheelZoom.disable(); });
    if (tactil && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { if (!e[0].isIntersecting) activar(false); }).observe(lienzo);
    }
    L_.forEach(function (l) {
      var d = distancia(l);
      pines[l.id] = L.marker([l.lat, l.lng], {
        title: l.nombre, alt: l.nombre, zIndexOffset: l.tipo === 'casa' ? 1000 : 0,
        icon: L.divIcon({ className: 'mapa-pin mapa-pin-' + l.tipo, html: '<i class="fa-solid ' + ICONO[l.tipo] + '"></i>', iconSize: [34, 34], iconAnchor: [17, 17], popupAnchor: [0, -16] })
      }).bindPopup('<strong>' + esc(l.nombre) + '</strong><span>' + esc(l.sub) + '</span>' +
        (d ? '<small>A ' + d + ' de Cantera & Calma</small>' : '') +
        (l.tipo === 'casa' ? '<a href="#departamentos">Ver alojamientos</a>'
          : '<a href="' + l.maps + '" target="_blank" rel="noopener">Cómo llegar</a>'), { className: 'mapa-popup', minWidth: 190 })
        .on('popupopen', function () { marcar(l.id); medir('mapa_lugar', l); });
    });
    pintar();
  }

  function marcar(id) {
    [].forEach.call(lista.children, function (li) {
      var b = li.firstChild, si = b.dataset.id === id;
      b.setAttribute('aria-pressed', si);
      if (!si) return;
      // Solo mueve la lista, nunca la página.
      lista.scrollTo({ left: li.offsetLeft - 16, top: li.offsetTop - 60, behavior: calmo ? 'auto' : 'smooth' });
    });
  }

  function pintar() {
    filtros.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filtro === filtro); });
    lista.innerHTML = visibles().map(function (l) {
      var d = distancia(l);
      return '<li><button type="button" aria-pressed="false" data-id="' + l.id + '"><i class="fa-solid ' + ICONO[l.tipo] + ' mapa-c-' + l.tipo + '" aria-hidden="true"></i><span><b>' +
        esc(l.nombre) + '</b><small>' + esc(l.sub) + (d ? ' · ' + d.replace(' en línea recta', '') : '') + '</small></span></button></li>';
    }).join('');
    if (!mapa) return;
    mapa.closePopup();
    var ver = visibles();
    L_.forEach(function (l) { if (ver.indexOf(l) < 0) pines[l.id].remove(); else pines[l.id].addTo(mapa); });
    var cerca = ver.filter(function (l) { return !l.lejos; }).map(function (l) { return [l.lat, l.lng]; });
    mapa.fitBounds(cerca, { padding: [44, 44], maxZoom: 16, animate: !calmo });
  }

  function filtrar(f) { filtro = f; pintar(); }

  function abrir(id) {
    var l = L_.filter(function (x) { return x.id === id; })[0];
    cargar().then(function () {
      mapa.invalidateSize();
      mapa.setView([l.lat, l.lng], Math.max(mapa.getZoom(), 16), { animate: false });
      pines[id].openPopup();
    }, function () {});
  }

  function irAlMapa() { sec.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' }); }

  filtros.forEach(function (b) { b.addEventListener('click', function () { filtrar(b.dataset.filtro); cargar().catch(function () {}); }); });
  lista.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) abrir(b.dataset.id); });

  // Botones "Ver en el mapa" de los encabezados.
  [].forEach.call(document.querySelectorAll('[data-mapa-ver]'), function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); filtrar(a.dataset.mapaVer); irAlMapa(); });
  });
  // Las tarjetas con pin abren el mapa de la página; las demás siguen yendo a Google Maps.
  [].forEach.call(document.querySelectorAll('#comer a[href*="goo.gl"], #visitar a[href*="goo.gl"]'), function (a) {
    var l = L_.filter(function (x) { return limpio(x.maps) === limpio(a.href); })[0];
    if (!l) return;
    a.removeAttribute('target');
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); filtrar(l.tipo); irAlMapa(); abrir(l.id);
    });
  });

  pintar();
  if ('IntersectionObserver' in window) {
    var ojo = new IntersectionObserver(function (e) {
      if (e.some(function (x) { return x.isIntersecting; })) { ojo.disconnect(); cargar().catch(function () {}); }
    }, { rootMargin: '300px' });
    ojo.observe(lienzo);
  } else cargar();
})();
