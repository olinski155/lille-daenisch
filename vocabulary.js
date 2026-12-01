// Kuratierter Dänisch-Deutsch-Themenwortschatz. Nomen enthalten en/et,
// Verben stehen im Infinitiv mit at. Wiederholungen zwischen Themen sind erlaubt.
const themes = {
  'Grundwortschatz': [
    'jeg|ich','du|du','han|er','hun|sie','vi|wir','I|ihr','de|sie','det|es','den|sie, der','mig|mich','dig|dich','os|uns',
    'ikke|nicht','og|und','men|aber','eller|oder','med|mit','uden|ohne','for|für','på|auf, an','i|in','til|zu','fra|von',
    'hvor|wo','hvad|was','hvem|wer','hvordan|wie','hvorfor|warum','hvornår|wann','her|hier','der|dort','ja|ja','nej|nein',
    'tak|danke','hej|hallo','god|gut','meget|sehr, viel','lidt|ein wenig','nu|jetzt','altid|immer'
  ],
  'Einkaufen': [
    'at købe|kaufen','at betale|bezahlen','en butik|ein Geschäft','en kunde|ein Kunde, eine Kundin','en pris|ein Preis',
    'billig|günstig','dyr|teuer','en vare|eine Ware','en størrelse|eine Größe','en farve|eine Farbe',
    'en kasse|eine Kasse','en kurv|ein Korb','en pose|eine Tüte','en kvittering|ein Kassenbon','et tilbud|ein Angebot',
    'en rabat|ein Rabatt','en mønt|eine Münze','kontanter|Bargeld','at vælge|auswählen','at prøve|anprobieren'
  ],
  'Essen und Trinken': [
    'mad|Essen, Nahrung','en morgenmad|ein Frühstück','en frokost|ein Mittagessen','en aftensmad|ein Abendessen','et brød|ein Brot',
    'smør|Butter','ost|Käse','mælk|Milch','vand|Wasser','kaffe|Kaffee','te|Tee','juice|Saft','frugt|Obst',
    'et æble|ein Apfel','en grøntsag|ein Gemüse','en kartoffel|eine Kartoffel','kød|Fleisch','fisk|Fisch',
    'en kylling|ein Hähnchen','at spise|essen','at drikke|trinken','sulten|hungrig','tørstig|durstig','lækker|lecker',
    'en menu|eine Speisekarte','en regning|eine Rechnung','en restaurant|ein Restaurant'
  ],
  'Freizeit und Spielen': [
    'at spille|spielen (ein Spiel oder Instrument)','at lege|spielen (frei spielen)','et spil|ein Spiel','en bold|ein Ball',
    'en dukke|eine Puppe','et legetøj|ein Spielzeug','en cykel|ein Fahrrad','at danse|tanzen','at synge|singen','musik|Musik',
    'en sang|ein Lied','en film|ein Film','en biograf|ein Kino','at se|sehen','en bog|ein Buch','at svømme|schwimmen',
    'en sport|Sport','et hold|ein Team','at vinde|gewinnen','at tabe|verlieren','en ferie|ein Urlaub','sjov|lustig, Spaß',
    'en tegning|eine Zeichnung','at tegne|zeichnen'
  ],
  'Familie und Freunde': [
    'en familie|eine Familie','en mor|eine Mutter','en far|ein Vater','en forælder|ein Elternteil','en søster|eine Schwester',
    'en bror|ein Bruder','en datter|eine Tochter','en søn|ein Sohn','et barn|ein Kind','en bedstemor|eine Großmutter',
    'en bedstefar|ein Großvater','en tante|eine Tante','en onkel|ein Onkel','en kusine|eine Cousine','en fætter|ein Cousin',
    'en ven|ein Freund','en veninde|eine Freundin','en nabo|ein Nachbar','en gæst|ein Gast','at besøge|besuchen',
    'at møde|treffen','at hjælpe|helfen','sammen|zusammen','alene|allein'
  ],
  'Schule und Lernen': [
    'en skole|eine Schule','en klasse|eine Klasse','en lærer|ein Lehrer, eine Lehrerin','en elev|ein Schüler, eine Schülerin',
    'en lektion|eine Unterrichtsstunde','en bog|ein Buch','en blyant|ein Bleistift','en pen|ein Kugelschreiber','papir|Papier',
    'en tavle|eine Tafel','en opgave|eine Aufgabe','et spørgsmål|eine Frage','et svar|eine Antwort','en prøve|ein Test',
    'en pause|eine Pause','at lære|lernen','at læse|lesen','at skrive|schreiben','at forstå|verstehen','at øve|üben',
    'rigtig|richtig','forkert|falsch','svær|schwierig','let|leicht','færdig|fertig'
  ],
  'Reisen und Verkehr': [
    'en rejse|eine Reise','en ferie|ein Urlaub','en billet|eine Fahrkarte','et tog|ein Zug','en bus|ein Bus',
    'en station|ein Bahnhof, eine Station','en lufthavn|ein Flughafen','et fly|ein Flugzeug','en bil|ein Auto',
    'en taxa|ein Taxi','en cykel|ein Fahrrad','en vej|ein Weg, eine Straße','et kort|eine Karte','en kuffert|ein Koffer',
    'en taske|eine Tasche','et hotel|ein Hotel','et værelse|ein Zimmer','at rejse|reisen','at køre|fahren','at gå|gehen',
    'at ankomme|ankommen','at vente|warten','forsinket|verspätet','ledig|frei, verfügbar','hvor|wo, wohin'
  ],
  'Zuhause': [
    'et hjem|ein Zuhause','en bolig|eine Wohnung','et hus|ein Haus','en lejlighed|eine Wohnung','et værelse|ein Zimmer',
    'en stue|ein Wohnzimmer','et køkken|eine Küche','et badeværelse|ein Badezimmer','et soveværelse|ein Schlafzimmer',
    'en dør|eine Tür','et vindue|ein Fenster','et bord|ein Tisch','en stol|ein Stuhl','en seng|ein Bett','en sofa|ein Sofa',
    'en lampe|eine Lampe','en nøgle|ein Schlüssel','en væg|eine Wand','et gulv|ein Fußboden','at bo|wohnen',
    'at sove|schlafen','at vaske|waschen','ren|sauber','beskidt|schmutzig'
  ],
  'Körper und Gesundheit': [
    'en krop|ein Körper','et hoved|ein Kopf','et ansigt|ein Gesicht','et øje|ein Auge','et øre|ein Ohr','en næse|eine Nase',
    'en mund|ein Mund','en tand|ein Zahn','en hånd|eine Hand','en arm|ein Arm','et ben|ein Bein','en fod|ein Fuß',
    'et hjerte|ein Herz','en mave|ein Bauch','en læge|ein Arzt, eine Ärztin','en sygeplejerske|eine Pflegekraft',
    'medicin|Medizin','sund|gesund','syg|krank','træt|müde','ondt|schmerzhaft','at have ondt|Schmerzen haben',
    'at hvile|sich ausruhen','at hoste|husten','at nyse|niesen'
  ],
  'Gefühle und Eigenschaften': [
    'glad|glücklich','ked af det|traurig','sur|verärgert','bange|ängstlich','rolig|ruhig','træt|müde','spændt|aufgeregt',
    'stolt|stolz','venlig|freundlich','sød|nett, süß','sjov|lustig','stærk|stark','svag|schwach','hurtig|schnell',
    'langsom|langsam','vigtig|wichtig','nem|einfach','svær|schwierig','modig|mutig','nervøs|nervös','sulten|hungrig',
    'glad for|froh über','at føle|fühlen','at håbe|hoffen'
  ],
  'Zeit und Alltag': [
    'en dag|ein Tag','en uge|eine Woche','en måned|ein Monat','et år|ein Jahr','en morgen|ein Morgen','en aften|ein Abend',
    'en nat|eine Nacht','en time|eine Stunde','et minut|eine Minute','en weekend|ein Wochenende','mandag|Montag',
    'tirsdag|Dienstag','onsdag|Mittwoch','torsdag|Donnerstag','fredag|Freitag','lørdag|Samstag','søndag|Sonntag',
    'i dag|heute','i morgen|morgen','i går|gestern','nu|jetzt','senere|später','tidligt|früh','sent|spät','altid|immer',
    'aldrig|nie'
  ],
  'Natur und Tiere': [
    'natur|Natur','et træ|ein Baum','en blomst|eine Blume','en skov|ein Wald','en sø|ein See','et hav|ein Meer',
    'en strand|ein Strand','et bjerg|ein Berg','en ø|eine Insel','en himmel|ein Himmel','en sol|eine Sonne',
    'en måne|ein Mond','en stjerne|ein Stern','en hund|ein Hund','en kat|eine Katze','en fugl|ein Vogel',
    'en hest|ein Pferd','en ko|eine Kuh','et får|ein Schaf','en fisk|ein Fisch','en mus|eine Maus','et dyr|ein Tier',
    'at vokse|wachsen','at flyve|fliegen','vild|wild'
  ],
  'Arbeit und Berufe': [
    'et arbejde|eine Arbeit','et job|ein Job','en kollega|ein Kollege, eine Kollegin','en chef|ein Chef, eine Chefin',
    'en læge|ein Arzt, eine Ärztin','en lærer|ein Lehrer, eine Lehrerin','en kok|ein Koch, eine Köchin',
    'en sælger|ein Verkäufer, eine Verkäuferin','en chauffør|ein Fahrer, eine Fahrerin',
    'en politibetjent|ein Polizist, eine Polizistin','en brandmand|ein Feuerwehrmann, eine Feuerwehrfrau',
    'et kontor|ein Büro','et møde|ein Treffen, eine Besprechung','en løn|ein Gehalt','en pause|eine Pause',
    'at arbejde|arbeiten','at begynde|beginnen','at slutte|beenden','travl|beschäftigt','ledig|frei',
    'at tjene|verdienen','at søge|suchen, sich bewerben','at planlægge|planen','at ringe|anrufen'
  ],
  'Kommunikation': [
    'et ord|ein Wort','en sætning|ein Satz','en stemme|eine Stimme','en samtale|ein Gespräch','en besked|eine Nachricht',
    'en telefon|ein Telefon','en e-mail|eine E-Mail','en adresse|eine Adresse','et navn|ein Name','et sprog|eine Sprache',
    'at tale|sprechen','at sige|sagen','at spørge|fragen','at svare|antworten','at fortælle|erzählen','at lytte|zuhören',
    'at høre|hören','at ringe|anrufen','at skrive|schreiben','at læse|lesen','at forstå|verstehen','at gentage|wiederholen',
    'højt|laut','stille|leise','måske|vielleicht'
  ],
  'Wetter und Jahreszeiten': [
    'vejr|Wetter','regn|Regen','sne|Schnee','en vind|ein Wind','en sky|eine Wolke','en storm|ein Sturm',
    'en tåge|ein Nebel','varm|warm','kold|kalt','solrig|sonnig','regnfuld|regnerisch','tør|trocken','våd|nass',
    'forår|Frühling','sommer|Sommer','efterår|Herbst','vinter|Winter','at regne|regnen','at sne|schneien',
    'at blæse|wehen','at fryse|frieren','kølig|kühl','overskyet|bewölkt'
  ],
  'Orte in der Stadt': [
    'en by|eine Stadt','en landsby|ein Dorf','en gade|eine Straße','en plads|ein Platz','en butik|ein Geschäft',
    'et supermarked|ein Supermarkt','et apotek|eine Apotheke','et hospital|ein Krankenhaus','et bibliotek|eine Bibliothek',
    'et museum|ein Museum','en park|ein Park','en restaurant|ein Restaurant','en café|ein Café','en bank|eine Bank',
    'et posthus|ein Postamt','en kirke|eine Kirche','en skole|eine Schule','en station|ein Bahnhof','en bro|eine Brücke',
    'et torv|ein Marktplatz','her|hier','der|dort','nær|nah','langt|weit','midt i|mitten in'
  ]
};

window.courseVocab = Object.entries(themes).flatMap(([collection, entries]) =>
  entries.map(line => {
    const [da, de] = line.split('|');
    return { da, de, collection };
  })
);

