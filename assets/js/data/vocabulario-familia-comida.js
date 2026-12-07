/* ============================================================
   data/vocabulario-familia-comida.js — Ampliación: familia y comida
   ------------------------------------------------------------
   Palabras que faltaban según la auditoría del vocabulario.
   [EXTRA] salvo las que aparecen en las páginas del libro
   (8a, 8b, 7d: Großeltern, Opa, Kinder, Geschwister, Baby…).
   fon = pronunciación del curso · fonFacil = por sílabas.
   ============================================================ */

(function () {
  'use strict';

  function W(de, es, gen, fon, ff, ej, nota, plural, solo) {
    var p = { de: de, es: es, fon: fon, fonFacil: ff };
    if (gen) p.gen = gen; else p.tipo = 'palabra';
    if (solo) p.soloPlural = true;
    if (plural) p.plural = plural;
    if (nota) p.nota = nota;
    if (ej) p.ejemplo = { de: ej[0], es: ej[1] };
    return p;
  }

  DE.registrarLeccion({
    id: 'vocab-familia-comida',
    titulo: 'Ampliación · Familia y comida',
    icono: 'libros',
    grupo: 'Vocabulario y uso',
    color: 'rosa',
    resumen: 'Unas 85 palabras nuevas: parientes, estado civil, mascotas, más comida, mesa, sabores y restaurante.',
    vista: 'vocabulario-pron',

    datos: {
      intro: '[EXTRA] Ampliación de familia y comida (incluye 8a y 8b de la p. 58). Pronunciación del curso: vocal larga = letra doble, sílaba tónica en MAYÚSCULAS.',
      leyenda: [
        { titulo: 'Pronunciación', texto: 'La del curso: vocal larga = letra doble, tónica en MAYÚSCULAS, ü = "iu", ei = "ai", z = "ts".' },
        { titulo: 'Pronunciación fácil', texto: 'Sílabas con guiones y notas entre paréntesis para los sonidos difíciles.' }
      ],
      categorias: [
        {
          id: 'fam-parientes', titulo: 'Die Verwandten (parientes)', icono: 'personas', color: 'rosa',
          descripcion: '[LIBRO] 8a y 8b + [EXTRA] el resto de la familia.',
          palabras: [
            W('die Verwandten', 'los parientes', 'die', 'fea-VANT-ten', 'fer-VAN-ten (v = "f"; w = "v"; -er- = "e")', ['Das sind meine Verwandten.', 'Estos son mis parientes.'], 'Plural. Una pariente: die Verwandte.', null, true),
            W('die Großeltern', 'los abuelos', 'die', 'GROOS-el-tean', 'GROS-el-tern (ß = "s"; -ern final = "ean")', ['Meine Großeltern wohnen in Köln.', 'Mis abuelos viven en Colonia.'], 'Solo plural. der Großvater + die Großmutter.', null, true),
            W('der Opa', 'el abuelo (coloquial)', 'der', 'OO-pa', 'O-pa (o larga)', ['Mein Opa ist 80.', 'Mi abuelo tiene 80.'], 'Forma oficial: der Großvater.', 'die Opas'),
            W('die Oma', 'la abuela (coloquial)', 'die', 'OO-ma', 'O-ma (o larga)', ['Ich besuche meine Oma.', 'Visito a mi abuela.'], 'Forma oficial: die Großmutter.', 'die Omas'),
            W('die Kinder', 'los hijos / los niños', 'die', 'KIN-dea', 'KIN-der (-er final = "a")', ['Wir haben zwei Kinder.', 'Tenemos dos hijos.'], 'Plural de das Kind.', null, true),
            W('die Geschwister', 'los hermanos (hermanos y hermanas)', 'die', 'ge-SHVIS-tea', 'ge-SHVIS-ter (sch = "sh"; w = "v")', ['Ich habe drei Geschwister.', 'Tengo tres hermanos.'], 'Solo plural. No distingue género.', null, true),
            W('das Baby', 'el bebé', 'das', 'BEE-bi', 'BE-bi (e larga, como "bebé")', ['Das Baby schläft.', 'El bebé duerme.'], 'Es neutro.', 'die Babys'),
            W('der Onkel', 'el tío', 'der', 'ON-kel', 'ON-kel', ['Mein Onkel wohnt in Berlin.', 'Mi tío vive en Berlín.'], null, 'die Onkel'),
            W('die Tante', 'la tía', 'die', 'TAN-te', 'TAN-te', ['Meine Tante kocht gut.', 'Mi tía cocina bien.'], null, 'die Tanten'),
            W('der Cousin', 'el primo', 'der', 'ku-ZEN', 'ku-SEN (c = "k"; -in nasal)', ['Mein Cousin ist 20.', 'Mi primo tiene 20.'], 'Se pronuncia a la francesa.', 'die Cousins'),
            W('die Cousine', 'la prima', 'die', 'ku-ZII-ne', 'ku-SI-ne (c = "k"; i larga)', ['Meine Cousine heißt Mia.', 'Mi prima se llama Mia.'], null, 'die Cousinen'),
            W('der Enkel', 'el nieto', 'der', 'EN-kel', 'EN-kel', ['Mein Enkel ist fünf.', 'Mi nieto tiene cinco.'], null, 'die Enkel'),
            W('die Enkelin', 'la nieta', 'die', 'EN-ke-lin', 'EN-ke-lin', ['Meine Enkelin spielt Klavier.', 'Mi nieta toca piano.'], null, 'die Enkelinnen'),
            W('der Neffe', 'el sobrino', 'der', 'NE-fe', 'NE-fe (e corta)', ['Mein Neffe ist ein Jahr alt.', 'Mi sobrino tiene un año.'], 'Masculino débil.', 'die Neffen'),
            W('die Nichte', 'la sobrina', 'die', 'NIJ-te', 'NICH-te (ich suave)', ['Meine Nichte ist neun.', 'Mi sobrina tiene nueve.'], null, 'die Nichten'),
            W('der Ehemann', 'el marido', 'der', 'EE-e-man', 'E-e-man (e larga, a corta)', ['Mein Ehemann arbeitet viel.', 'Mi marido trabaja mucho.'], 'Coloquial: der Mann.', 'die Ehemänner'),
            W('die Ehefrau', 'la esposa', 'die', 'EE-e-frau', 'E-e-frau (au = "au")', ['Meine Ehefrau ist Lehrerin.', 'Mi esposa es maestra.'], 'Coloquial: die Frau.', 'die Ehefrauen'),
            W('der Partner', 'la pareja (él)', 'der', 'PART-nea', 'PART-ner (-er final = "a")', ['Mein Partner kommt aus Spanien.', 'Mi pareja es de España.'], 'Neutral: no dice si hay boda.', 'die Partner'),
            W('die Partnerin', 'la pareja (ella)', 'die', 'PART-ne-rin', 'PART-ne-rin', ['Seine Partnerin heißt Ana.', 'Su pareja se llama Ana.'], null, 'die Partnerinnen'),
            W('die Schwiegermutter', 'la suegra', 'die', 'SHVII-ga-mu-tea', 'SHVI-ger-mu-ter', ['Meine Schwiegermutter ist nett.', 'Mi suegra es amable.'], 'Der Schwiegervater = el suegro.', 'die Schwiegermütter'),
            W('der Stiefvater', 'el padrastro', 'der', 'SHTIIF-fa-tea', 'SHTIF-fa-ter (st = "sht")', ['Mein Stiefvater ist Koch.', 'Mi padrastro es cocinero.'], null, 'die Stiefväter'),
            W('der Zwilling', 'el gemelo', 'der', 'TSVI-ling', 'TSVI-ling (z = "ts"; w = "v")', ['Wir sind Zwillinge.', 'Somos gemelos.'], null, 'die Zwillinge'),
            W('das Familienmitglied', 'el miembro de la familia', 'das', 'fa-MII-lien-mit-gliit', 'fa-MI-li-en-mit-glit (v = "f"; i larga en MI)', ['Jedes Familienmitglied hilft.', 'Cada miembro de la familia ayuda.'], null, 'die Familienmitglieder'),
            W('die Erwachsenen', 'los adultos', 'die', 'ea-VAK-se-nen', 'er-VAK-se-nen (w = "v"; chs = "ks")', ['Die Erwachsenen trinken Kaffee.', 'Los adultos beben café.'], 'Plural.', null, true),
            W('die Jugendlichen', 'los jóvenes', 'die', 'YUU-gent-li-jen', 'YU-gent-li-chen (j = "y"; ch suave)', ['Die Jugendlichen spielen Fußball.', 'Los jóvenes juegan fútbol.'], 'Plural.', null, true)
          ]
        },
        {
          id: 'fam-estado', titulo: 'Estado civil y vida en familia', icono: 'corazon', color: 'naranja',
          descripcion: '[EXTRA] Para presentarte y hablar de tu familia.',
          palabras: [
            W('der Familienstand', 'el estado civil', 'der', 'fa-MII-lien-shtant', 'fa-MI-li-en-shtant (st = "sht")', ['Familienstand: ledig.', 'Estado civil: soltero.'], 'Aparece en formularios.'),
            W('verheiratet', 'casado/a', null, 'fea-HAI-ra-tet', 'fer-JAI-ra-tet (h suave; ei = "ai")', ['Ich bin verheiratet.', 'Estoy casado/a.']),
            W('ledig', 'soltero/a', null, 'LEE-dij', 'LE-dich (ich suave)', ['Er ist ledig.', 'Él está soltero.']),
            W('geschieden', 'divorciado/a', null, 'ge-SHII-den', 'ge-SHI-den (sch = "sh")', ['Sie ist geschieden.', 'Ella está divorciada.']),
            W('Single', 'soltero/a (sin pareja)', null, 'SIN-gel', 'SIN-gel (a la inglesa)', ['Ich bin Single.', 'No tengo pareja.']),
            W('heiraten', 'casarse', null, 'HAI-ra-ten', 'JAI-ra-ten (h = "j"; ei = "ai")', ['Wir heiraten im Mai.', 'Nos casamos en mayo.'], 'Regular. Sin preposición: "Sie heiratet ihn".'),
            W('die Hochzeit', 'la boda', 'die', 'JOJ-tsait', 'JOCH-tsait (ch áspera; z = "ts")', ['Die Hochzeit ist am Samstag.', 'La boda es el sábado.'], null, 'die Hochzeiten'),
            W('der Geburtstag', 'el cumpleaños', 'der', 'ge-BUURTS-taak', 'ge-BURTS-tak (u-r corta; g final = "k")', ['Am Freitag ist mein Geburtstag.', 'El viernes es mi cumpleaños.'], 'Preposición: am Geburtstag.', 'die Geburtstage'),
            W('das Geburtstagsfest', 'la fiesta de cumpleaños', 'das', 'ge-BUURTS-taaks-fest', 'ge-BURTS-tags-fest', ['Lena geht zu Saras Geburtstagsfest.', 'Lena va a la fiesta de cumpleaños de Sara.'], 'Aparece en 7b.', 'die Geburtstagsfeste'),
            W('die Familienfeier', 'la fiesta familiar', 'die', 'fa-MII-lien-fai-a', 'fa-MI-li-en-fai-er (-er = "a")', ['Die Familienfeier ist am Samstag.', 'La fiesta familiar es el sábado.'], 'Aparece en 7c.', 'die Familienfeiern'),
            W('das Familienfoto', 'la foto familiar', 'das', 'fa-MII-lien-foo-to', 'fa-MI-li-en-fo-to', ['Das ist unser Familienfoto.', 'Esta es nuestra foto familiar.'], null, 'die Familienfotos'),
            W('der Nachbar', 'el vecino', 'der', 'NAAJ-baa', 'NACH-bar (ach áspera; -ar final)', ['Mein Nachbar ist nett.', 'Mi vecino es amable.'], null, 'die Nachbarn'),
            W('die Nachbarin', 'la vecina', 'die', 'NAAJ-ba-rin', 'NACH-ba-rin', ['Die Nachbarin hat einen Hund.', 'La vecina tiene un perro.'], null, 'die Nachbarinnen'),
            W('das Haustier', 'la mascota', 'das', 'JAUS-tiia', 'JAUS-tier (au = "au"; ie larga)', ['Wir haben kein Haustier.', 'No tenemos mascota.'], null, 'die Haustiere'),
            W('der Hund', 'el perro', 'der', 'JUNT', 'JUNT (d final = "t")', ['Mein Hund heißt Max.', 'Mi perro se llama Max.'], null, 'die Hunde'),
            W('die Katze', 'el gato / la gata', 'die', 'KAT-se', 'KAT-se (z = "ts" → tz)', ['Meine Katze schläft viel.', 'Mi gato duerme mucho.'], 'Siempre die, también si es macho.', 'die Katzen'),
            W('alt', 'viejo / de edad', null, 'ALT', 'ALT', ['Wie alt bist du?', '¿Cuántos años tienes?'], 'Wie alt? = ¿cuántos años?'),
            W('jung', 'joven', null, 'YUNG', 'YUNG (j = "y")', ['Meine Schwester ist jung.', 'Mi hermana es joven.']),
            W('zusammen', 'juntos', null, 'tsu-ZA-men', 'tsu-ZA-men (z inicial = "ts")', ['Wir wohnen zusammen.', 'Vivimos juntos.'])
          ]
        },
        {
          id: 'comida-mas', titulo: 'Más comida y bebida', icono: 'cafe', color: 'verde',
          descripcion: '[EXTRA] Lo que faltaba para pedir y hablar de comida.',
          palabras: [
            W('das Hähnchen', 'el pollo', 'das', 'JEEN-jen', 'JEN-chen (ä = "e" larga; chen = "jen" suave)', ['Ich esse Hähnchen mit Reis.', 'Como pollo con arroz.'], 'Diminutivo -chen → neutro.', 'die Hähnchen'),
            W('der Saft', 'el jugo', 'der', 'ZAFT', 'SAFT (s = "z")', ['Ein Glas Orangensaft, bitte.', 'Un vaso de jugo de naranja, por favor.'], null, 'die Säfte'),
            W('das Getränk', 'la bebida', 'das', 'ge-TRENK', 'ge-TRENK', ['Welches Getränk möchten Sie?', '¿Qué bebida desea?'], null, 'die Getränke'),
            W('die Karotte', 'la zanahoria', 'die', 'ka-RO-te', 'ka-RO-te', ['Die Karotten sind frisch.', 'Las zanahorias están frescas.'], null, 'die Karotten'),
            W('die Paprika', 'el pimiento', 'die', 'PAP-ri-ka', 'PAP-ri-ka', ['Ich kaufe eine Paprika.', 'Compro un pimiento.'], null, 'die Paprikas'),
            W('die Erdbeere', 'la fresa', 'die', 'EAT-bee-re', 'ERD-be-re (er = "e"; d = "t")', ['Ich mag Erdbeeren.', 'Me gustan las fresas.'], null, 'die Erdbeeren'),
            W('die Traube', 'la uva', 'die', 'TRAU-be', 'TRAU-be (au = "au")', ['Die Trauben sind süß.', 'Las uvas son dulces.'], null, 'die Trauben'),
            W('die Zitrone', 'el limón', 'die', 'tsi-TROO-ne', 'tsi-TRO-ne (z = "ts")', ['Wasser mit Zitrone, bitte.', 'Agua con limón, por favor.'], null, 'die Zitronen'),
            W('die Pizza', 'la pizza', 'die', 'PIT-sa', 'PIT-sa (zz = "ts")', ['Wir bestellen eine Pizza.', 'Pedimos una pizza.'], null, 'die Pizzen'),
            W('die Pommes', 'las papas fritas', 'die', 'POM-fri-tes', 'POM-frit(s) (a menudo "Pommes frites")', ['Ich nehme Pommes.', 'Pido papas fritas.'], 'Casi siempre plural.', null, true),
            W('der Hamburger', 'la hamburguesa', 'der', 'JAM-bur-gea', 'JAM-bur-ger (h = "j")', ['Ein Hamburger, bitte.', 'Una hamburguesa, por favor.'], null, 'die Hamburger'),
            W('der Honig', 'la miel', 'der', 'JOO-nij', 'JO-nich (ich suave)', ['Brot mit Honig ist lecker.', 'Pan con miel es rico.']),
            W('der Senf', 'la mostaza', 'der', 'ZENF', 'SENF (s = "z")', ['Wurst mit Senf.', 'Salchicha con mostaza.']),
            W('das Eis', 'el helado / el hielo', 'das', 'AIS', 'AIS (ei = "ai")', ['Ich esse gern Eis.', 'Me gusta comer helado.']),
            W('der Braten', 'el asado', 'der', 'BRAA-ten', 'BRA-ten (a larga)', ['Sonntags gibt es Braten.', 'Los domingos hay asado.']),
            W('das Lebensmittel', 'el alimento', 'das', 'LEE-bens-mi-tel', 'LE-bens-mi-tel', ['Lebensmittel sind teuer.', 'Los alimentos son caros.'], 'Casi siempre en plural: die Lebensmittel.', 'die Lebensmittel'),
            W('der Kiosk', 'el quiosco', 'der', 'KI-osk', 'KI-osk', ['Der Kiosk ist neben dem Bahnhof.', 'El quiosco está junto a la estación.'], null, 'die Kioske'),
            W('der Kühlschrank', 'el refrigerador', 'der', 'KIUUL-shrank', 'KIUL-shrank (ü larga = "iu"; sch = "sh")', ['Das Wasser ist im Kühlschrank.', 'El agua está en el refrigerador.'], null, 'die Kühlschränke'),
            W('probieren', 'probar', null, 'pro-BII-ren', 'pro-BI-ren (i larga)', ['Möchten Sie probieren?', '¿Quiere probar?'], 'Regular.')
          ]
        },
        {
          id: 'comida-mesa', titulo: 'Mesa y restaurante', icono: 'bolsa', color: 'azul',
          descripcion: '[EXTRA] Cubiertos, comidas y cómo pedir.',
          palabras: [
            W('der Teller', 'el plato', 'der', 'TE-lea', 'TE-ler (-er final = "a")', ['Der Teller ist leer.', 'El plato está vacío.'], null, 'die Teller'),
            W('die Tasse', 'la taza', 'die', 'TA-se', 'TA-se', ['Eine Tasse Tee, bitte.', 'Una taza de té, por favor.'], null, 'die Tassen'),
            W('die Gabel', 'el tenedor', 'die', 'GAA-bel', 'GA-bel (a larga)', ['Ich brauche eine Gabel.', 'Necesito un tenedor.'], null, 'die Gabeln'),
            W('das Messer', 'el cuchillo', 'das', 'ME-sa', 'ME-ser (-er = "a")', ['Das Messer ist scharf.', 'El cuchillo está afilado.'], null, 'die Messer'),
            W('der Löffel', 'la cuchara', 'der', 'LÖ-fel', 'LÖ-fel (ö ≈ "e" con labios de "o")', ['Ich esse mit dem Löffel.', 'Como con la cuchara.'], null, 'die Löffel'),
            W('die Packung', 'el paquete', 'die', 'PA-kung', 'PA-kung', ['Eine Packung Nudeln, bitte.', 'Un paquete de pasta, por favor.'], null, 'die Packungen'),
            W('das Kilo', 'el kilo', 'das', 'KII-lo', 'KI-lo (i larga)', ['Ein Kilo Äpfel, bitte.', 'Un kilo de manzanas, por favor.'], null, 'die Kilos'),
            W('der Liter', 'el litro', 'der', 'LII-tea', 'LI-ter (-er = "a")', ['Ein Liter Milch, bitte.', 'Un litro de leche, por favor.'], null, 'die Liter'),
            W('die Speisekarte', 'el menú (carta)', 'die', 'SHPAI-ze-kar-te', 'SHPAI-ze-kar-te (sp = "shp"; s = "z")', ['Die Speisekarte, bitte.', 'La carta, por favor.'], null, 'die Speisekarten'),
            W('das Gericht', 'el plato (comida)', 'das', 'ge-RIJT', 'ge-RICHT (ich suave)', ['Das Gericht ist lecker.', 'El plato está rico.'], null, 'die Gerichte'),
            W('das Hauptgericht', 'el plato principal', 'das', 'JAUPT-ge-rijt', 'JAUPT-ge-richt (au = "au")', ['Als Hauptgericht nehme ich Fisch.', 'De plato principal pido pescado.'], null, 'die Hauptgerichte'),
            W('die Vorspeise', 'la entrada', 'die', 'FOOR-shpai-ze', 'FOR-shpai-ze (v = "f")', ['Als Vorspeise gibt es Suppe.', 'De entrada hay sopa.'], null, 'die Vorspeisen'),
            W('der Nachtisch', 'el postre', 'der', 'NAAJ-tish', 'NACH-tish (ach áspera)', ['Zum Nachtisch gibt es Eis.', 'De postre hay helado.'], 'Sinónimo: das Dessert.', 'die Nachtische'),
            W('die Mahlzeit', 'la comida (momento)', 'die', 'MAAL-tsait', 'MAL-tsait (a larga; z = "ts")', ['Frühstück ist die erste Mahlzeit.', 'El desayuno es la primera comida.'], 'También se dice "Mahlzeit!" como "buen provecho" entre compañeros al mediodía.', 'die Mahlzeiten'),
            W('der Preis', 'el precio', 'der', 'PRAIS', 'PRAIS (ei = "ai")', ['Was ist der Preis?', '¿Cuál es el precio?'], null, 'die Preise'),
            W('Guten Appetit!', '¡Buen provecho!', null, 'GUU-ten a-pe-TIIT', 'GU-ten a-pe-TIT', ['Guten Appetit! – Danke, gleichfalls!', '¡Buen provecho! – ¡Gracias, igualmente!'], 'Se dice antes de empezar a comer.'),
            W('der Hunger', 'el hambre', 'der', 'JUN-gea', 'JUN-ger (-er final = "a")', ['Ich habe Hunger.', 'Tengo hambre.'], 'Se dice "Hunger haben", no "sein".'),
            W('der Durst', 'la sed', 'der', 'DURST', 'DURST', ['Ich habe Durst.', 'Tengo sed.'], 'Igual: Durst haben.')
          ]
        },
        {
          id: 'comida-sabor', titulo: 'Sabores', icono: 'estrella', color: 'morado',
          descripcion: '[EXTRA] Para decir cómo está la comida.',
          palabras: [
            W('süß', 'dulce', null, 'SIUS', 'SIUS (ü = "iu"; ß = "s")', ['Der Kuchen ist süß.', 'El pastel es dulce.']),
            W('sauer', 'ácido', null, 'ZAU-a', 'SAU-er (s = "z"; -er = "a")', ['Die Zitrone ist sauer.', 'El limón es ácido.']),
            W('salzig', 'salado', null, 'ZAL-tsij', 'SAL-tsich (z = "ts"; ich suave)', ['Die Suppe ist salzig.', 'La sopa está salada.']),
            W('scharf', 'picante', null, 'SHARF', 'SHARF (sch = "sh")', ['Das Essen ist scharf.', 'La comida es picante.'], 'También "afilado" (Messer).'),
            W('frisch', 'fresco', null, 'FRISH', 'FRISH (sch = "sh")', ['Das Brot ist frisch.', 'El pan está fresco.'])
          ]
        }
      ]
    }
  });
})();
