/* In Da Club · carta, idiomas, horario y evento.
   Para cambiar un precio o un plato basta con editar CARTA (abajo).
   Teléfono: escribirlo en TEL (p. ej. '+34600000000') y aparecen solos los botones de llamar. */
(function () {
  'use strict';

  var TEL = '';

  /* ---------- HORARIO (0 = domingo) · null = cerrado · se puede pasar de medianoche ---------- */
  var HORARIO = {
    1: null, 2: ['19:00', '03:30'], 3: ['19:00', '03:30'], 4: ['19:00', '03:30'],
    5: ['19:00', '03:30'], 6: ['19:00', '03:30'], 0: ['19:00', '03:30']
  };

  /* ---------- EVENTO (se oculta solo cuando pasa la fecha de «hasta») ---------- */
  var EVENTO = {
    hasta: '2027-01-01T06:00:00Z',
    url: 'https://entradas.tickety.es/events/fin-de-ano-in-da-club'
  };

  /* ---------- CARTA ----------
     p: precio · p: [a, b] dos tamaños (los nombres en «t» de la categoría) · d: descripción en es/en/fr/de */
  var CARTA = [
    { id: 'hamb', n: ['Hamburguesas', 'Burgers', 'Burgers', 'Burger'], it: [
      { n: 'In Da Club', p: 8, d: ['Pan brioche, queso cheddar, salsa de miel y mostaza, canónigos, tomate, cebolla caramelizada, huevo, bacon y nuestra carne de ternera 100 % vacuno.', 'Brioche bun, cheddar, honey mustard sauce, lamb’s lettuce, tomato, caramelised onion, egg, bacon and our 100 % beef patty.', 'Pain brioche, cheddar, sauce miel-moutarde, mâche, tomate, oignon caramélisé, œuf, bacon et notre steak 100 % bœuf.', 'Briochebrötchen, Cheddar, Honig-Senf-Soße, Feldsalat, Tomate, karamellisierte Zwiebeln, Ei, Bacon und unser Patty aus 100 % Rind.'] },
      { n: 'Smash Burger', p: 6, d: ['Pan brioche, queso, salsa burger, pepinillos, cebolla, bacon crujiente y doble carne smash.', 'Brioche bun, cheese, burger sauce, pickles, onion, crispy bacon and a double smash patty.', 'Pain brioche, fromage, sauce burger, cornichons, oignon, bacon croustillant et double steak smash.', 'Briochebrötchen, Käse, Burgersoße, Gurken, Zwiebeln, knuspriger Bacon und doppeltes Smash-Patty.'] },
      { n: 'Chicken Burger', p: 6.5, d: ['Pan brioche, salsa cheddar, tomate, cebolla, lechuga y nuestra pechuga de pollo crunchy.', 'Brioche bun, cheddar sauce, tomato, onion, lettuce and our crunchy chicken breast.', 'Pain brioche, sauce cheddar, tomate, oignon, laitue et notre blanc de poulet croustillant.', 'Briochebrötchen, Cheddarsoße, Tomate, Zwiebeln, Salat und unsere knusprige Hähnchenbrust.'] },
      { n: 'Veggie Burger', p: 7, d: ['Pan de semillas, mayonesa veggie, queso veggie, tomate, cebolla, lechuga y carne veggie crunchy.', 'Seeded bun, vegan mayo, vegan cheese, tomato, onion, lettuce and a crunchy veggie patty.', 'Pain aux graines, mayonnaise végétale, fromage végétal, tomate, oignon, laitue et steak végétal croustillant.', 'Körnerbrötchen, vegane Mayo, veganer Käse, Tomate, Zwiebeln, Salat und knuspriges Veggie-Patty.'] }
    ] },
    { id: 'metro', n: ['Salchichas de metro', 'Metre-long sausages', 'Saucisses au mètre', 'Meterwürste'], t: [['½ metro', '1 metro'], ['½ metre', '1 metre'], ['½ mètre', '1 mètre'], ['½ Meter', '1 Meter']], it: [
      { n: 'Normal', p: [10.5, 15], d: ['Salchicha, tres salsas y papas fritas.', 'Sausage, three sauces and fries.', 'Saucisse, trois sauces et frites.', 'Wurst, drei Soßen und Pommes.'] },
      { n: 'Especial', p: [12.5, 16], d: ['Salchicha, tres salsas, papas fritas, jamón y queso.', 'Sausage, three sauces, fries, ham and cheese.', 'Saucisse, trois sauces, frites, jambon et fromage.', 'Wurst, drei Soßen, Pommes, Schinken und Käse.'] },
      { n: 'In Da Club', p: [15, 20], d: ['Salchicha, tres salsas, papas fritas, jamón, queso, pollo y mechada.', 'Sausage, three sauces, fries, ham, cheese, chicken and shredded beef.', 'Saucisse, trois sauces, frites, jambon, fromage, poulet et bœuf effiloché.', 'Wurst, drei Soßen, Pommes, Schinken, Käse, Hähnchen und gezupftes Rindfleisch.'] }
    ] },
    { id: 'boc', n: ['Bocadillos', 'Sandwiches', 'Sandwichs', 'Sandwiches'], it: [
      { n: 'Pollo', p: 4, d: ['Pollo desmenuzado con mayonesa, lechuga, tomate, cebolla y queso amarillo.', 'Shredded chicken with mayo, lettuce, tomato, onion and cheese.', 'Poulet effiloché, mayonnaise, laitue, tomate, oignon et fromage.', 'Gezupftes Hähnchen mit Mayo, Salat, Tomate, Zwiebeln und Käse.'] },
      { n: 'Mechada', p: 4, d: ['Carne mechada, lechuga, tomate, cebolla y queso amarillo.', 'Shredded beef, lettuce, tomato, onion and cheese.', 'Bœuf effiloché, laitue, tomate, oignon et fromage.', 'Gezupftes Rindfleisch, Salat, Tomate, Zwiebeln und Käse.'] },
      { n: 'Serranito', p: 4.5, d: ['Jamón serrano, orégano y aceite de oliva.', 'Serrano ham, oregano and olive oil.', 'Jambon serrano, origan et huile d’olive.', 'Serranoschinken, Oregano und Olivenöl.'] }
    ] },
    { id: 'toto', n: ['Totopos', 'Nachos', 'Nachos', 'Nachos'], it: [
      { n: 'Totopos', p: 5, d: ['Tortillas de maíz fritas con guacamole y pico de gallo.', 'Fried corn tortilla chips with guacamole and pico de gallo.', 'Chips de maïs avec guacamole et pico de gallo.', 'Maischips mit Guacamole und Pico de Gallo.'] },
      { n: 'Totopos In Da Club', p: 7, d: ['Tortillas de maíz fritas con guacamole, pico de gallo, chili con carne, cheddar y jalapeños.', 'Corn chips with guacamole, pico de gallo, chili con carne, cheddar and jalapeños.', 'Chips de maïs avec guacamole, pico de gallo, chili con carne, cheddar et jalapeños.', 'Maischips mit Guacamole, Pico de Gallo, Chili con Carne, Cheddar und Jalapeños.'] },
      { n: 'Totopos In Da Club doble', p: 12, d: ['Ración doble: guacamole, pico de gallo, chili con carne, cheddar y jalapeños.', 'Double portion: guacamole, pico de gallo, chili con carne, cheddar and jalapeños.', 'Portion double : guacamole, pico de gallo, chili con carne, cheddar et jalapeños.', 'Doppelte Portion: Guacamole, Pico de Gallo, Chili con Carne, Cheddar und Jalapeños.'] }
    ] },
    { id: 'papas', n: ['Papas', 'Fries', 'Frites', 'Pommes'], t: [['½ ración', '1 ración'], ['½ portion', '1 portion'], ['½ portion', '1 portion'], ['½ Portion', '1 Portion']], it: [
      { n: 'Tres salsas', p: [4, 7], d: ['Crujientes papas fritas con ketchup, mayonesa y mostaza.', 'Crispy fries with ketchup, mayo and mustard.', 'Frites croustillantes avec ketchup, mayonnaise et moutarde.', 'Knusprige Pommes mit Ketchup, Mayo und Senf.'] },
      { n: 'Papas In Da Club', p: [6, 10], d: ['Papas fritas con las tres salsas, jamón, queso, mechada y pollo.', 'Fries with the three sauces, ham, cheese, shredded beef and chicken.', 'Frites avec les trois sauces, jambon, fromage, bœuf effiloché et poulet.', 'Pommes mit den drei Soßen, Schinken, Käse, Rindfleisch und Hähnchen.'] },
      { n: 'De la abuela', p: [5, 10], d: ['Papas de la abuela con bacon y salsa cheddar.', 'Grandma’s potatoes with bacon and cheddar sauce.', 'Pommes de terre de grand-mère, bacon et sauce cheddar.', 'Omas Kartoffeln mit Bacon und Cheddarsoße.'] }
    ] },
    { id: 'picar', n: ['Para picar', 'To share', 'À grignoter', 'Zum Teilen'], it: [
      { n: 'Alitas barbacoa', p: 6, d: ['Alitas de pollo fritas, bañadas en nuestra salsa barbacoa al whisky, con cebolla frita crujiente y cebollino.', 'Fried chicken wings in our whisky BBQ sauce with crispy onion and chives.', 'Ailes de poulet frites, sauce barbecue au whisky, oignon croustillant et ciboulette.', 'Frittierte Chicken Wings in Whisky-BBQ-Soße mit Röstzwiebeln und Schnittlauch.'] },
      { n: 'Tacos', p: 7, d: ['Tortilla de maíz con guacamole, canónigos, pico de gallo, secreto de cerdo, salsa agria y perlitas de mozzarella.', 'Corn tortilla with guacamole, lamb’s lettuce, pico de gallo, Iberian pork, sour cream and mozzarella pearls.', 'Tortilla de maïs, guacamole, mâche, pico de gallo, porc ibérique, crème aigre et perles de mozzarella.', 'Maistortilla mit Guacamole, Feldsalat, Pico de Gallo, Iberico-Schwein, Sauerrahm und Mozzarellaperlen.'] },
      { n: 'Tequeños (6 uds.)', p: 6, d: ['Palitos de queso blanco envueltos en masa crujiente.', 'White cheese sticks wrapped in crispy dough.', 'Bâtonnets de fromage blanc en pâte croustillante.', 'Weißkäsesticks im knusprigen Teigmantel.'] },
      { n: 'Nuggets (8 uds.)', p: 6, d: ['', '', '', ''] }
    ] },
    { id: 'tapas', n: ['Tapas', 'Tapas', 'Tapas', 'Tapas'], it: [
      { n: 'Gildas', p: 2.5, d: ['Aceitunas, boquerón en vinagre y guindilla piparra.', 'Olives, pickled anchovy and piparra pepper.', 'Olives, anchois au vinaigre et piment piparra.', 'Oliven, eingelegte Sardelle und Piparra-Chili.'] },
      { n: 'Croquetas', p: 1.5, d: ['De atún o de pollo.', 'Tuna or chicken.', 'Au thon ou au poulet.', 'Mit Thunfisch oder Hähnchen.'] },
      { n: 'Montaditos', p: 3.5, d: ['Pimientos y cebolla pochados con queso rulo de cabra.', 'Sautéed peppers and onion with goat’s cheese.', 'Poivrons et oignon fondus au fromage de chèvre.', 'Geschmorte Paprika und Zwiebeln mit Ziegenkäse.'] },
      { n: 'Hummus', p: 5, d: ['Con pan tostado.', 'With toasted bread.', 'Avec pain grillé.', 'Mit geröstetem Brot.'] },
      { n: 'Ensaladilla', p: 5.5, d: ['Papas guisadas, atún, cebolla, huevo, pimientos, aceitunas y mayonesa.', 'Potato salad with tuna, onion, egg, peppers, olives and mayo.', 'Salade de pommes de terre, thon, oignon, œuf, poivrons, olives et mayonnaise.', 'Kartoffelsalat mit Thunfisch, Zwiebeln, Ei, Paprika, Oliven und Mayo.'] },
      { n: 'Mini tortilla', p: 6, d: ['Papas y huevos.', 'Potato and egg omelette.', 'Omelette aux pommes de terre.', 'Kartoffel-Tortilla.'] },
      { n: 'Almogrote canario', p: 6.5, d: ['Almogrote con pan tostado.', 'Canarian cheese spread with toasted bread.', 'Pâte de fromage canarienne avec pain grillé.', 'Kanarische Käsecreme mit geröstetem Brot.'] },
      { n: 'Queso asado', p: 7.5, d: ['Con mojo verde, rojo y mermelada.', 'With green and red mojo and jam.', 'Avec mojo vert, rouge et confiture.', 'Mit grüner und roter Mojo und Marmelade.'] },
      { n: 'Pimientos de padrón', p: 8.99, d: ['Fritos con aceite de oliva y sal en escamas.', 'Fried in olive oil with flaky salt.', 'Frits à l’huile d’olive et fleur de sel.', 'In Olivenöl gebraten mit Flockensalz.'] },
      { n: 'Salpicón de pulpo', p: 9, d: ['Pulpo, pimiento rojo y verde, cebolla, tomate, aceite de oliva, vinagre y sal.', 'Octopus, red and green pepper, onion, tomato, olive oil, vinegar and salt.', 'Poulpe, poivron rouge et vert, oignon, tomate, huile d’olive, vinaigre et sel.', 'Pulpo, rote und grüne Paprika, Zwiebeln, Tomate, Olivenöl, Essig und Salz.'] },
      { n: 'Huevos rotos', p: 9, d: ['Papas fritas, huevos, chorizo de Teror y pimentón dulce.', 'Fries, eggs, Teror chorizo and sweet paprika.', 'Frites, œufs, chorizo de Teror et paprika doux.', 'Pommes, Eier, Chorizo aus Teror und süßer Paprika.'] },
      { n: 'Secreto de cerdo', p: 10.5, d: ['Con papas fritas y pimiento de piquillo.', 'With fries and piquillo pepper.', 'Avec frites et piment piquillo.', 'Mit Pommes und Piquillo-Paprika.'] }
    ] },
    { id: 'tablas', n: ['Tablas', 'Boards', 'Planches', 'Platten'], t: [['media', 'entera'], ['half', 'full'], ['demi', 'entière'], ['halb', 'ganz']], it: [
      { n: 'Tabla de jamón ibérico', p: [8, 13], d: ['', '', '', ''] },
      { n: 'Tabla de quesos', p: [7, 13], d: ['', '', '', ''] },
      { n: 'Tabla mixta', p: 12, d: ['Jamón ibérico y quesos.', 'Iberian ham and cheeses.', 'Jambon ibérique et fromages.', 'Iberico-Schinken und Käse.'] }
    ] },
    { id: 'vinos', n: ['Vinos', 'Wines', 'Vins', 'Weine'], it: [
      { n: 'Protos Ribera del Duero', p: 3.5, d: ['Tinto.', 'Red.', 'Rouge.', 'Rotwein.'] },
      { n: 'Cune Rioja', p: 3.5, d: ['Tinto.', 'Red.', 'Rouge.', 'Rotwein.'] },
      { n: 'Viña Norte Acentejo', p: 3.5, d: ['Tinto de Tenerife.', 'Red from Tenerife.', 'Rouge de Tenerife.', 'Rotwein aus Teneriffa.'] },
      { n: 'Protos Verdejo', p: 3.5, d: ['Blanco.', 'White.', 'Blanc.', 'Weißwein.'] },
      { n: 'Mencey Chasna afrutado', p: 3.5, d: ['Blanco afrutado de Tenerife.', 'Fruity white from Tenerife.', 'Blanc fruité de Tenerife.', 'Fruchtiger Weißwein aus Teneriffa.'] }
    ] },
    { id: 'coct', n: ['Cócteles', 'Cocktails', 'Cocktails', 'Cocktails'], s: ['Pregunta el precio en la barra.', 'Ask at the bar for prices.', 'Demandez les prix au bar.', 'Preise an der Bar.'], it: [
      { n: 'Tinto de verano', d: ['', '', '', ''] },
      { n: 'Mojito', d: ['', '', '', ''] },
      { n: 'Sex on the Beach', d: ['Vodka, zumo de melocotón, zumo de naranja y granadina.', 'Vodka, peach juice, orange juice and grenadine.', 'Vodka, jus de pêche, jus d’orange et grenadine.', 'Wodka, Pfirsichsaft, Orangensaft und Grenadine.'] },
      { n: 'Piña colada', d: ['Ron blanco, Malibú, puré de coco y zumo de piña.', 'White rum, Malibu, coconut purée and pineapple juice.', 'Rhum blanc, Malibu, purée de coco et jus d’ananas.', 'Weißer Rum, Malibu, Kokospüree und Ananassaft.'] },
      { n: 'Long Island', d: ['Vodka, ginebra, ron blanco, triple seco, limón, azúcar, Pepsi y un chorrito de agua con gas.', 'Vodka, gin, white rum, triple sec, lemon, sugar, Pepsi and a splash of soda.', 'Vodka, gin, rhum blanc, triple sec, citron, sucre, Pepsi et un trait d’eau gazeuse.', 'Wodka, Gin, weißer Rum, Triple Sec, Zitrone, Zucker, Pepsi und ein Schuss Soda.'] },
      { n: 'Tequila Sunrise', d: ['Tequila, zumo de naranja y granadina.', 'Tequila, orange juice and grenadine.', 'Tequila, jus d’orange et grenadine.', 'Tequila, Orangensaft und Grenadine.'] },
      { n: 'Daiquiri', d: ['Ron blanco, limón y azúcar. Sabores al gusto.', 'White rum, lemon and sugar. Flavours to taste.', 'Rhum blanc, citron et sucre. Parfums au choix.', 'Weißer Rum, Zitrone und Zucker. Sorten nach Wahl.'] },
      { n: 'Margarita', d: ['Tequila, triple seco y lima. Sabores al gusto.', 'Tequila, triple sec and lime. Flavours to taste.', 'Tequila, triple sec et citron vert. Parfums au choix.', 'Tequila, Triple Sec und Limette. Sorten nach Wahl.'] },
      { n: 'Blue Lagoon', d: ['Vodka, curaçao azul y refresco de limón.', 'Vodka, blue curaçao and lemon soda.', 'Vodka, curaçao bleu et soda citron.', 'Wodka, Blue Curaçao und Zitronenlimonade.'] },
      { n: 'Espresso Martini', d: ['Vodka, café y azúcar.', 'Vodka, coffee and sugar.', 'Vodka, café et sucre.', 'Wodka, Kaffee und Zucker.'] }
    ] }
  ];

  /* ---------- TEXTOS ---------- */
  var T = {
    en: { rTop: 'Review', nCarta: 'Menu', nFiesta: 'Celebrations', nDonde: 'Find us', lead: 'Burgers, metre-long sausages, tapas and cocktails with great music. From dinner to party without moving, right in the centre of La Laguna.', bCarta: 'See the menu', bLlegar: 'Directions', bLlamar: 'Call', cK: 'the menu', cT: 'Food & drinks', nota: 'Allergies or intolerances? Ask us and we will tell you the allergens in each dish.', eK: 'next event', eB: 'Buy tickets', fK: 'celebrating?', fT: 'Birthdays, parties & groups', fD: 'Dinner, drinks and music in one place. Message us on Instagram and we will set up your celebration.', fB: 'Message us on Instagram', rT: 'Had a good time?', rD: 'Tell people on Google: your review helps us a lot and only takes a minute.', rB: 'Write a review', rV: 'Read the reviews', dK: 'see you soon', dT: 'Find us', hT: 'Opening hours', abierto: 'Open now · until ', cerrado: 'Closed now', abre: 'Opens ', hoy: 'today at ', dia: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], closed: 'Closed' },
    fr: { rTop: 'Avis', nCarta: 'Carte', nFiesta: 'Fêtes', nDonde: 'Nous trouver', lead: 'Burgers, saucisses au mètre, tapas et cocktails avec de la bonne musique. Du dîner à la fête sans bouger, en plein centre de La Laguna.', bCarta: 'Voir la carte', bLlegar: 'Itinéraire', bLlamar: 'Appeler', cK: 'la carte', cT: 'À manger et à boire', nota: 'Allergies ou intolérances ? Demandez-nous les allergènes de chaque plat.', eK: 'prochain événement', eB: 'Acheter des billets', fK: 'une fête ?', fT: 'Anniversaires, fêtes et groupes', fD: 'Dîner, verres et musique au même endroit. Écrivez-nous sur Instagram et nous préparons votre fête.', fB: 'Écrivez-nous sur Instagram', rT: 'Vous avez passé un bon moment ?', rD: 'Dites-le sur Google : votre avis nous aide beaucoup et ne prend qu’une minute.', rB: 'Écrire un avis', rV: 'Lire les avis', dK: 'à bientôt', dT: 'Nous trouver', hT: 'Horaires', abierto: 'Ouvert · jusqu’à ', cerrado: 'Fermé', abre: 'Ouvre ', hoy: 'aujourd’hui à ', dia: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'], closed: 'Fermé' },
    de: { rTop: 'Bewerten', nCarta: 'Karte', nFiesta: 'Feiern', nDonde: 'Anfahrt', lead: 'Burger, Meterwürste, Tapas und Cocktails mit guter Musik. Vom Abendessen bis zur Party ohne Ortswechsel, mitten in La Laguna.', bCarta: 'Karte ansehen', bLlegar: 'Route', bLlamar: 'Anrufen', cK: 'die karte', cT: 'Essen & Trinken', nota: 'Allergien oder Unverträglichkeiten? Fragen Sie uns nach den Allergenen.', eK: 'nächstes event', eB: 'Tickets kaufen', fK: 'was zu feiern?', fT: 'Geburtstage, Partys & Gruppen', fD: 'Essen, Drinks und Musik an einem Ort. Schreib uns auf Instagram und wir organisieren deine Feier.', fB: 'Auf Instagram schreiben', rT: 'Hat es dir gefallen?', rD: 'Erzähl es auf Google: Deine Bewertung hilft uns sehr und dauert nur eine Minute.', rB: 'Bewertung schreiben', rV: 'Bewertungen lesen', dK: 'bis bald', dT: 'Anfahrt', hT: 'Öffnungszeiten', abierto: 'Jetzt geöffnet · bis ', cerrado: 'Jetzt geschlossen', abre: 'Öffnet ', hoy: 'heute um ', dia: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], closed: 'Geschlossen' }
  };
  var ES = { abierto: 'Abierto ahora · hasta las ', cerrado: 'Cerrado ahora', abre: 'Abre ', hoy: 'hoy a las ', dia: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], closed: 'Cerrado' };
  var EV = {
    es: { t: 'Fin de año en In Da Club', f: 'Viernes 1 de enero · de 01:00 a 06:00', d: 'DJ set de Airam Tejera y Fran Valentín. Entrada 20 € con dos copas incluidas. Solo mayores de 18 años.' },
    en: { t: 'New Year’s Eve at In Da Club', f: 'Friday 1 January · 01:00 to 06:00', d: 'DJ set by Airam Tejera and Fran Valentín. Entry €20 with two drinks included. Over-18s only.' },
    fr: { t: 'Nouvel An à In Da Club', f: 'Vendredi 1er janvier · de 01:00 à 06:00', d: 'DJ set d’Airam Tejera et Fran Valentín. Entrée 20 € avec deux verres. Réservé aux plus de 18 ans.' },
    de: { t: 'Silvester im In Da Club', f: 'Freitag, 1. Januar · 01:00 bis 06:00', d: 'DJ-Set von Airam Tejera und Fran Valentín. Eintritt 20 € inkl. zwei Drinks. Nur ab 18.' }
  };
  var LANGS = ['es', 'en', 'fr', 'de'];

  var $ = function (s) { return document.querySelector(s); };
  var L = '';
  try { L = localStorage.getItem('idc-lang') || ''; } catch (e) { L = ''; }
  if (LANGS.indexOf(L) < 0) { var nl = (navigator.language || 'es').slice(0, 2); L = LANGS.indexOf(nl) >= 0 ? nl : 'es'; }
  var li = function () { return LANGS.indexOf(L); };
  var tx = function (k) { return (T[L] && T[L][k] !== undefined) ? T[L][k] : ES[k]; };
  var eur = function (n) { var s = Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', L === 'en' ? '.' : ','); return L === 'en' ? '€' + s : s + ' €'; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var ORIG = {};
  document.querySelectorAll('[data-i]').forEach(function (el) { ORIG[el.dataset.i] = el.textContent; });

  function textos() {
    document.documentElement.lang = L;
    document.querySelectorAll('[data-i]').forEach(function (el) {
      var k = el.dataset.i; el.textContent = (L !== 'es' && T[L][k]) ? T[L][k] : ORIG[k];
    });
    document.querySelectorAll('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === L)); });
  }

  function precio(c, x) {
    if (x.p === undefined) return '';
    if (Array.isArray(x.p)) {
      var t = c.t[li()];
      return '<span class="pr dos">' + x.p.map(function (v, k) { return '<span>' + eur(v) + '<small>' + esc(t[k]) + '</small></span>'; }).join('') + '</span>';
    }
    return '<span class="pr">' + eur(x.p) + '</span>';
  }

  function carta() {
    $('#tabs').innerHTML = CARTA.map(function (c, i) { return '<button data-c="' + c.id + '" aria-pressed="' + (i === 0) + '">' + esc(c.n[li()]) + '</button>'; }).join('');
    $('#menu').innerHTML = CARTA.map(function (c) {
      return '<div class="grp" id="c-' + c.id + '"><h3>' + esc(c.n[li()]) + '</h3>' + (c.s ? '<p class="sub">' + esc(c.s[li()]) + '</p>' : '') + '<div class="items">' +
        c.it.map(function (x) {
          var d = x.d && x.d[li()];
          return '<div class="it"><div><b>' + esc(x.n) + '</b>' + (d ? '<p>' + esc(d) + '</p>' : '') + '</div>' + precio(c, x) + '</div>';
        }).join('') + '</div></div>';
    }).join('');
  }

  function evento() {
    var box = $('#evento'); if (!box) return;
    if (!EVENTO.url || new Date() > new Date(EVENTO.hasta)) { box.hidden = true; return; }
    var e = EV[L]; box.hidden = false;
    box.querySelector('.ev-t').textContent = e.t; box.querySelector('.ev-f').textContent = e.f; box.querySelector('.ev-d').textContent = e.d;
  }

  var mins = function (s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; };
  function horario() {
    var now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes(), orden = [1, 2, 3, 4, 5, 6, 0];
    $('#hor').innerHTML = orden.map(function (k) {
      var h = HORARIO[k];
      return '<tr' + (k === d ? ' class="hoy"' : '') + '><td>' + tx('dia')[k] + '</td><td>' + (h ? h[0] + ' – ' + h[1] : tx('closed')) + '</td></tr>';
    }).join('');
    var est = $('#estado'), msg, hoy = HORARIO[d], ayer = HORARIO[(d + 6) % 7], abierto = false, hasta = '';
    if (ayer && mins(ayer[1]) < mins(ayer[0]) && m < mins(ayer[1])) { abierto = true; hasta = ayer[1]; }
    if (hoy && m >= mins(hoy[0]) && (mins(hoy[1]) < mins(hoy[0]) || m < mins(hoy[1]))) { abierto = true; hasta = hoy[1]; }
    if (abierto) { est.classList.add('abierto'); msg = tx('abierto') + hasta; }
    else {
      est.classList.remove('abierto'); msg = tx('cerrado');
      if (hoy && m < mins(hoy[0])) msg += ' · ' + tx('abre') + tx('hoy') + hoy[0];
      else for (var i = 1; i <= 7; i++) { var k = (d + i) % 7; if (HORARIO[k]) { msg += ' · ' + tx('abre') + tx('dia')[k].toLowerCase() + ' ' + HORARIO[k][0]; break; } }
    }
    est.querySelector('span').textContent = msg;
  }

  function telefono() {
    if (!TEL) return;
    var bonito = TEL.replace(/^\+34/, '').replace(/(\d{3})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4');
    document.querySelectorAll('a.tel').forEach(function (a) { a.href = 'tel:' + TEL; a.hidden = false; var n = a.querySelector('.num'); if (n) n.textContent = bonito; });
    var l = $('.tel-l'); if (l) { l.hidden = false; var n2 = l.querySelector('.tel-n'); n2.href = 'tel:' + TEL; n2.textContent = bonito; }
  }

  function todo() { textos(); carta(); evento(); horario(); }
  todo(); telefono();
  setInterval(horario, 60000);

  document.querySelector('.langs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    L = b.dataset.l; try { localStorage.setItem('idc-lang', L); } catch (er) { }
    todo();
  });

  $('#tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var el = document.getElementById('c-' + b.dataset.c);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 128, behavior: 'smooth' });
  });
  window.addEventListener('scroll', function () {
    var act = CARTA[0].id;
    CARTA.forEach(function (c) { var el = document.getElementById('c-' + c.id); if (el && el.getBoundingClientRect().top < 170) act = c.id; });
    $('#tabs').querySelectorAll('button').forEach(function (b) {
      var on = b.dataset.c === act;
      if (on && b.getAttribute('aria-pressed') !== 'true') { var tb = $('#tabs'); tb.scrollTo({ left: b.offsetLeft - tb.clientWidth / 2 + b.clientWidth / 2, behavior: 'smooth' }); }
      b.setAttribute('aria-pressed', String(on));
    });
  }, { passive: true });

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); } });
  }, { threshold: .12 }) : null;
  document.querySelectorAll('.rv').forEach(function (el) { io ? io.observe(el) : el.classList.add('on'); });

  $('#y').textContent = new Date().getFullYear();
})();
