// Lugares del mapa del home. Para agregar uno: copia una línea y pon sus coordenadas.
// lat/lng en null = todavía sin coordenada verificada: NO sale en el mapa y su enlace sigue abriendo Google Maps.
// "maps" debe ser el mismo enlace que usa la tarjeta del index.html: así se conectan tarjeta y pin.
// Coordenadas: fichas de Google Maps de cada enlace, leídas el 1-ene-2027. lejos: true = no estira el encuadre inicial.
window.CC_LUGARES = [
  { id: 'casa', tipo: 'casa', nombre: 'Cantera & Calma', sub: 'Tu hospedaje', lat: 18.9543301, lng: -99.4965212, maps: 'https://maps.app.goo.gl/Ucr1DRTBHX28PU6QA' }, // [sitio]

  { id: 'maiz-criollo', tipo: 'comer', nombre: 'Maíz Criollo', sub: 'Comida de autor', lat: 18.9502696, lng: -99.4994821, maps: 'https://maps.app.goo.gl/CxtUnretmjyBDofN6' },
  { id: 'pancho-villa', tipo: 'comer', nombre: 'Pancho Villa', sub: 'Cortes y mariscos', lat: 18.9514568, lng: -99.4984082, maps: 'https://maps.app.goo.gl/ev2MbqGVk2kSmcib8' },
  { id: 'los-placeres', tipo: 'comer', nombre: 'Los Placeres', sub: 'Gourmet fusión', lat: 18.9512753, lng: -99.498472, maps: 'https://maps.app.goo.gl/VGwcAim1ZnY91Nri8' },
  { id: 'casa-diablitos', tipo: 'comer', nombre: 'Casa Diablitos', sub: 'Botanas y mixología', lat: 18.9512999, lng: -99.4998698, maps: 'https://maps.app.goo.gl/hdsc4CfA3CbTBB5J7' },
  { id: 'casa-valentina', tipo: 'comer', nombre: 'Casa Valentina', sub: 'Café y baguettes', lat: 18.9513917, lng: -99.4972741, maps: 'https://maps.app.goo.gl/URPFu3CVZeKPC7zS7' },
  { id: 'las-palomas', tipo: 'comer', nombre: 'Las Palomas', sub: 'Truchas y mezcal', lat: 18.9512064, lng: -99.4994949, maps: 'https://maps.app.goo.gl/DBXcLMNdC2SpoSbX9' },
  { id: 'el-pochote', tipo: 'comer', nombre: 'El Pochote', sub: 'Hamburguesas y pizzas artesanales', lat: 18.94948, lng: -99.498482, maps: 'https://maps.app.goo.gl/cKCtj7dVVXoqMoPW7' },
  { id: 'mextizo', tipo: 'comer', nombre: 'Mextizo', sub: 'Tlayudas y mole amarillo', lat: 18.9509478, lng: -99.4987093, maps: 'https://maps.app.goo.gl/dhfzvUKFxiHoYU1f7' },
  { id: 'casa-colibri', tipo: 'comer', nombre: 'Casa Colibrí', sub: 'Desayunos con vista', lat: 18.9510467, lng: -99.4985673, maps: 'https://maps.app.goo.gl/iwBgWd3mWCEA9naXA' },
  { id: 'caudillos', tipo: 'comer', nombre: 'Caudillos', sub: 'El consentido del barrio', lat: 18.9515106, lng: -99.4975091, maps: 'https://maps.app.goo.gl/zSZyhu4vqmod3PdN8' },

  { id: 'zona-arqueologica', tipo: 'visitar', nombre: 'Zona Arqueológica', sub: 'Templo monolítico', lat: 18.9530972, lng: -99.503025, maps: 'https://goo.gl/maps/93hZW3hCDkwt5A748' },
  { id: 'museo-schneider', tipo: 'visitar', nombre: 'Museo Dr. Luis Mario Schneider', sub: 'Cultura e historia', lat: 18.9511054, lng: -99.5013875, maps: 'https://goo.gl/maps/N3XAB8QJk75cmc5q9' },
  { id: 'los-bichos', tipo: 'visitar', nombre: 'Museo Vivo Los Bichos', sub: 'Naturaleza interactiva', lat: 18.9413686, lng: -99.4981893, maps: 'https://goo.gl/maps/HTkNRxGBguh1KxK5A' },
  { id: 'truchas', tipo: 'visitar', nombre: 'Criadero de Truchas', sub: 'Pesca y albercas', lat: 18.9362124, lng: -99.4978996, maps: 'https://goo.gl/maps/izPqnQ6SSpDmnhtg9' },
  { id: 'mezcal-la-cascada', tipo: 'visitar', nombre: 'Mezcal La Cascada', sub: 'Destilado artesanal', lat: 18.9180718, lng: -99.5352465, maps: 'https://goo.gl/maps/bV7vviMs2H1bzprA8', lejos: true },
  { id: 'parroquia', tipo: 'visitar', nombre: 'Parroquia Divino Salvador', sub: 'Iglesia central', lat: 18.951019, lng: -99.497307, maps: 'https://goo.gl/maps/WAEcHAemrZTtXRE17' },
  { id: 'chalma', tipo: 'visitar', nombre: 'Santuario Señor de Chalma', sub: 'A unos 15 min en auto', lat: 18.9326269, lng: -99.4344674, maps: 'https://goo.gl/maps/z365SXW8mKNbYKf67', lejos: true },
  { id: 'mercado-artesanal', tipo: 'visitar', nombre: 'Mercado Artesanal', sub: 'Artesanías locales', lat: 18.9509416, lng: -99.4937477, maps: 'https://goo.gl/maps/9iAWY89nqY9CJK1FA' },
  { id: 'ollinyotl', tipo: 'visitar', nombre: 'Centro Holístico Ollinyotl', sub: 'Spa y bienestar', lat: 18.9481643, lng: -99.4864065, maps: 'https://goo.gl/maps/Kz8kb5dx8onf6fqA9' }
];
