/* Oculta los eventos que ya pasaron (la página del artículo sigue viva en su URL).
 *
 * PARA UN EVENTO NUEVO: agrega una línea con su artículo y el ÚLTIMO día que debe verse.
 *   Al día siguiente (hora del centro de México) sus tarjetas desaparecen solas del
 *   home, del blog y de "Sigue explorando".
 * PARA REUSARLO OTRO AÑO: cambia la fecha.
 * Para un texto suelto: <span data-hasta="2027-01-31">...</span>
 * Para probar: agrega ?fecha=2027-01-02 al final de la URL.
 */
(function () {
  var ULTIMO_DIA = {
    'festival-cultural-malinalco':        '2026-10-18',
    'que-hacer-malinalco-noviembre-2026': '2026-11-30',
    'virgen-guadalupe-malinalco':         '2026-12-12',
    'trail-nocturno-malinalco':           '2026-12-19',
    'navidad-posadas-malinalco':          '2026-12-25',
    'ano-nuevo-malinalco':                '2027-01-01',
    'que-hacer-malinalco-enero-2027':     '2027-01-31',
    'puente-febrero-malinalco':           '2027-02-01',
    'fiesta-san-guillermo-malinalco':     '2027-02-10',
    'calendario-fiestas-malinalco':       '2027-12-31'
  };

  var prueba = /[?&]fecha=(\d{4}-\d{2}-\d{2})(?:&|$)/.exec(location.search);
  var hoy = prueba ? prueba[1] : fechaMexico();

  function fechaMexico() {
    var p = {};
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Mexico_City', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day;
  }
  function todos(sel, base) { return Array.prototype.slice.call((base || document).querySelectorAll(sel)); }
  function ocultar(el) { el.setAttribute('data-vencido', ''); el.style.setProperty('display', 'none', 'important'); }

  todos('a.art-card, a.event-card, a.season-card, a.rel-card').forEach(function (a) {
    var m = /\/blog\/([^\/?#]+)/.exec(a.getAttribute('href') || '');
    var fin = m && ULTIMO_DIA.hasOwnProperty(m[1]) ? ULTIMO_DIA[m[1]] : null;
    if (fin && hoy > fin) {
      ocultar(a);
      // Que las tarjetas restantes llenen el renglón
      if (a.classList.contains('rel-card')) a.parentNode.style.gridTemplateColumns = 'repeat(auto-fit,minmax(200px,1fr))';
    }
  });
  todos('[data-hasta]').forEach(function (el) { if (hoy > el.getAttribute('data-hasta')) ocultar(el); });

  // Contador "N artículos" de cada categoría del blog
  todos('.cat-section').forEach(function (sec) {
    var n = todos('.art-card:not([data-vencido])', sec).length, c = sec.querySelector('.cat-count');
    if (c && n) c.textContent = n + (n === 1 ? ' artículo' : ' artículos');
  });

  // Si ya no queda ningún evento, se oculta la sección completa (y su botón de filtro)
  if (document.querySelector('.event-card') && !document.querySelector('.event-card:not([data-vencido])')) {
    todos('[data-cat="eventos"]').forEach(ocultar);
  }
  if (document.querySelector('.season-card') && !document.querySelector('.season-card:not([data-vencido])')) {
    todos('#temporada').forEach(ocultar);
  }
})();
