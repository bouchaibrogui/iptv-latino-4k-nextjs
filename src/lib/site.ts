export const SITE_URL = 'https://iptv-latino-4k.com';
export const WHATSAPP_NUMBER = '212604034330';
export const WHATSAPP_DISPLAY = '+212 604 034 330';
export const EMAIL = 'info@iptv-latino-4k.com';

export const TRIAL_MESSAGE =
  'hola iptv-latino-4k.com, quiero empezar mi prueba gratis de 24 horas.';
export const BUY_MESSAGE =
  'hola iptv-latino-4k.com, quiero comprar una suscripción.';
export function planBuyMessage(tier: string, name: string, price: number): string {
  return 'hola iptv-latino-4k.com, quiero comprar el plan ' + tier + ' de ' + name + ' ($' + price.toFixed(2) + ').';
}
export function waLink(message: string = TRIAL_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
export const TRIAL_LINK = waLink(TRIAL_MESSAGE);
export const BUY_LINK = waLink(BUY_MESSAGE);

export type Plan = { name: string; months: string; price: number; perMonth?: string; devices: number; };
export const PREMIUM_PLANS: Plan[] = [
  { name: '1 mes', months: '1 mes', price: 19.99, devices: 1 },
  { name: '3 meses', months: '3 meses', price: 49.99, perMonth: '$16.66/mes', devices: 1 },
  { name: '6 meses', months: '6 meses', price: 79.99, perMonth: '$13.33/mes', devices: 1 },
  { name: '12 meses', months: '12 meses', price: 99.99, perMonth: '$8.33/mes', devices: 1 },
  { name: '12 meses — 2 dispositivos', months: '12 meses', price: 159.99, devices: 2 },
  { name: '12 meses — 3 dispositivos', months: '12 meses', price: 224.99, devices: 3 },
  { name: '12 meses — 4 dispositivos', months: '12 meses', price: 269.99, devices: 4 },
];
export const BASIC_PLANS: Plan[] = [
  { name: '1 mes', months: '1 mes', price: 14.99, devices: 1 },
  { name: '3 meses', months: '3 meses', price: 24.99, perMonth: '$8.33/mes', devices: 1 },
  { name: '6 meses', months: '6 meses', price: 39.99, perMonth: '$6.66/mes', devices: 1 },
  { name: '12 meses', months: '12 meses', price: 59.99, perMonth: '$4.99/mes', devices: 1 },
  { name: '12 meses — 2 dispositivos', months: '12 meses', price: 109.99, devices: 2 },
  { name: '12 meses — 3 dispositivos', months: '12 meses', price: 159.99, devices: 3 },
  { name: '12 meses — 4 dispositivos', months: '12 meses', price: 199.99, devices: 4 },
];
export const PREMIUM_FEATURES = [
  '57,000+ canales en directo', '185,000+ películas', '49,000+ series',
  'Telemundo, Univision, TUDN, ESPN Deportes y beIN Sports en Español',
  'Fútbol: Liga MX, LaLiga, Champions, Copa Libertadores y más',
  'Novelas, series latinas y cine en español',
  'Guía de TV (EPG)', 'Calidad HD / FHD / 4K / 8K', 'Transmisión rápida y estable', 'Ayuda por WhatsApp',
];
export const BASIC_FEATURES = [
  '10,000+ canales', '80,000 películas y series (VOD)', 'Telemundo, Univision y deportes en español',
  'Guía de TV (EPG)', 'Actualizaciones gratuitas', 'Ayuda por WhatsApp', 'HD / FHD', 'Todos los dispositivos',
];
export const CHANNELS = [
  'Telemundo', 'Univision', 'UniMás', 'TUDN', 'Las Estrellas', 'Azteca Uno', 'ESPN Deportes',
  'beIN Sports en Español', 'Fox Deportes', 'Galavisión', 'Discovery en Español', 'HBO Latino',
  'Cine Latino', 'De Película', 'TNT Series', 'Warner Channel', 'Sony Channel', 'AXN',
  'ESPN', 'HBO', 'Showtime', 'Starz', 'ABC', 'NBC', 'CBS', 'FOX',
];
export type DeviceGuide = { id: string; name: string; note: string; app: string; steps: string[]; };
export const DEVICES: DeviceGuide[] = [
  { id: 'firestick', name: 'Amazon Firestick / Fire TV', note: 'Fire TV Stick, Stick 4K, Stick 4K Max y Fire TV Cube.',
    app: 'IBO Pro Player con Downloader (pregunta por WhatsApp por el código actual)',
    steps: ['Ajustes → Mi Fire TV → Opciones para desarrolladores → activa «Aplicaciones de orígenes desconocidos».', 'Instala la aplicación Downloader desde la tienda de Amazon y ábrela.', 'Descarga IBO Pro Player con Downloader (pregunta por WhatsApp por el código actual) y pulsa Ir para iniciar la descarga.', 'Instala IBO Pro Player, abre la aplicación y copia la dirección MAC y la clave que aparecen en pantalla.', 'Envíanos la MAC y la clave por WhatsApp: activamos tu lista y reinicia la aplicación.'] },
  { id: 'smart-tv', name: 'Smart TV', note: 'Televisores Samsung (Tizen) y LG (webOS).', app: 'IBO Player / Smart IPTV desde la tienda de tu televisor',
    steps: ['Abre la tienda de aplicaciones de tu televisor Samsung o LG e instala IBO Player.', 'Abre IBO Player y anota la dirección MAC y la clave que aparecen en pantalla.', 'Envíanos la MAC y la clave por WhatsApp y activamos tu lista.', 'Reinicia IBO Player: los canales y el VOD se cargan solos.', 'Usa el mando para navegar por la TV en directo, las películas y las series.'] },
  { id: 'android', name: 'Teléfono o tableta Android', note: 'Todos los teléfonos y tabletas Android.', app: 'IPTV Smarters Pro / TiviMate',
    steps: ['Instala IPTV Smarters Pro desde Google Play.', 'Elige «Iniciar sesión con la API de Xtream Codes».', 'Introduce el usuario, la contraseña y la dirección del servidor que te enviamos por WhatsApp.', 'Pulsa Añadir usuario y espera a que se carguen los canales y la guía.', 'Empieza a ver: los favoritos y la repetición ya vienen incluidos.'] },
  { id: 'android-tv', name: 'Android TV / Google TV', note: 'Decodificadores Android TV, Google TV Streamer y Chromecast con Google TV.', app: 'TiviMate',
    steps: ['Instala TiviMate desde Google Play en tu Android TV.', 'Abre TiviMate y elige Añadir lista, luego inicio de sesión Xtream Codes.', 'Introduce el usuario, la contraseña y la dirección del servidor que te enviamos por WhatsApp.', 'Deja que se actualicen la lista y la guía y navega por la programación.', 'Añade favoritos para tener tus canales principales a un toque.'] },
  { id: 'iphone', name: 'iPhone / iPad', note: 'Dispositivos iOS y iPadOS.', app: 'IPTV Smarters Pro / GSE Smart IPTV',
    steps: ['Instala IPTV Smarters Pro desde la App Store.', 'Elige «Iniciar sesión con la API de Xtream Codes».', 'Introduce el usuario, la contraseña y la dirección del servidor que te enviamos por WhatsApp.', 'Pulsa Añadir usuario y deja que se cargue la guía.', 'Ve la TV en directo en cualquier lugar, por Wi-Fi o datos móviles.'] },
  { id: 'apple-tv', name: 'Apple TV', note: 'Apple TV 4K y Apple TV HD.', app: 'IPTV Smarters Pro / iPlayTV',
    steps: ['Instala tu reproductor IPTV desde la App Store en el Apple TV.', 'Abre la aplicación y elige el inicio de sesión Xtream Codes.', 'Introduce el usuario, la contraseña y la dirección del servidor que te enviamos por WhatsApp.', 'Espera a que se carguen la lista y la guía.', 'Navega por la guía con el mando Siri Remote.'] },
  { id: 'mac', name: 'Mac', note: 'Ordenadores y portátiles macOS.', app: 'IPTV Smarters Pro / VLC',
    steps: ['Instala IPTV Smarters Pro para Mac o abre VLC.', 'Inicia sesión con los datos Xtream Codes que te enviamos por WhatsApp.', 'Deja que se carguen la lista de canales y la guía.', 'Usa la pantalla completa para verlo a lo grande.', 'Escríbenos por WhatsApp si algún canal necesita actualizarse.'] },
  { id: 'windows', name: 'Windows', note: 'Ordenadores y portátiles con Windows 10 y 11.', app: 'IPTV Smarters Pro / VLC / MyIPTV Player',
    steps: ['Instala IPTV Smarters Pro para Windows.', 'Inicia sesión con los datos Xtream Codes que te enviamos por WhatsApp.', 'Deja que se carguen la lista y la guía.', 'Fija la aplicación a la barra de tareas para abrirla con un clic.', 'Para ver en 4K, usa cable Ethernet siempre que puedas.'] },
  { id: 'mag', name: 'MAG', note: 'MAG 524, MAG 540 y otros decodificadores MAG.', app: 'Portal integrado (Stalker)',
    steps: ['Ve a Ajustes → Ajustes del sistema → Servidores → Portales.', 'Introduce la dirección del portal que te enviamos por WhatsApp.', 'Reinicia el decodificador y deja que se cargue el portal.', 'Tus canales aparecen en la interfaz integrada.', 'Si el portal no carga, envíanos tu dirección MAC por WhatsApp.'] },
  { id: 'enigma2', name: 'Enigma2', note: 'Receptores satélite Enigma2.', app: 'Xtream Codes / lista M3U',
    steps: ['Envíanos los datos de tu dispositivo por WhatsApp y preparamos tu línea.', 'Te enviamos la lista o el archivo de favoritos a tu receptor.', 'Sube el archivo a tu decodificador Enigma2 y reinícialo.', 'Los canales aparecen en tu lista de favoritos.', 'Escríbenos por WhatsApp si alguna lista necesita actualizarse.'] },
  { id: 'formuler', name: 'Formuler', note: 'Formuler Z11 Pro Max y otros decodificadores Formuler.', app: 'MYTVOnline',
    steps: ['Abre MYTVOnline en tu decodificador Formuler.', 'Elige Añadir portal e introduce los datos del portal que te enviamos por WhatsApp.', 'Conéctate y deja que se cargue la lista.', 'Navega por la TV en directo, el VOD y la guía en MYTVOnline.', 'Usa el mando para crear favoritos y grabaciones.'] },
  { id: 'nvidia', name: 'Nvidia Shield', note: 'Nvidia Shield TV y Shield TV Pro.', app: 'TiviMate',
    steps: ['Instala TiviMate desde Google Play en tu Shield.', 'Abre TiviMate y añade una lista con inicio de sesión Xtream Codes.', 'Introduce el usuario, la contraseña y la dirección del servidor que te enviamos por WhatsApp.', 'Deja que se actualice la guía y disfruta del 4K.', 'El Shield gestiona el 4K y la mejora de imagen mejor que ningún otro decodificador.'] },
  { id: 'roku', name: 'Roku', note: 'Dispositivos Roku y televisores Roku.', app: 'Duplicación de pantalla',
    steps: ['Roku no ejecuta aplicaciones de reproductor IPTV directamente: usa la duplicación de pantalla.', 'Instala IPTV Smarters Pro en tu teléfono o tableta.', 'Inicia sesión con los datos que te enviamos por WhatsApp.', 'Duplica la pantalla de tu teléfono en tu Roku.', 'Para la mejor experiencia, usa un Firestick o un Android TV en el mismo televisor.'] },
];
export const HOME_FAQ = [
  { q: '¿Qué es IPTV Latino 4K?', a: 'IPTV Latino 4K es una suscripción de IPTV en español con más de 57,000 canales en directo, 185,000 películas y 49,000 series en HD, Full HD, 4K y 8K. Incluye Telemundo, Univision, TUDN, ESPN Deportes, beIN Sports en Español, novelas, fútbol latino y cine en español, y funciona en Firestick, Smart TV, Android, iOS, Windows, Mac y más.' },
  { q: '¿Cómo funciona la prueba gratis de 24 horas?', a: 'Escríbenos por WhatsApp y activamos una prueba gratis de 24 horas, sin pedirte los datos de tu tarjeta. Prueba todos los canales, todos los deportes y todas las películas en tu propia casa antes de pagar nada.' },
  { q: '¿Cuál es la diferencia entre Basic y Premium?', a: 'Basic te da más de 10,000 canales y 80,000 películas y series en HD/FHD desde $14.99 al mes. Premium te da 57,000+ canales, 185,000 películas y series, 4K/8K, todos los deportes y las novelas latinas desde $19.99 al mes.' },
  { q: '¿Qué dispositivos son compatibles?', a: 'Firestick, Fire TV, televisores Samsung y LG, Android TV, teléfonos y tabletas Android e iOS, Apple TV, Windows, Mac, MAG, Enigma2, Formuler, Nvidia Shield y Roku (con duplicación de pantalla).' },
  { q: '¿Cómo pago y cuál es la política de reembolso?', a: 'Pagas con tarjeta o con los métodos que confirmamos por WhatsApp. Si el servicio no funciona y nuestro equipo de ayuda no puede solucionarlo, puedes pedir un reembolso: consulta la página de política de reembolso.' },
  { q: '¿Puedo ver en más de un dispositivo?', a: 'Sí. Los planes anuales Premium cubren 2, 3 o 4 dispositivos a la vez: $159.99, $224.99 y $269.99 al año.' },
  { q: '¿La prueba gratis de 24 horas es de verdad gratis?', a: 'Sí. La prueba te da acceso Premium completo durante 24 horas: todos los canales, todas las películas, todos los partidos, y nunca te pedimos los datos de tu tarjeta. Escríbenos por WhatsApp, la activamos en pocos minutos y lo pruebas todo en tu propio televisor.' },
  { q: '¿Qué pasa cuando termina la prueba de 24 horas?', a: 'No se cobra nada y nada se renueva solo. La prueba simplemente se detiene. Si te gustó, elige un plan en la página de planes — Basic desde $14.99 al mes o Premium desde $19.99 al mes — y escríbenos por WhatsApp para activarlo. Si no te convence, te vas sin pagar nada.' },
  { q: '¿IPTV Latino 4K es una estafa?', a: 'Es una pregunta justa, y es justo por eso que existe la prueba. No pagas nada primero: pruebas el servicio real gratis durante 24 horas, sin datos de tarjeta, y ves los canales y la calidad en tu propio televisor antes de decidir. Si no te funciona, te vas sin pagar nada. Los precios están claros en la página de planes y la ayuda responde por WhatsApp. Somos un sitio independiente de guías, sin afiliación con ningún proveedor ni canal: consulta la página de descargo de responsabilidad.' },
  { q: '¿Cómo activo la prueba gratis?', a: 'Toca cualquier botón de prueba gratis de este sitio. Se abre WhatsApp con un mensaje ya escrito: solo tienes que enviarlo. Dinos tu dispositivo (Firestick, Smart TV, teléfono o el que sea) y te enviamos tus datos de acceso y te ayudamos a instalar, gratis.' },
];
