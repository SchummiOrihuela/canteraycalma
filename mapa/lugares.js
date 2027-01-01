// Lugares del mapa del home. Para agregar uno: copia una línea y pon sus coordenadas.
// lat/lng en null = todavía sin coordenada verificada: NO sale en el mapa y su enlace sigue abriendo Google Maps.
// "maps" debe ser el mismo enlace que usa la tarjeta del index.html: así se conectan tarjeta y pin.
// Fuentes: [osm] OpenStreetMap vía enmalinalco.com/mapa (12-dic-2026) · [sitio] datos del propio index.html
window.CC_LUGARES = [
  { id: 'casa', tipo: 'casa', nombre: 'Cantera & Calma', sub: 'Tu hospedaje', lat: 18.9543301, lng: -99.4965212, maps: 'https://maps.app.goo.gl/Ucr1DRTBHX28PU6QA' }, // [sitio]

  { id: 'maiz-criollo', tipo: 'comer', nombre: 'Maíz Criollo', sub: 'Comida de autor', lat: null, lng: null, maps: 'https://maps.app.goo.gl/CxtUnretmjyBDofN6' },
  { id: 'pancho-villa', tipo: 'comer', nombre: 'Pancho Villa', sub: 'Cortes y mariscos', lat: null, lng: null, maps: 'https://maps.app.goo.gl/ev2MbqGVk2kSmcib8' },
  { id: 'los-placeres', tipo: 'comer', nombre: 'Los Placeres', sub: 'Gourmet fusión', lat: null, lng: null, maps: 'https://maps.app.goo.gl/VGwcAim1ZnY91Nri8' },
  { id: 'casa-diablitos', tipo: 'comer', nombre: 'Casa Diablitos', sub: 'Botanas y mixología', lat: null, lng: null, maps: 'https://maps.app.goo.gl/hdsc4CfA3CbTBB5J7' },
  { id: 'casa-valentina', tipo: 'comer', nombre: 'Casa Valentina', sub: 'Café y baguettes', lat: null, lng: null, maps: 'https://maps.app.goo.gl/URPFu3CVZeKPC7zS7' },
  { id: 'las-palomas', tipo: 'comer', nombre: 'Las Palomas', sub: 'Truchas y mezcal', lat: null, lng: null, maps: 'https://maps.app.goo.gl/DBXcLMNdC2SpoSbX9' },
  { id: 'el-pochote', tipo: 'comer', nombre: 'El Pochote', sub: 'Hamburguesas y pizzas artesanales', lat: null, lng: null, maps: 'https://maps.app.goo.gl/cKCtj7dVVXoqMoPW7' },
  { id: 'mextizo', tipo: 'comer', nombre: 'Mextizo', sub: 'Tlayudas y mole amarillo', lat: null, lng: null, maps: 'https://maps.app.goo.gl/dhfzvUKFxiHoYU1f7' },
  { id: 'casa-colibri', tipo: 'comer', nombre: 'Casa Colibrí', sub: 'Desayunos con vista', lat: null, lng: null, maps: 'https://maps.app.goo.gl/iwBgWd3mWCEA9naXA' },
  { id: 'caudillos', tipo: 'comer', nombre: 'Caudillos', sub: 'El consentido del barrio', lat: null, lng: null, maps: 'https://maps.app.goo.gl/zSZyhu4vqmod3PdN8' },

  { id: 'zona-arqueologica', tipo: 'visitar', nombre: 'Zona Arqueológica', sub: 'Templo monolítico', lat: 18.95333, lng: -99.50319, maps: 'https://goo.gl/maps/93hZW3hCDkwt5A748' }, // [osm]
  { id: 'museo-schneider', tipo: 'visitar', nombre: 'Museo Dr. Luis Mario Schneider', sub: 'Cultura e historia', lat: 18.95143, lng: -99.50136, maps: 'https://goo.gl/maps/N3XAB8QJk75cmc5q9' }, // [osm]
  { id: 'los-bichos', tipo: 'visitar', nombre: 'Museo Vivo Los Bichos', sub: 'Naturaleza interactiva', lat: null, lng: null, maps: 'https://goo.gl/maps/HTkNRxGBguh1KxK5A' },
  { id: 'truchas', tipo: 'visitar', nombre: 'Criadero de Truchas', sub: 'Pesca y albercas', lat: null, lng: null, maps: 'https://goo.gl/maps/izPqnQ6SSpDmnhtg9' },
  { id: 'mezcal-la-cascada', tipo: 'visitar', nombre: 'Mezcal La Cascada', sub: 'Destilado artesanal', lat: null, lng: null, maps: 'https://goo.gl/maps/bV7vviMs2H1bzprA8' },
  { id: 'parroquia', tipo: 'visitar', nombre: 'Parroquia Divino Salvador', sub: 'Iglesia central', lat: 18.9506, lng: -99.497, maps: 'https://goo.gl/maps/WAEcHAemrZTtXRE17' }, // [osm]
  { id: 'chalma', tipo: 'visitar', nombre: 'Santuario Señor de Chalma', sub: 'A unos 15 min en auto', lat: null, lng: null, maps: 'https://goo.gl/maps/z365SXW8mKNbYKf67', lejos: true },
  { id: 'mercado-artesanal', tipo: 'visitar', nombre: 'Mercado Artesanal', sub: 'Artesanías locales', lat: null, lng: null, maps: 'https://goo.gl/maps/9iAWY89nqY9CJK1FA' },
  { id: 'ollinyotl', tipo: 'visitar', nombre: 'Centro Holístico Ollinyotl', sub: 'Spa y bienestar', lat: null, lng: null, maps: 'https://goo.gl/maps/Kz8kb5dx8onf6fqA9' }
];
