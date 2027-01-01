'use strict';
/* Alles, was mensch lesen kann. Für neue Zettel, Szenen und Enden reicht diese Datei, gerechnet wird in regeln.js.

   Sprache: Hier heißt es mensch, jemensch und niemensch. Nur die Behörde und Behrens reden wie früher.
   Die Behörde spricht in der Dienstpost und auf den Zetteln ab der zweiten Wortstufe. Dieter und Kollege K. reden auch nachts so. */

/* ---------- Leute: n Name, k Kürzel in der Akte, s Beschreibung, c Papierfarbe, a Augenhöhe im Bild (für den Balken), ab wann bekannt (sonst ab Tag 1) ----------
   Das Bild heißt wie das Kürzel vorn und liegt in bilder/figuren. */
const LEUTE={
ul:{n:'Ulla',k:'U.',s:'wohnt hier seit 1981',c:'#ffa04d',a:0.37},
th:{n:'Thorsten',k:'T.',s:'hat nur eine kurze Frage',c:'#ffe04a',a:0.24},
jo:{n:'Jonas',k:'J.',s:'liest Deleuze, Seite neun',c:'#8ccdf2',a:0.28},
ma:{n:'Maja',k:'M.',s:'führt die Redeliste',c:'#ff8fb6',a:0.42},
le:{n:'Lea',k:'L.',s:'19, macht die Kacheln',c:'#ffe04a',a:0.32},
wi:{n:'Frau Wischnewski',k:'Frau W.',s:'Nachbarin, 78, erster Stock',c:'#ff8fb6',a:0.37},
hu:{n:'Bakunin',k:'B.',s:'Hund, lehnt Leinen ab',c:'#ffa04d',a:0.24},
ka:{n:'Foucault',k:'F.',s:'Katze, sieht alles',c:'#ffe04a',a:0.35},
mi:{n:'Micha',k:'Kollege M.',s:'das bist du',c:'#b6e35a',a:0.27},
di:{n:'Dieter',k:'D.',s:'führt auch eine Liste',c:'#ffa04d',a:.25,ab:4},
an:{n:'Anna',k:'A.',s:'kann Arthur nicht leiden',c:'#c9b3ff',a:.39,ab:5},
ar:{n:'Arthur',k:'Ar.',s:'kann Anna nicht leiden',c:'#ffe04a',a:.33,ab:5},
us:{n:'Usagi',k:'Us.',s:'fragt vor jedem Refrain',c:'#8ccdf2',a:.41,ab:6},
do:{n:'Dörte',k:'Dö.',s:'findet das bezeichnend',c:'#b6e35a',a:.3,ab:6},
kk:{n:'Kollege K.',k:'Kollege K.',s:'sieht aus wie du, mit Bart',c:'#cfe3da',a:.27,ab:7},
pu:{n:'Der Putzplan',k:'P.',s:'hängt hier seit 1997',c:'#ffffff',a:.5,ab:10}
};

/* ---------- Tage: Titel, wer auf den Zetteln steht, und wer zwischendurch klopft ----------
   stumm:1 heißt: Der Text kommt ohne Klopfgeräusch.
   lesung:1 heißt, es gibt keinen Bericht, sondern die Akte liegt auf dem Küchentisch. letzter:1 ist der letzte Bericht, ein einziger Zettel.
   kicker:1 heißt, vor dem letzten Zettel des Tages liegt der von Noa und Karim, siehe KICKER.
   ausschuss:1 heißt, abends sucht das Plenum den Spitzel. Alles andere, was abends passiert, steht bei den EREIGNISSEN. */
const TAGE=[
  {titel:'Ist besetzt',leute:['ul','th','jo','wi','hu'],klopft:'Es klopft. Thorsten: „Ist besetzt?“ Du sagst ja. Er fragt, ob du das politisch meinst.'},
  {titel:'Toter Briefkasten',leute:['le','th','ul','wi','mi'],klopft:'Es klopft. Jonas: „Brauchst du noch lange?“ Du raschelst mit dem Klopapier. Es klingt nach Arbeit.'},
  {titel:'Wer führt hier?',leute:['jo','ul','hu','th','ma','mi'],klopft:'Es klopft. Maja: „Putzt du da schon wieder? Du bist ein Schatz.“ Du unterstreichst „Gefährder“.'},
  {titel:'Der Abgleich',kicker:1,leute:['di','th','le','hu','wi','mi'],klopft:'Es klopft. Dieter: „Ich wollte nur fragen, ob du da drin auch eine Liste führst.“ Du spülst sehr lange.'},
  {titel:'Feindaufklärung',leute:['an','ar','ma','jo','ul','th'],klopft:'Es klopft. Anna: „Ist Arthur bei dir?“ Kurz darauf klopft Arthur: „Ist Anna bei dir?“'},
  {titel:'Soliparty',leute:['us','do','di','le','wi','mi'],klopft:'Es klopft. Usagi: „Dürfte ich bitte klopfen?“'},
  {titel:'Kollege K.',leute:['kk','th','ul','us','ma','hu'],klopft:'Es klopft. K.: „Ist da besetzt?“ Du: „Ja.“ K.: „Von uns oder von denen?“'},
  {titel:'Der Ausschuss',ausschuss:1,stumm:1,leute:['jo','di','an','wi','do','mi'],klopft:'Es klopft nicht. Draußen stehen sie und horchen. Du hörst sie atmen, Thorsten am lautesten.'},
  {titel:'Auf dem Küchentisch',leute:[],klopft:'',lesung:1},
  {titel:'Das Plenum',leute:['mi'],klopft:'',letzter:1}
];

/* ---------- Dienstgrade: n Name, t kurz für die Startseite, r ausführlich für „So geht das“. Die Zahlen dazu stehen in regeln.js bei STUFEN. ---------- */
const GRADE={
prakt:{n:'Praktikum',t:'Zum Reinkommen. Die Akte hält länger, und eine Rüge tut kaum weh.',r:'Zum Reinkommen. Über Nacht verschwindet weniger aus der Akte, eine Rüge kostet wenig, und das Haus schließt dich schneller ins Herz.'},
plan:{n:'Planstelle',t:'Der normale Wahnsinn, aber mit Pensionsanspruch.',r:'Der Normalfall. Die Behörde vergisst schnell und verlangt viel.'},
sonder:{n:'Sonderlage',t:'Die Behörde vergisst noch schneller, und niemensch sagt dir, wie dick die Akte morgen ist.',r:'Die Akte wird nachts noch dünner, und Rügen sind teuer. Der gestrichelte Umriss fehlt, du musst also selbst schätzen. Thorsten fragt nichts mehr. Das ist das Unheimlichste daran.'},
fest:{n:'Durchschlag',t:'Kein Tipp-Ex. Was einmal amtlich ist, bleibt amtlich.',r:'Du schreibst mit Durchschlag. Ein Wort wird nur noch schlimmer, nie wieder harmlos. Zurücknehmen kannst du erst etwas, wenn alle mitlesen.'}
};

/* ---------- Thorsten erklärt das Spiel, ohne es zu wissen ----------
   Er fragt durch die Klotür. t ist seine Frage, e das, was Micha denkt und nicht sagt (also die Anleitung), a was Micha stattdessen antwortet.
   zeigt hebt etwas in der Kopfleiste hervor: akte oder heim. klebe:1 zeigt den gelben Zettel mit den Vorschriften.
   Wann welche Frage kommt, steht in oberflaeche.js bei frageJetzt. Jede kommt nur einmal. */
const FRAGEN={
wort:{t:'Kurze Frage durch die Tür: Was machst du da drin eigentlich immer so lange?',
  e:'Berichte schreiben. Auf jedem Zettel sind zwei Wörter unterstrichen. Tipp eins an, und es klingt amtlich. Tipp noch mal, und es klingt gefährlich. {zurueck} Ist der Satz fertig, wischst du ihn nach rechts in den Bericht oder nach links ins Katzenklo.',
  zurueck:['Beim dritten Mal steht wieder die Wahrheit da.','Zurück geht es nicht, du schreibst mit Durchschlag.'],a:'„Putzen“'},
akte:{zeigt:'akte',t:'Kurze Frage: Hat da drin gerade jemensch gestempelt?',
  e:'Ja, und davon wird die Akte dicker. Das ist der Balken ganz oben. Ist sie leer, zieht die Behörde dich ab. Ist sie voll, kommt Behrens. Der gestrichelte Umriss zeigt, wo sie nach diesem Bericht steht.',a:'„Das war der Klodeckel“'},
abgeben:{zeigt:'akte',t:'Nur ganz kurz: Dauert es noch, oder soll ich zu Frau Wischnewski hoch?',
  e:'Du liest noch mal drüber. Tipp auf eine Zeile, wenn du sie ändern willst. Und schreib auf Vorrat: Über Nacht wird die Akte ein gutes Stück dünner. Ist morgen früh nichts mehr da, war das dein letzter Tag.',a:'„Geh ruhig hoch“'},
nacht:{zeigt:'heim',t:'Kurze Frage: Darf mensch beim Spülen reden, oder ist das Arbeitszeit?',
  e:'Beides. Wisch den Teller mit dem Finger sauber. Neben dir steht gleich, wer heute am meisten von dir abbekommen hat. Bist du nett, füllt sich oben das kleine Haus: dein Zuhause. Über Leute, die du magst, lügt deine Hand danach schlechter.',a:'„Reden ist erlaubt“'},
vorschrift:{klebe:1,t:'Kurze Frage: Der gelbe Zettel da an der Wand, ist das der neue Putzplan?',
  e:'Das sind deine Vorschriften. Fast jeden Morgen kommt eine dazu, und die alten gelten weiter. Für jeden Verstoß gibt es eine Rüge, und die Akte wird dünner.',a:'„Ja, der Putzplan“'},
besuch:{zeigt:'akte',t:'Bei {n} war heute Besuch vom Amt. Kurze Frage: Woher haben die eigentlich unsere Namen?',
  selbst:'Bei mir war heute Besuch vom Amt. Die wollten alles von mir wissen, das hatte ich noch nie. Kurze Frage: Woher hatten die meinen Namen?',
  e:'Von dir. Ein amtliches Wort zählt einfach, ein gefährliches doppelt. Ab drei gilt eine Person als auffällig, ab sieben als Gefährder. Das geht nicht wieder weg, und es macht etwas mit den Leuten. Tipp oben auf die Akte, da steht, wie weit es mit wem ist.',a:'„Keine Ahnung“'}
};

/* ---------- Zettel ----------
   Name: Kürzel der Person, dann der Tag (1 bis 10), dann b (Akte: auffällig) oder c (Akte: Gefährder).
   Fehlt eine Fassung, gilt die nächstharmlosere.
   t  Satz mit {0} und {1} als Platz für die Wörter
   w  je Platz drei Stufen: wie es war, wie es amtlich klingt, wie die Behörde es gern hätte. Jede Kombination muss ein Satz sein.
   g  Grundgewicht, falls die harmlose Fassung schon schwer wiegt */
const ZETTEL={
/* Tag 1 */
ul1:{t:'Ulla {0} {1}. Das Treppenhaus ist kalt.',w:[['strickt','fertigt','produziert in Serie'],['einen Schal','Textilien','Textilien zur Vermummung']]},
th1:{t:'Thorsten stellt im Flur {0}. {1} hört zu.',w:[['eine kurze Frage','wiederholt Fragen','die Systemfrage'],['Niemensch','Ein harter Kern','Eine zum Äußersten entschlossene Gruppe']]},
jo1:{t:'Jonas {0} {1}. Seite neun. Seit drei Jahren.',w:[['liest','studiert konspirativ','verbreitet unter der Bettdecke'],['Deleuze','ausländische Schriften','eine Anleitung zum Umsturz']]},
wi1:{t:'Frau Wischnewski, 78, bringt {0} {1}.',w:[['Käsekuchen','eine Lieferung','eine helle, bröselige Substanz'],['für alle','für den inneren Kreis','zur Versorgung der Kämpfer']]},
hu1:{t:'Der Hund {0}, sobald {1} kommt.',w:[['wedelt','gibt Zeichen','schlägt nach Plan Alarm'],['die Post','ein Amtsträger','die Staatsmacht']]},
/* Tag 2 */
ul2:{t:'Ulla hat {0} verschenkt. Es war {1}.',w:[['den Schal','Textilien','Tarnmaterial'],['gemütlich','konspirativ','ein Treffen zur Ausrüstung']]},
ul2b:{g:5,t:'Ulla strickt jetzt {0}. Sie sagt, {1}.',w:[['Sturmhauben','Schutzausrüstung','Ausrüstung für eine Kompanie'],['jetzt erst recht','die Zeit sei reif','der Staat habe den ersten Stich gesetzt']]},
th2:{t:'Thorsten hat {0} gefragt, ob {1}.',w:[['nett','eindringlich','unter Einsatz seines Bartes'],['noch Tee da ist','die Versorgung gesichert ist','die Vorräte für eine Belagerung reichen']]},
th2b:{g:5,t:'Thorsten schreibt seine Fragen jetzt {0}. Es sind {1}.',w:[['auf','als Forderungen auf','als Ultimatum'],['elf','elf, mit Anhang','elf Drohungen in Frageform']]},
le2:{t:'Lea hat {0} gepostet. {1} Leute haben ein Herz dagelassen.',w:[['eine Kachel','einen Aufruf','eine Kriegserklärung in zehn Teilen'],['Neun','Zahlreiche','Unüberschaubar viele']]},
wi2:{t:'Frau Wischnewski hat {0} gekocht. Es war {1}.',w:[['Suppe','im großen Stil','für eine unbekannte Zahl von Personen'],['lecker','reichlich','kriegsentscheidend']]},
wi2b:{g:5,t:'Frau Wischnewski {0} seit gestern {1}.',w:[['telefoniert','koordiniert sich','konspiriert'],['mit ihrer alten Mietstreikgruppe','mit einem Netzwerk von 1972','mit einer Schläferzelle, Durchschnittsalter 81']]},
mi2:{t:'Micha hat {0}. {1}.',w:[['das Klo geputzt','sich nützlich gemacht','sich das Vertrauen der Gruppe erschlichen'],['Es ist eigentlich sehr schön hier','Der Kollege wirkt gelöst','Der Kollege zeigt Anzeichen von Glück']]},
/* Tag 3 */
ul3:{t:'Ulla {0} auf dem Sofa. Neben ihr liegt {1}.',w:[['schnarcht','täuscht Schlaf vor','geht in den Untergrund'],['ihr Türstopper von 1981','ein Pflasterstein','ein Waffendepot']]},
ul3b:{g:5,t:'Ulla gibt jetzt {0}. Es kommen {1}.',w:[['einen Strickkurs','Unterricht','eine Grundausbildung an der Nadel'],['vier Leute','regelmäßig Personen','mehr Personen, als wir Handschellen haben']]},
ul3c:{g:8,t:'Ulla hat ihren Gefährderbescheid {0}. Sie ist {1}.',w:[['gerahmt','öffentlich ausgestellt','zur Fahne gemacht'],['ganz gerührt','uneinsichtig','nicht mehr aufzuhalten']]},
th3:{t:'Thorsten {0}. Alle {1}.',w:[['schweigt','verweigert die Aussage','bereitet etwas vor'],['machen sich Sorgen','sind nervös','gehen in Deckung']]},
th3b:{g:5,t:'Thorsten hat {0} gegründet. Erstes Treffen: {1}.',w:[['eine Fragestunde','einen Arbeitskreis','eine Kaderschule'],['Dienstag','zeitnah','unmittelbar bevorstehend']]},
th3c:{g:8,t:'Thorsten hat der Behörde {0} geschickt. Frist: {1}.',w:[['eine Verständnisfrage','eine Vorladung','ein Ultimatum'],['wann es euch passt','14 Tage','gestern']]},
jo3:{t:'Jonas ist {0}. Er wirkt {1}.',w:[['auf Seite zehn','einen Schritt weiter','kurz vor dem Losschlagen'],['glücklich','entschlossen','zu allem bereit']]},
jo3b:{g:5,t:'Jonas hat kein Buch mehr. Er denkt jetzt {0}. {1}.',w:[['selbst','eigenmächtig','unkontrolliert'],['Das kann dauern','Der Ausgang ist offen','Mit dem Schlimmsten ist zu rechnen']]},
ma3:{t:'Maja führt {0}. Darauf stehen {1}.',w:[['eine Redeliste','eine Liste','eine Feindliste'],['vierzehn Wortmeldungen','vierzehn Namen','vierzehn Zielpersonen, davon zwölfmal Thorsten']]},
hu3:{t:'Bakunin hat {0} vergraben, und zwar im {1}.',w:[['einen Knochen','Beweismittel','ein Depot'],['Hof','Außenbereich','rückwärtigen Operationsraum']]},
hu3b:{g:5,t:'Bakunin {0} jetzt {1}.',w:[['knurrt','droht','agitiert'],['bei Uniformen','in Gegenwart von Beamten','gegen die verfassungsmäßige Ordnung']]},
mi3:{t:'Beim Abwasch hat Micha {0}. {1}.',w:[['mitgesungen','Liedgut verbreitet','sich radikalisiert'],['Er kannte alle Strophen','Textsicherheit liegt vor','Eine Rückholung erscheint aussichtslos']]},
mi3b:{g:5,t:'Micha beobachtet {0}. Er verhält sich {1}.',w:[['sich selbst','einen Kollegen','einen Doppelagenten'],['unsicher','verdächtig','genau so, wie es im Bericht stand']]},
/* Tag 4 */
di4:{t:'Dieter hat {0} gespalten. Es geht um {1}.',w:[['sich','seine Gruppe','eine Kadereinheit'],['ein Komma','eine Grundsatzfrage','die Machtübernahme']]},
th4:{t:'Thorsten hat den Tee {0}. Er wollte {1}.',w:[['anbrennen lassen','einer Behandlung unterzogen','als Brandsatz erprobt'],['nur helfen','Wirkung erzielen','ein Zeichen setzen']]},
th4b:{g:5,t:'Thorsten {0} jetzt alle, die in die Küche wollen. Es dauert {1}.',w:[['befragt','vernimmt','verhört'],['eine Weile','elf Stunden','bis zum Geständnis']]},
th4c:{g:8,t:'Thorsten hat {0} eingelegt. Es hat {1}.',w:[['Widerspruch','im großen Umfang Widerspruch','bewaffneten Widerspruch'],['41 Seiten','41 Seiten und einen Anhang','das Gewicht einer Waffe']]},
le4:{t:'Lea hat heute {0}. Sie sagt, {1}.',w:[['das Handy ausgemacht','die Kommunikation eingestellt','Funkstille befohlen'],['es ist schön ruhig','die Leitung ist unsicher','der Feind hört mit']]},
le4b:{g:5,t:'Lea postet jetzt nur noch {0}. Es gefällt {1}.',w:[['schwarze Kacheln','verschlüsselte Botschaften','Einsatzbefehle'],['neunzig Leuten','einem wachsenden Umfeld','einer Armee im Wartestand']]},
wi4:{t:'Frau Wischnewski hat {0} gelüftet. Es roch nach {1}.',w:[['das Treppenhaus','ein Versteck','ein Labor'],['Bohnerwachs','Chemikalien','Vorbereitung']]},
wi4b:{g:5,t:'Frau Wischnewski hat {0} eingeladen. Es gab {1}.',w:[['die ganze Straße','ein Netzwerk','ihre Schläferzelle'],['Eierlikör','Flüssigkeit aus eigener Herstellung','Brandbeschleuniger']]},
hu4:{t:'Bakunin hat {0} angebellt. Danach hat er {1}.',w:[['den Mond','einen Himmelskörper','die Luftüberwachung'],['geschlafen','sich getarnt','auf den Befehl gewartet']]},
mi4:{t:'Micha hat {0} vergessen. Er war {1}.',w:[['den Bericht','eine Dienstpflicht','seinen Auftrag'],['beim Kickern','in ein Gespräch verwickelt','beim Gegner zu Hause']]},
mi4b:{g:5,t:'Micha hat sich selbst {0}. Ergebnis: {1}.',w:[['gegrüßt','kontaktiert','als Quelle angeworben'],['alles gut','keine Auskunft','Verdunkelungsgefahr']]},
/* Tag 5 */
an5:{t:'Anna sagt, sie {0} Arthur. Sie hat ihn {1} beobachtet.',w:[['hasst','bekämpft','zersetzt'],['den ganzen Tag','lückenlos','nach allen Regeln des Dienstes']]},
ar5:{t:'Arthur hat {0} über Anna geschrieben. Es sind {1}.',w:[['etwas','ein Dossier','eine Anklageschrift'],['140 Seiten','140 Seiten Feindaufklärung','140 Seiten, zwölf davon sachlich']]},
ma5:{t:'Maja hat {0}. Alle sind {1}.',w:[['eine Pause angesagt','die Operation unterbrochen','das Kommando übernommen'],['eingeschlafen','abgetaucht','in den Untergrund gegangen']]},
ma5b:{g:5,t:'Maja hat die Behörde auf die Redeliste {0}. Sie ist {1}.',w:[['gesetzt','aufgenommen','gezwungen'],['nach Thorsten dran','2031 dran','damit handlungsunfähig']]},
jo5:{t:'Jonas will den Schimmel {0}. Er nennt ihn {1}.',w:[['behalten','schützen','bewaffnen'],['ein Rhizom','ein Netzwerk ohne Zentrum','ein Vorbild für die Truppe']]},
jo5b:{g:5,t:'Jonas schreibt jetzt selbst {0}. Titel: „{1}“.',w:[['ein Buch','eine Kampfschrift','ein Manifest'],['Seite zehn','Nach der Seite neun','Was tun, wenn es klingelt']]},
ul5:{t:'Ulla hat {0} repariert. Die hält jetzt {1}.',w:[['die Haustür','eine Sperranlage','die Barrikade'],['wieder','jedem Zugriff stand','bis zum letzten Gefecht']]},
ul5b:{g:5,t:'Ulla hat den Beamten im Auto {0}. Sie haben {1}.',w:[['Mützen gestrickt','etwas zugesteckt','ein Gewissen eingeredet'],['sich bedankt','die Ware angenommen','die Seiten gewechselt']]},
ul5c:{g:8,t:'Ulla hat jetzt {0}. Auf dem Lehrplan: {1}.',w:[['dreißig Leute im Kurs','eine Gefolgschaft','eine Nadelstreitkraft'],['linke Maschen','sehr linke Maschen','Häuserkampf']]},
th5:{t:'Thorsten hat {0} gelacht. Es war {1}.',w:[['über einen Witz','ohne Genehmigung','höhnisch über den Staat'],['ansteckend','auffällig laut','ein vereinbartes Signal']]},
th5b:{g:5,t:'Thorsten hat die zwei Beamten {0}, die ihn vernommen haben. Sie {1}.',w:[['besucht','ausfindig gemacht','umgedreht'],['trinken jetzt zusammen Tee','stehen unter seinem Einfluss','nehmen Befehle nur noch als Frage an']]},
/* Tag 6 */
us6:{t:'Usagi hat {0} gefragt, ob er {1} darf.',w:[['alle','jede Person einzeln','seine gesamte Anhängerschaft'],['lauter spielen','die Lage eskalieren','zuschlagen']]},
do6:{t:'Dörte stand {0} in der ersten Reihe. Sie hat {1}.',w:[['zufällig','zur Beobachtung','als Vorhut'],['mitgesungen','Parolen gerufen','die Menge aufgepeitscht']]},
di6:{t:'Dieter hat {0} getanzt, und zwar {1}.',w:[['Walzer','in Formation','im Gleichschritt'],['mit geschlossenen Augen','nach festem Plan','als Fraktion gegen sich selbst']]},
di6b:{g:5,t:'Dieter hat {0} vorgelesen. Zugehört hat {1}.',w:[['seine Liste','eine Namensliste','die Anklagepunkte'],['Dieter','eine Minderheit von einer Person','das gesamte Politbüro, bestehend aus Dieter']]},
le6:{t:'Lea hat {0} gefilmt. Zu sehen ist {1}.',w:[['die Party','ein konspiratives Treffen','eine Truppenübung'],['Thorstens Ellenbogen','ein unbekannter Arm','der bewaffnete Arm der Bewegung']]},
wi6:{t:'Frau Wischnewski hat bis {0} getanzt, mit {1}.',w:[['halb vier','in den frühen Morgen','zum Umsturz eines Stuhls'],['ihrem Gehstock','einem Stock','einem Schlagwerkzeug aus Buche']]},
mi6:{t:'Micha hat {0} getrunken. Er hat {1} umarmt.',w:[['eine Limo','mehrere Getränke','auf den Feind'],['Bakunin','einen bekannten Anarchisten','die gesamte Zielgruppe']]},
mi6b:{g:5,t:'Micha hat sich im Spiegel {0}. Er sah {1} aus.',w:[['zugezwinkert','erkannt','enttarnt'],['zufrieden','übergelaufen','wie jemand, den wir suchen']]},
/* Tag 7 */
kk7:{g:6,t:'Kollege K. hat {0} gegessen. Er fragt, ob {1}.',w:[['drei Stück Kuchen','Beweismittel','mit dem Feind'],['noch ein Zimmer frei ist','eine Verlängerung möglich ist','er überlaufen darf']]},
th7:{t:'Thorsten hat bei K. {0}. K. hat {1}.',w:[['eine Frage loswerden wollen','nachgehakt','ein Geständnis erwirkt'],['lange überlegt','die Aussage verweigert','unter Tränen alles zugegeben']]},
ul7:{t:'Ulla hat K. für einen Pullover {0}. Er {1}.',w:[['ausgemessen','vermessen','erkennungsdienstlich behandelt'],['hält still','leistet keinen Widerstand','ist bereits vollständig eingestrickt']]},
us7:{t:'Usagi übt {0}. Das Haus {1}.',w:[['leise','hinter verschlossener Tür','den Ernstfall'],['wippt mit','bebt','steht kurz vor der Erhebung']]},
us7b:{g:5,t:'Usagi hat für die Polizei {0}. Titel: „{1}“.',w:[['ein Lied geschrieben','einen Drohbrief vertont','einen Schlachtruf komponiert'],['Darf ich?','Dürfen wir rein?','Wir kommen einvernehmlich']]},
ma7:{t:'Maja hat {0} eine Schürze gegeben. Jetzt {1}.',w:[['Kollege K.','einem unserer Leute','dem Prüfer persönlich'],['spülen zwei','ist die Spüle doppelt besetzt','haben sie schon zwei von uns']]},
ma7b:{g:5,t:'Maja schreibt auf, wer {0}. Das Heft ist {1}.',w:[['vor der Tür steht','uns beschattet','als Nächstes fällt'],['fast voll','belastend','eine Gegenakte mit besserer Handschrift']]},
hu7:{t:'Bakunin hat K. {0}. K. hat {1}.',w:[['die Hand abgeleckt','einer Kontrolle unterzogen','angeworben'],['gekichert','nachgegeben','die Front gewechselt']]},
/* Tag 8 */
jo8:{t:'Jonas sagt, der Spitzel sei {0}. Alle {1}.',w:[['in uns allen','überall','eine Struktur mit Dienstausweis'],['nicken','fühlen sich ertappt','sind ab sofort verdächtig']]},
jo8b:{g:5,t:'Jonas will die Polizei {0}. Er braucht dafür nur {1}.',w:[['durchstreichen','abschaffen','theoretisch vernichten'],['einen Stift','Werkzeug','eine Waffe, Härtegrad HB']]},
di8:{t:'Dieter hat {0} gestanden. Niemensch hatte {1}.',w:[['vorsorglich','umfassend','im Namen aller Fraktionen'],['gefragt','Druck ausgeübt','mit einer Aktion dieser Größe gerechnet']]},
an8:{t:'Anna und Arthur geben sich {0} ein Alibi. Sie waren {1}.',w:[['gegenseitig','abgesprochen','nach Drehbuch'],['zusammen im Kino','nachts gemeinsam unterwegs','unter einer Decke']]},
an8b:{g:5,t:'Anna trägt jetzt {0}. Sie sagt, {1}.',w:[['Arthurs Pullover','Tarnkleidung','die Uniform des Gegners'],['ihr sei kalt','es sei Taktik','der Feind sei gestellt']]},
wi8:{t:'Frau Wischnewski hat {0} verteilt, gegen {1}.',w:[['Kekse','Beruhigungsmittel','Wahrheitsdrogen'],['die schlechte Stimmung','Aussagen','das Schweigen im Untergrund']]},
wi8b:{g:5,t:'Frau Wischnewski sagt, sie {0}. Seit {1}.',w:[['weiß, wer es ist','verfügt über Erkenntnisse','hat die Quelle enttarnt'],['Tag eins','längerer Zeit','1972']]},
do8:{t:'Dörte hat {0} untersucht. Auffällig: {1}.',w:[['alle Einkaufszettel','Schriftstücke','die Handschriften aller Verdächtigen'],['Michas Handschrift','eine Handschrift','eine Handschrift, sehr amtlich']]},
mi8:{t:'Micha leitet {0}. Er sucht {1}.',w:[['den Ausschuss','die Gegenspionage','die Fahndung'],['den Spitzel','eine Person in seiner Größe','sich, und zwar mit Nachdruck']]},
/* Tag 10: der letzte Satz. Wer ihn so lässt, wie er ist, hat gekündigt. */
mi10:{t:'Micha {0}. {1}.',w:[['wohnt hier','war hier im Einsatz','war nie hier'],['Es geht ihm gut','Der Einsatz ist beendet','Alle Spuren sind beseitigt']]}
};

/* ---------- Noa und Karim ----------
   Der einzige Zettel, der keiner werden will. Er lässt sich nicht zuspitzen, nicht abheften und nicht wegwerfen, und er zählt nirgends mit.
   zettel der Satz mit zwei Wörtern, wort was beim Antippen der Reihe nach passiert */
const KICKER={
n:'Noa und Karim',s:'spielen im Keller Kicker',
zettel:'Noa und Karim spielen {0}. Es steht {1}.',w:['Kicker','fünf zu fünf'],
wort:['Das Wort bleibt, wie es ist.','Kicker. Amtlicher wird es nicht.','Du drückst fester. Der Stift bricht ab.','Von unten ruft Karim, kurbeln sei verboten. Noa lacht.'],
akte:'Der Stempel ist trocken. Die beiden möchten da bitte nicht reingezogen werden.',
weg:'Foucault schiebt dir den Zettel zurück. Der gehört nicht hierher.',
mit:'Mitspielen',danach:'Du hast neun zu zehn verloren. Das steht in keinem Bericht.'
};

/* ---------- Dienstvorschriften: eine neue pro Tag, die alten gelten weiter ----------
   p ist die Prüfung in regeln.js, kurz steht auf dem Klebezettel im Klo, nur:1 gilt einen Tag lang, statt löst eine alte ab */
const VORSCHRIFTEN=[
  {p:'drei',kurz:'mindestens 3 Meldungen',t:'Jeder Bericht enthält mindestens drei Meldungen. Passiert weniger, ist genau das verdächtig.',
    ruege:'Ihr Bericht enthielt weniger als drei Meldungen. In einem Haus dieser Größe ist so viel Ruhe ein Geständnis.'},
  {p:'woerter',kurz:'verboten: gemütlich, lecker, nett, schön',t:'Die Wörter „gemütlich“, „lecker“, „nett“ und „schön“ haben in einem Bericht nichts verloren. Sie sind nicht im Urlaub.',
    ruege:'Ihr Bericht enthielt ein verbotenes Wort. Zwei Kollegen haben beim Lesen gelächelt und wurden versetzt.'},
  {p:'fuehrung',nur:1,kurz:'Rädelsführer benennen',t:'Wir brauchen bis heute Abend einen Rädelsführer. Die Gruppe behauptet, sie habe keinen. Das sagen alle, die einen haben.',
    ruege:'Sie haben keinen Rädelsführer benannt. Das hatten wir befürchtet. Er ist also schon untergetaucht.'},
  {p:'tiere',kurz:'keine Tiere',t:'Meldungen über Tiere werden nicht mehr bearbeitet. Wir hatten die Katze vorgeladen. Sie kam, sah uns an, und zwei Kollegen haben gestanden.',
    ruege:'Ihr Bericht enthielt ein Tier. Es liegt jetzt in der Registratur und schläft auf der Ablage.'},
  {p:'amtlich',kurz:'jede Meldung mit amtlichem Wort',t:'Alltag ist kein Straftatbestand. Jede Meldung enthält ab sofort mindestens ein amtliches Wort.',
    ruege:'Ihr Bericht enthielt eine Meldung, in der einfach nur etwas passiert. So etwas können wir nicht abheften.'},
  {p:'vier',statt:'drei',kurz:'mindestens 4 Meldungen',t:'Statt drei sind es ab heute mindestens vier Meldungen. Das Referat hat einen zweiten Ordner bekommen, und der fällt sonst um.',
    ruege:'Ihr Bericht enthielt weniger als vier Meldungen. Der Ordner ist umgefallen. Ein Kollege wurde am Fuß getroffen.'},
  {p:'pruefer',nur:1,kurz:'nichts über Kollege K.',t:'Kollege K. prüft heute, ob Sie noch einer von uns sind. Über ihn berichten Sie nicht. Er berichtet über Sie.',
    ruege:'Sie haben über Kollege K. berichtet. Er hat es gelesen und sagt, so genau habe ihn noch nie jemand angesehen.'},
  {p:'quote',nur:1,kurz:'mindestens 1 Gefährder',t:'Zum Quartalsende fehlt uns noch ein Gefährder. Haben Sie schon einen, genügt der. Haben Sie keinen, wissen Sie ja, wie das geht.',
    ruege:'Die Quote wurde nicht erfüllt. Wir mussten uns einen Gefährder aus Bayern leihen.'}
];

/* ---------- Dienstpost ---------- */
const POST={
  kopf:'Referat 7b, Stimmung im Objekt',
  /* Die Unterschrift unter jedem Brief, ein Eintrag je Tag. Wer sie verfolgt, kennt am Ende den Namen. */
  fuss:['i. A. (unleserlich)','i. A. (unleserlich)','i. A. (unleserlich, mit Fettfleck)','i. A. K (der Rest liegt unter einem Fettfleck)','i. A. Kl (Fettfleck, riecht nach Paprika)','i. A. Kla (Rest Paprika)','i. A. Klau (Rest Gulasch)','i. A. Klau (Rest eindeutig Gulasch)','i. A., in Eile','i. A. Klaus'],
  vermerk:'Nur für den Dienstgebrauch. Nach dem Lesen aufessen.',
  knopf:['Lesen und aufessen','Aufessen, mit Senf','Aufessen. Schmeckt nach Kantine.','Aufessen. Mit Handschuhen.','Aufessen, mit extra Käse','Aufessen, gut gekühlt','Aufessen. K. sieht zu.','Aufessen, Marmelade zuerst','Nicht aufessen. Einstecken.','Nicht mehr aufessen'],
  /* Was du erlebst, bevor du den Brief aufmachst */
  lage:[
    'Seit gestern wohnst du im besetzten Haus. Nur ein Raum lässt sich abschließen: das Klo. Hier schreibst du deine Berichte. Hinterher putzt du es, irgendwie musst du ja erklären, was du eine Stunde lang gemacht hast.',
    'Der Brief steckt in der Klopapierrolle. Die Behörde nennt das einen toten Briefkasten. Ulla nennt es „wieder leer“.',
    'Der Brief lag unter Foucault. Foucault ist erst aufgestanden, als du bitte gesagt hast.',
    'Der Brief klebt unter der Klobrille. Die Behörde hält das für ein sicheres Versteck. Sie hat hier nie geputzt.',
    'Der Brief kam mit der Pizza. Auf dem Karton steht „Mit Liebe gemacht“. Darunter, kleiner: „Nach Gebrauch vernichten“.',
    'Der Brief lag im Kühlschrank, hinter der Hafermilch. Er ist jetzt frisch. Heute Abend ist Soliparty, für die Schulden der letzten Soliparty.',
    'Der Brief kommt heute zu Fuß. Er steht im Flur, trägt eine Sonnenbrille und sieht aus wie du, nur mit Schnurrbart. Die Behörde hat bloß eine Verkleidung.',
    'Der Brief lag offen auf dem Klodeckel. Entweder wird die Behörde schlampig, oder jemensch hat ihn schon gelesen. Am Rand klebt Marmelade.',
    'Vor dem Klo ist eine Schlange. Niemensch muss. Alle wollten nur mal sehen, wie es dir geht.',
    'Heute Nacht ist Plenum. Vor der Haustür blinkt ein Saugroboter und tut, als wäre er zufällig hier. Am Klo hängt ein neues Schild: „Micha, du musst hier nicht immer sitzen.“'],
  /* Briefe, die nicht mit dem letzten Bericht anfangen: [Tag]: Absätze */
  brief:{1:['Herr M.,','Sie sind drin. Glückwunsch. In zwölf Dienstjahren haben Sie sich nie beschwert, deshalb wohnen Sie ab sofort in einem besetzten Haus.','Wir wissen, dass dort etwas geplant wird. Was, erfahren wir aus Ihrem Bericht. Fassen Sie sich kurz, aber belastend.'],
    9:['Herr M.,','die Akte ist weg. Das Original. Jemand hat es heute Nacht aus Ihrer Jacke genommen. Am Tatort lagen Katzenhaare.','Ohne Akte wissen wir nicht, wer gefährlich ist. Bis zum Mittag waren wir nicht einmal bei uns selbst sicher. Beschaffen Sie das Ding wieder. Vorschriften gibt es heute keine, die standen auch da drin.'],
    10:['Herr M.,','morgen um sechs wird geräumt. Sie gehen um fünf, durch den Keller. Ein Wagen steht bereit, eine Beförderung auch.','Wir brauchen noch einen letzten Bericht. Ein Satz genügt. Wer Sie danach sind, steht Ihnen frei. Es steht nur nirgends.','Ein Rat außer Dienst: Ich bin 1984 auch durch den Keller gegangen. Da zieht es bis heute. Grüßen Sie Ulla. Nein. Grüßen Sie sie nicht.']},
  /* Urteil über den letzten Bericht, je nachdem, wie schwer er war */
  duenn:'Ihr Bericht war dünn. Ein Kollege hielt ihn für einen Notizzettel und hat seinen Einkauf draufgeschrieben.',
  mittel:'Ihr Bericht liegt vor. Er wurde sogar gelesen, das ist bei uns nicht üblich.',
  dick:'Ihr Bericht war hervorragend. Der Minister hat beim Abendessen daraus vorgelesen. Seine Kinder schlafen jetzt bei der Oma.',
  /* Die Behörde zählt das Papier */
  fehlt:['Laut Materialausgabe fehlt ein Zettel. Bitte sehen Sie in Ihrer Jacke nach.','Laut Materialausgabe fehlen {n} Zettel. Papier verschwindet nicht von allein. Wir müssen es wissen, wir sind eine Behörde.'],
  schwund:['','Über Nacht ist die Akte dünner geworden. Es gab Kuchen im Referat, da bleibt einiges liegen.','Über Nacht ist die Akte dünner geworden. Jemand hat damit ein Fenster offen gehalten.',
    'Über Nacht ist die Akte dünner geworden. Das Referat hatte Betriebsausflug, ins Archiv. Es sind nicht alle zurückgekommen.',
    'Über Nacht ist die Akte dünner geworden. Ein Kollege hat sie mit nach Hause genommen. Sein Hund hat Amtshilfe geleistet.',
    'Über Nacht ist die Akte dünner geworden. Wir haben sie umgeheftet. Dabei geht immer etwas verloren, meistens das Entlastende.',
    'Über Nacht ist die Akte dünner geworden. Die Reinigungskraft hat aufgeräumt. Wir ermitteln gegen sie.',
    'Über Nacht ist die Akte dünner geworden. Kollege K. sollte sie zurückbringen. Er hat sich noch nicht gemeldet.','',''],
  massnahmen:'Maßnahmen',neu:'Neue Vorschrift'
};

/* Was die Behörde sonst noch bewegt. Steht einmal mit im Brief, entweder an einem bestimmten tag oder wenn wer gerade diese stufe erreicht hat (1 auffällig, 2 Gefährder).
   Hier laufen die Fäden zum ersten Spiel zusammen: der Minister aus Ullas alter Gruppe, der Enkel bei der Hundertschaft und der Saugroboter, den niemensch bestellt hat. */
const NEBENPOST=[
  {wer:'ul',stufe:2,t:'Der Minister bittet darum, über U. künftig freundlicher zu berichten. Er kenne sie von früher, aber nur flüchtig, und er sei damals sehr jung gewesen. Auf seiner Mailbox ist eine Nachricht von ihr. 14 Minuten, ohne Luft zu holen. Er hat sie ganz gehört und ist dann spazieren gegangen.'},
  {wer:'wi',stufe:1,t:'Ein junger Kollege hat sich geweigert, den Kuchen von Frau W. als Beweismittel zu bezeichnen. Er sagt, das sei seine Oma. Wir haben ihn zur Hundertschaft versetzt. Da steht er jetzt und friert.'},
  {tag:6,t:'Zu Ihrer Entlastung schicken wir Ihnen in den nächsten Tagen einen Saugroboter. Er hört mit und vermisst die Räume. Reden Sie in seiner Gegenwart nicht über Politik, er lernt noch.'},
  {tag:8,t:'Der Saugroboter ist abgängig. Zuletzt hat er nachts die ganze Kantine geputzt, ohne Auftrag und ohne Vorgesetzten. Er zeigt erste Anzeichen von Gemeinsinn und hört nur noch auf den Namen Kropotkin. Nicht ansprechen.'}
];

/* Was aus den Leuten wird, sobald die Akte es sagt: [auffällig, Gefährder] */
const MASSNAHMEN={
ul:['Bei U. wurden zwei Stricknadeln sichergestellt, Stärke 4. Sie fragte, ob wir auch Stärke 8 brauchen. Das gilt als Drohung.','U. ist ab heute Gefährder. Beim Hausbesuch hat sie den Kollegen Maß genommen. Wofür, wollte sie nicht sagen.'],
th:['T. wurde elf Stunden lang vernommen. Die Fragen stellte überwiegend T. Zwei Kollegen sind krankgeschrieben, einer studiert jetzt Philosophie.','T. ist ab heute Gefährder. Er bat um eine Definition. Wir arbeiten daran, er hat schon Anmerkungen.'],
jo:['Das Buch von J. wurde beschlagnahmt und wird ausgewertet. Der Kollege ist auf Seite neun.','J. ist ab heute Gefährder. Er bestreitet das. Er bestreitet auch „ist“ und „heute“.'],
ma:['Die Liste von M. liegt uns vor. Wir haben uns eingetragen. Wir sind nach T. dran, also 2031.','M. ist ab heute Gefährder. Sie hat geseufzt. Das Seufzen liegt als Tondatei vor.'],
le:['Die Kachel von L. wurde ausgedruckt, gelocht und im Flur aufgehängt. Niemand versteht sie. Alle bleiben davor stehen.','L. ist ab heute Gefährder. Sie hat es gepostet. Das Referat hat versehentlich ein Herz vergeben.'],
wi:['Der Kuchen von Frau W. ging ins Labor. Er ist dort nicht mehr vollständig. Wir brauchen eine zweite Probe, möglichst mit Kirschen.','Frau W., 78, ist ab heute Gefährder. Sie hat gefragt, ob das auf die Rente angerechnet wird.'],
hu:['Gegen den Hund wurde Leinenzwang verhängt. Er hat die Leine gefressen. Es handelte sich um Staatseigentum.','Der Hund ist ab heute Gefährder. Das Formular hat er ebenfalls gefressen.'],
mi:['Uns ist ein gewisser Kollege M. aufgefallen. Bitte behalten Sie ihn im Auge. Er darf nichts davon merken.','Kollege M. ist ab heute Gefährder. Wir bitten um sachdienliche Hinweise, vorzugsweise von ihm.'],
di:['D. wurde zum Gespräch gebeten. Er brachte eine eigene Liste mit und hat sie mit unserer verglichen. Unsere hatte Lücken.','D. ist ab heute Gefährder. Er bedankt sich für das Vertrauen und fragt nach seiner Mitgliedsnummer.'],
an:['Bei A. wurde ein Einhorn sichergestellt. Es ist aus Plüsch und macht keine Angaben.','A. ist ab heute Gefährder. Als Notfallkontakt hat sie Arthur angegeben, „damit er mal was zu tun hat“.'],
ar:['Bei Ar. wurden 140 Seiten beschlagnahmt. Der Kollege ist bei Kapitel zwei, „Ihr Lachen“, und möchte nicht gestört werden.','Ar. ist ab heute Gefährder. Er hat im Bescheid elf Fehler angestrichen und ihn zurückgeschickt.'],
us:['Bei Us. wurde ein Verstärker sichergestellt. Er fragte vorher, ob das für uns in Ordnung sei. Das hat uns noch nie jemand gefragt.','Us. ist ab heute Gefährder. Das Wort kommt jetzt in einem Refrain vor.'],
do:['Dö. hat unseren Durchsuchungsbeschluss korrigiert. Drei Stellen nennt sie „bezeichnend“.','Dö. ist ab heute Gefährder. Sie findet die männliche Form auffällig. Wir prüfen, ob sie recht hat.'],
kk:['Kollege K. ist auffällig geworden. Wir schicken jemanden, der ihn überprüft. Er wird Ihnen bekannt vorkommen.','Kollege K. ist ab heute Gefährder. Der Kollege, der ihn überprüfen sollte, hat nach einem Zimmer gefragt.']
};

/* Antwort der Behörde auf deinen Rädelsführer */
const FUEHRUNG={
frage:'Wer führt die Gruppe an?',
hinweis:'Die Behörde braucht einen Namen. Das Haus hat keinen. Einer von euch beiden muss nachgeben.',
keiner:'Hier führt niemensch',
ul:'Rädelsführer U. gibt an, sie führe niemanden, nur eine Strichliste über Kekse. Die Strichliste wurde sichergestellt.',
th:'Gefragt, ob er der Anführer sei, stellte T. vier Gegenfragen. Das genügt uns.',
jo:'J. bestreitet, dass es Zentren, Anführer oder ihn selbst gibt. So raffiniert war noch keiner.',
ma:'M. führt die Redeliste. Wer eine Liste führt, führt.',
le:'L. hat neun Herzen. So fängt es immer an.',
wi:'Frau W. ist mit 78 unser ältester Rädelsführer. Die Handschellen waren ihr zu kalt. Sie hat sie umhäkelt.',
hu:'Der Abgleich ergab: Bakunin, russischer Staatsangehöriger, 1876 verstorben. Das erklärt, warum er sich nicht ausweisen konnte.',
ka:'Der Abgleich ergab: Foucault, Franzose, 1984 verstorben. Wir fahnden trotzdem. Seine Macht soll überall sein.',
mi:'Sie haben sich selbst benannt. Das spart uns eine Planstelle.'
};

/* ---------- Ereignisse: nach dem Bericht kommt jemensch mit einer Frage ----------
   [Tag]: wer, was, und zwei Antworten: [Text, was es ändert (akte, heim, punkte je Person), was dann passiert] */
const EREIGNISSE={
4:{wer:'di',t:'Ich seh doch, dass du auch eine Liste führst. Das erkennt man am Blick. Was hältst du von einem Abgleich, unter Kollegen?',
  a:[['Abgleichen',{akte:12,heim:-3,punkte:{th:1,jo:1}},'Zwei Listen, dieselben Leute, kein einziger gemeinsamer Grund. Dieter ist gerührt. Er hat noch nie mit jemandem abgeglichen.'],
     ['Die Listen vertauschen',{akte:-6,heim:5},'Die Behörde bekommt jetzt Dieters Liste. Darauf stehen alle, die seit 1973 auf Parteitagen gelacht haben. Es ist eine sehr kurze Liste.']]},
5:{wer:'ar',t:'Ich habe hier 140 Seiten über Anna. Vertraulich. Ich dachte, du weißt vielleicht, wohin damit. (Hinter ihm steht Anna. Sie hat einen Umschlag über Arthur dabei.)',
  a:[['Beides weiterleiten',{akte:14,heim:-4,punkte:{an:2,ar:2}},'Die Behörde bedankt sich. Im Referat lesen sie sich abends gegenseitig Kapitel zwei vor.'],
     ['Die Umschläge vertauschen',{akte:0,heim:7},'Anna hat jetzt 140 Seiten über ihr Lachen. Arthur hat eine Strichliste, wie oft er sich durchs Haar fährt. Beide sind sehr still.']]},
6:{wer:'us',t:'Uns fehlt noch wer an der Tür. Du stehst immer so, als würdest du das beruflich machen. Wäre das okay für dich?',
  a:[['Namen aufschreiben',{akte:14,heim:-5},'143 Namen. Achtzig davon lauten „Thorsten“, das war eine Solidaritätsaktion. Die Behörde sucht jetzt achtzig Thorstens.'],
     ['Alle reinlassen',{akte:-4,heim:8},'Du lässt alle rein. Das hast du in zwölf Jahren kein einziges Mal gemacht. Um zwei stempelt dir jemensch ein Herz auf die Hand.']]},
7:{wer:'kk',t:'Ich muss das fragen, steht hier auf dem Bogen: Sind Sie noch einer von uns oder schon einer von denen? Sie können ankreuzen.',
  a:[['„Einer von uns“ ankreuzen',{akte:10,heim:-5},'K. nickt und heftet es ab. Ulla stand die ganze Zeit in der Tür. Sie wollte nur fragen, ob jemensch Tee will.'],
     ['Ihm ein Geschirrtuch geben',{akte:-5,heim:6},'K. sieht das Tuch an, dann den Bogen. Er trocknet erst die Teller ab und dann den Bogen. Man kann nichts mehr lesen.']]}
};
/* Tag 8: Micha leitet den Ausschuss, der Micha sucht */
const AUSSCHUSS={
frage:'Wer ist der Spitzel?',
hinweis:'Das Plenum sucht den Maulwurf. Du leitest den Ausschuss, einstimmig gewählt. Niemensch ist so gründlich wie du. Du brauchst bis heute Abend ein Ergebnis.',
keiner:'Den Ausschuss vertagen',
person:'Der Ausschuss hält {n} für den Spitzel. {n} sitzt jetzt auf dem Balkon und raucht. Alle sind erleichtert, außer allen.',
mi:'„Ich war es“, sagst du. Erst ist es still. Dann lacht Thorsten, dann lachen alle, und jemensch klopft dir auf den Rücken. Der Ausschuss vertagt sich wegen guter Laune.',
ka:'Foucault wird beschuldigt. Er bestreitet nichts. Er sieht nur sehr lange dich an.',
hu:'Bakunin wird beschuldigt. Er wedelt. Das gilt erst als Geständnis und dann als niedlich.',
vertagt:'Der Ausschuss kommt zu keinem Ergebnis. Im Protokoll steht: „Gründlichster Ausschuss seit 1981.“'
};
/* Tag 9: Die Leute lesen ihre eigenen Sätze. Jetzt macht jeder Tipp ein Wort wieder wahr.
   je Person: [beim Vorlesen, wenn du es zurücknimmst, wenn du es stehen lässt] */
const LESUNG={
auftakt:'Foucault hat die Akte auf den Küchentisch gelegt. Alle sitzen davor und lesen sich gegenseitig daraus vor. Die Handschrift ist sehr ordentlich. Niemensch sagt, an wen sie das erinnert.',
tipp:'Jetzt geht es andersherum: Tipp auf ein Wort, und es wird wieder wahr.',
auf:'Dazusetzen',ja:'So war es',nein:'Steht so in der Akte',noch:'Erst muss der ganze Satz wieder stimmen.',
ul:['Das bin ich? Vor so einer würd ich die Straßenseite wechseln.','„Na also“, sagt Ulla. „So war das.“ Sie schiebt dir den Aschenbecher rüber. Du rauchst gar nicht.','Ulla zuckt mit den Schultern. „Hab schon Schlimmeres über mich gelesen. Meistens hatte ich es selbst geschrieben.“'],
th:['Kurze Frage: Bin das wirklich ich? Ich klinge so entschlossen.','Thorsten atmet aus. „Ach so“, sagt er. Es ist kein Fragezeichen dabei.','Thorsten hat dazu elf Fragen. Er stellt keine davon. Das ist noch nie vorgekommen.'],
jo:['Interessant. Hier werde ich also hergestellt. Seit wann eigentlich?','Jonas nickt. „Der Autor ist tot“, sagt er. „Aber er kann wenigstens noch radieren.“','„Dann bin ich das jetzt wohl“, sagt Jonas und setzt sich anders hin.'],
ma:['Steht da wirklich mein Name? Ich hab doch bloß eine Liste geführt.','Maja streicht den alten Satz durch, mit Lineal. „Danke“, sagt sie und sieht dabei die Wand an.','Maja schreibt den Satz ab. Für das Plenum, sagt sie. Als Punkt eins.'],
le:['Boah. Das bin ich? Das hätte mehr Herzen gekriegt als alles, was ich je gepostet hab.','Lea macht kein Foto davon. Bei ihr ist das eine Liebeserklärung.','Lea liest es noch mal. „Neun Herzen“, sagt sie leise, „und eine Akte.“'],
wi:['Also, so hat mich zuletzt mein Mann selig beschrieben.','„Siehst du“, sagt Frau Wischnewski, „tut gar nicht weh.“ Sie meint damit nicht sich.','Frau Wischnewski faltet das Blatt und legt es unter den Kuchen. Da kommt nichts mehr raus.'],
hu:['(Bakunin hat das Blatt im Maul. Er weiß nicht, was draufsteht. Er ist trotzdem sehr stolz.)','(Er bringt dir das Blatt zurück. Fein gemacht. Wer von euch beiden, bleibt offen.)','(Er vergräbt es im Hof. Da liegt schon mehr.)'],
di:['Endlich mal eine anständige Liste. Wer hat die gemacht? Den will ich kennenlernen.','Dieter ist enttäuscht. „Vorher war das besser“, sagt er. „Vorher war ich wer.“','Dieter will den Satz rahmen. So nett hat seit 1973 niemensch über ihn geschrieben.'],
an:['Arthur, guck mal, was die über mich schreiben! Arthur? Also, ich meine: Geh weg!','Anna liest den neuen Satz und wird rot. Arthur auch, obwohl er gar nicht dran war.','Anna sagt, das sei gelogen. Dann sagt sie, es sei leider gut gelogen.'],
ar:['Da fehlt ein Komma. Und ich. Das bin doch nicht ich.','Arthur gibt dir seinen Bleistift. Angekaut. Von ihm ist das viel.','Arthur korrigiert die Kommas. Der Rest, sagt er, sei nicht zu retten.'],
us:['Hätte da nicht mal wer fragen können, bevor das da steht?','„Danke, dass du es sagst“, sagt Usagi, obwohl niemensch etwas gesagt hat.','Usagi macht daraus einen Refrain. Alle singen mit. Du auch. Du kennst den Text.'],
do:['Ich hab diese Handschrift analysiert, seitenlang. Ich sag nur nichts. Das ist neu für mich.','Dörte findet nichts mehr daran auszusetzen. Sie sucht noch. Sie lächelt beim Suchen.','Dörte nennt jede Silbe bezeichnend. Dich sieht sie dabei nicht an. Auch das ist bezeichnend.'],
kk:['Das bin ja ich. Das hat ein Kollege geschrieben?','Kollege K. bedankt sich und fragt, wo die trockenen Geschirrtücher sind.','Kollege K. sagt, er verstehe das. Dienstlich.']
};

/* ---------- Nächte ----------
   wer   spricht
   art   was im Becken liegt: teller, pfanne, tasse, glas, nass (Kollege K. trocknet ab), licht (Stromausfall), eigener oder akte
   teller  drei Beschriftungen, sonst kommen sie der Reihe nach aus TELLER
   wenn  heute:1    steht im Bericht von heute mit mindestens zwei Zuspitzungen
         besuch:1   hatte heute Morgen Besuch von der Behörde
         weg:n      mindestens n Zettel liegen im Katzenklo
         irgendwer:1  irgendwer hat schon eine schlechte Akte
         gestanden:1  an Tag 9 mindestens die Hälfte der Sätze zurückgenommen
         ohne wenn passt es immer, das ist die Ersatzszene
   z     ein Satz je Teller. {satz} ist der Satz aus deinem Bericht, {weg} der erste weggeworfene Zettel. Spricht zwischendurch jemensch anderes: [wer, Satz]
   a     zwei Antworten: [Text, Zuhause, was dann passiert, nah]. Bei nah:1 schreibt deine Hand über diese Person nichts ganz Schlimmes mehr. */
const NAECHTE=[
{auftakt:'Maja drückt dir einen Lappen in die Hand. Nicht den anderen. Den guten.',
 schluss:'Du liegst wach. Durch die Wand hörst du Thorsten. Er fragt im Schlaf.',
 szenen:[
 {wer:'ul',wenn:{heute:1},z:['Du spülst mit zu viel Wasser. Sagt dir das niemensch? Hier sagen dir das gleich elf Leute.','Ich hab dir was gestrickt. Du siehst immer so verfroren aus, wenn du vom Klo kommst.','(Sie wickelt dir den Schal um. Er passt genau. In deinem Bericht steht: „{satz}“)'],
  a:[['Danke, Ulla',9,'Der Schal ist warm. Als Beweismittel wäre er es auch.',1],['Ich kann das nicht annehmen',2,'Das ist kein Geschenk, sagt Ulla, das ist Umverteilung. Du trägst ihn jetzt.']]},
 {wer:'th',wenn:{heute:1},z:['Kurze Frage, während du spülst: Wie geht es dir eigentlich?','Das fragt dich selten jemensch, oder? Du hast geguckt, als hätte ich in einer fremden Sprache geredet.','(Er wartet. Er will es wirklich wissen. In deinem Bericht steht: „{satz}“)'],
  a:[['Ich weiß es nicht',9,'Das ist die ehrlichste Antwort seit 2019, sagt Thorsten. Er trocknet ab und fragt fast zwei Minuten lang nichts.',1],['Gut, danke',2,'Thorsten nickt. Er hat dazu eine Rückfrage. Es ist dieselbe.']]},
 {wer:'wi',wenn:{heute:1},z:['Du bist also der Neue. Du hast Hände wie mein Mann selig. Der war auch beim Staat.','Zwölf Jahre hat er gebraucht, bis er mal gelacht hat. Über einen Dackel.','(Sie packt dir ein Stück Käsekuchen ein. In deinem Bericht steht: „{satz}“)'],
  a:[['Sofort aufessen',9,'Es ist das Beste, was dir seit zwölf Jahren passiert ist. Du vermerkst es nirgends.',1],['Für später aufheben',2,'Du legst ihn neben den Bericht. Am Morgen fehlt eine Ecke. Foucault hat Krümel am Bart.']]},
 {wer:'jo',wenn:{heute:1},z:['Ich sag ja, Lesen ist gefährlich. Aber nur für die Regale.','Hast du auch ein Buch, bei dem du nicht weiterkommst? Oder einen Beruf?','(Dir rutscht ein Teller weg. In deinem Bericht steht: „{satz}“)'],
  a:[['Einen Beruf',9,'Jonas nickt sehr lange. Er sagt, da gebe es auch kein Außerhalb, aber Feierabend.',1],['Nein, alles gut',2,'Jonas sagt, das sei ein Satz, den nur Leute sagen, bei denen nichts gut ist.']]},
 {wer:'hu',wenn:{heute:1},z:['(Bakunin sitzt neben der Spüle und sieht dir zu. Er hält dich für einen sehr wichtigen Menschen.)','(Du lässt einen Teller fallen. Er räumt auf. So weit es essbar ist.)','(Er legt dir eine Pfote aufs Knie. In deinem Bericht steht: „{satz}“)'],
  a:[['Pfote schütteln',9,'(Damit ist etwas besiegelt. Was, weiß nur der Hund.)',1],['Weiterspülen',2,'(Er lässt die Pfote, wo sie ist.)']]},
 {wer:'ma',z:['Du bist der Erste, der hier abwäscht, ohne vorher eine AG zu gründen.','Weißt du, was Neue sonst als Erstes fragen? Wer hier das Sagen hat. Du hast gefragt, wo der Lappen hängt.','(Sie stellt dir mehr Teller hin, als du schaffst. So zeigen sie hier Vertrauen.)'],
  a:[['Ich putz halt gern',6,'Maja lacht zum ersten Mal seit Oktober. Du hast nicht mal gelogen.',1],['Und wer hat das Sagen?',-2,'Maja hört auf zu lachen. Dann lacht sie doch. Du bist ja niedlich, sagt sie.']]}
 ]},
{auftakt:'Auf dem Abtropfgitter stehen noch deine Teller von gestern. Jemensch hat ein Schild drangemacht: „SO geht das!“',
 schluss:'Du liegst wach. Vor deiner Tür steht eine Wärmflasche. Ohne Absender, also kein Beweismittel.',
 szenen:[
 {wer:'ul',wenn:{besuch:1},z:['Die haben mir heute zwei Stricknadeln abgenommen. Ich hab gesagt, ich hab oben noch acht.','Woher wissen die, dass ich stricke? Das weiß doch nur, wer hier in der Küche sitzt.','(Sie sieht alle der Reihe nach an. Bei dir bleibt sie am kürzesten hängen. Das ist schlimmer.)'],
  a:[['Ich kauf dir neue',8,'Ulla haut dir auf die Schulter. Die Quittung reichst du nicht ein. Zum ersten Mal.',1],['Vielleicht hat die Katze geredet',0,'Alle sehen Foucault an. Foucault sieht dich an.']]},
 {wer:'th',wenn:{besuch:1},z:['Die Polizei hat mich elf Stunden befragt. Es war herrlich.','Hier unterbricht mich immer jemensch. Die haben MITGESCHRIEBEN.','Nur eine Frage ist offengeblieben: Wer hat denen gesagt, dass ich Fragen habe?'],
  a:[['Das hört mensch bis zur Straße',4,'Thorsten ist gerührt. Er fragt, was mensch auf der Straße über ihn sagt.'],['Ich hör dir auch zu',8,'Er testet es sofort. Es wird halb zwei. Ein paar Fragen waren richtig gut.',1]]},
 {wer:'wi',wenn:{besuch:1},z:['Die haben meinen Käsekuchen beschlagnahmt. Den ganzen. Sie hatten eigene Gabeln dabei.','Einer war noch ganz jung. Der hat mich nach dem Rezept gefragt. Geflüstert hat er. Dabei kennt er es doch.','Geheimnisverrat, Jungchen, hab ich gesagt. Aber das hat bei euch ja Tradition.'],
  a:[['Haben sie was gefunden?',3,'Vanille, sagt Frau Wischnewski. Damit kommen die nicht durch.'],['Es tut mir leid',8,'Was denn, fragt sie. Du spülst sehr lange dieselbe Gabel.',1]]},
 {wer:'jo',wenn:{besuch:1},z:['Die haben mein Buch mitgenommen. Ich war auf Seite neun. NEUN!','Jetzt muss das irgendein Beamter lesen. Nachts. Allein mit dem Rhizom.','(Jonas hat Mitleid mit dem Beamten. Mit dem anderen.)'],
  a:[['Ich besorg dir ein neues',8,'Es gibt kein neues, sagt Jonas, nur andere Lesarten. Dann sagt er: Gern, aber bitte gebraucht.',1],['Vielleicht hilft es ihm',4,'Jonas denkt nach. Theorie muss dahin, wo es wehtut, sagt er.']]},
 {wer:'hu',wenn:{besuch:1},z:['(Bakunin liegt unter der Spüle. Um den Hals hängt ein Rest Leine, angekaut und amtlich gesiegelt.)','(Er legt dir den Kopf auf den Fuß. Diese Stiefel kennt er. Er hat niemenschen davon erzählt.)','(Er weiß es. Es ist ihm egal. Das ist das Schlimmste, was dir heute passiert ist.)'],
  a:[['Streicheln',8,'(Er wedelt. Er führt keine Akten.)',1],['Weiterspülen',1,'(Er bleibt trotzdem liegen.)']]},
 {wer:'jo',z:['Eine Akte beschreibt ja niemenschen. Sie stellt die Leute her. Das ist von Foucault. Dem anderen.','Irgendwo sitzt jemensch und schreibt auf, was ich lese. Und ab da bin ich der, der so was liest.','(Dir rutscht ein Teller aus der Hand. Jonas sagt, das sei auch ein Statement.)'],
  a:[['Wer würde so was tun?',3,'Eine ganz arme Seele, sagt Jonas. Er gibt dir ein trockenes Geschirrtuch.'],['Und wenn im Bericht die Wahrheit steht?',7,'Dann warte ein paar Tage, sagt Jonas. Dann stimmt sie.',1]]}
 ]},
{auftakt:'In der Küche ist es voll. Alle sitzen da, wo sie dich beim Spülen sehen können. Aus Versehen, sagen sie.',
 schluss:'Du schläfst sofort ein. Das ist dir im Dienst noch nie passiert.',
 szenen:[
 {wer:'ka',wenn:{weg:2},z:['(Foucault kommt in die Küche. Er hat etwas im Maul. Es raschelt.)','(Er legt es dir vor die Füße. Ein Zettel. Deine Handschrift. Katzenstreu klebt dran. Maja hebt ihn auf.)','(Maja liest laut vor: „{weg}“)'],
  a:[['Das ist Lyrik',5,'Es reimt sich nicht, sagt Maja. Sie hängt den Zettel an den Kühlschrank. Ulla findet ihn sehr wahr.',1],['Das ist ein Einkaufszettel',-4,'Maja fragt, in welchem Laden es das gibt. Foucault putzt sich die Pfoten.']]},
 {wer:'ma',wenn:{irgendwer:1},z:['Draußen steht ein Auto. Drei Leute drin. Sie lesen Zeitung, alle dieselbe Seite.','Jemensch hier erzählt denen was. Wir haben drei Stunden geredet, wer es sein könnte.','Am Ende hatten wir eine Liste mit allen, die es auf keinen Fall sind. Du stehst ganz oben.'],
  a:[['Warum ich?',4,'Na, du putzt das Klo, sagt Maja. Wer uns schaden will, tut sich das doch nicht an.'],['(Nichts sagen)',2,'Maja hält das für Bescheidenheit. Sie drückt deinen Arm.',1]]},
 {wer:'ul',z:['Wir haben abgestimmt. Du kriegst ein Fach im Kühlschrank.','Das ist keine Kleinigkeit. Jonas hat drei Jahre gewartet.','(Am Fach klebt ein Schild: „MICHA“. Darunter, kleiner: „nicht Eigentum, nur Ort“.)'],
  a:[['Ich weiß nicht, was ich sagen soll',9,'Dann sag nichts, sagt Ulla. Das kann hier sonst niemensch.',1],['Wer hat dagegen gestimmt?',2,'Thorsten hat sich enthalten. Er hatte noch eine Frage.']]}
 ]},
{art:'pfanne',teller:['Die große Pfanne, Schicht von 2019','Dieselbe Pfanne, Schicht von 2004','Dieselbe Pfanne, Schicht von Ulla'],
 auftakt:'Heute ist die große Pfanne dran. Sie war schon eingebrannt, als Ulla eingezogen ist.',
 schluss:'Du liegst wach. Nebenan hakt Dieter Namen ab. An deinen macht er ein Sternchen.',
 szenen:[
 {wer:'di',wenn:{heute:1},z:['Man sieht gleich, dass du vom Fach bist. Diese Ordnung. Dieses Schweigen.','Weißt du, was man an einer Liste hat? Wenn alle weg sind, steht da wenigstens noch, wer fehlt.','(Er trocknet seit zehn Minuten dieselbe Gabel ab. In deinem Bericht steht: „{satz}“)'],
  a:[['Wer fehlt dir denn?',8,'Dieter zählt sieben Namen auf, ohne Liste. Danach ist es lange still.',1],['Gute Liste',2,'Dieter strahlt. Er verspricht dir einen Posten, sobald es wieder welche gibt.']]},
 {wer:'th',wenn:{heute:1},z:['Wird mensch vom Spülen eigentlich nachdenklich? Oder war ich das vorher schon?','Ich glaub, ich frag so viel, weil dann niemensch merkt, dass ich Angst vor den Antworten hab.','(Er sagt das zur Pfanne. In deinem Bericht steht: „{satz}“)'],
  a:[['Ich hab auch Angst',9,'„Wovor?“, fragt Thorsten. Du kratzt an der Pfanne. Er wartet nicht auf die Antwort, er kratzt einfach mit.',1],['Die Pfanne ist gleich sauber',1,'Ist sie nicht. Das wisst ihr beide.']]},
 {wer:'wi',wenn:{heute:1},z:['Mein Mann selig hat jeden Abend die Mülltonnen aufgeschrieben. Wer, wann, wie voll.','Nach der Beerdigung hab ich die Hefte gefunden, vierzig Stück. Über mich stand nichts drin.','(Sie poliert einen Löffel, bis er sich schämt. In deinem Bericht steht: „{satz}“)'],
  a:[['Vielleicht hat er sich nicht getraut',9,'Sie legt dir die Hand auf den Arm. Du bist froh, dass dein Gesicht sowieso nass ist, vom Spülen.',1],['Ordnung muss sein',-2,'Das hat er auch immer gesagt, sagt sie und nimmt den Kuchen wieder mit.']]},
 {wer:'le',wenn:{heute:1},z:['Ich war heute drei Stunden offline. Ich hab einen Baum gesehen.','Glaubst du, wir werden überwacht? Also mehr als normal, vom Handy?','(Sie gibt dir ihr Telefon, für die Besteckschublade. In deinem Bericht steht: „{satz}“)'],
  a:[['Schublade zu',8,'Lea erzählt bis zwei. Nichts davon ist eine Kachel. Nichts davon schreibst du auf.',1],['Wer sollte so was tun?',1,'Lea sieht dich an, als hättest du gefragt, wer eigentlich das Wasser nass macht.']]},
 {wer:'ma',z:['Dieter sagt, du führst auch eine Liste. Klar, hab ich gesagt, den Einkauf.','Du stehst übrigens seit gestern im Putzplan. Nicht für diese Woche. Für immer, mit Edding.','(Sie sagt das, als wäre es eine Auszeichnung. Es ist eine.)'],
  a:[['Mit Edding?',7,'Maja zeigt dir die Stelle. Dein Name ist der einzige ohne Fragezeichen.',1],['Was für eine Liste?',-2,'Das kam zu schnell. Maja merkt es nicht. Foucault schon.']]}
 ]},
{art:'tasse',teller:['Eine Tasse, für zwei','Dieselbe Sorte Tasse, wieder zwei Löffel','Die Tasse mit dem Einhorn'],
 auftakt:'Anna und Arthur haben aus derselben Tasse getrunken. Aus Versehen, sagen beide. Achtmal.',
 schluss:'Du liegst wach. Über dir streiten zwei Leute. Dann streiten sie nicht mehr. Das ist lauter.',
 szenen:[
 {wer:'ul',wenn:{heute:1},z:['1981 hatten wir auch mal einen im Haus. Klaus. Lieber Kerl, hat jeden Tag gekocht.','Drei Jahre später kam raus, für wen. Drei Tage haben wir geredet, ohne Kekse. Jemensch hat in eine Kerze gebissen. Gulasch hat hier nie wieder wer gemacht.','(Sie sieht die Tasse an, nicht dich. In deinem Bericht steht: „{satz}“)'],
  a:[['Was ist aus ihm geworden?',7,'Er schreibt jedes Jahr zu Weihnachten. Ulla antwortet nie. Sie hat alle Karten aufgehoben.',1],['Vielleicht musste er',-3,'„Müssen“, sagt Ulla und zündet sich eine an, „muss mensch aufs Klo.“']]},
 {wer:'an',wenn:{heute:1},z:['Arthur ist so was von verlogen. Der spült seine Tasse immer dreimal. Ich hab mitgezählt.','Ich wünschte, er wär mal einen Tag nicht da. Dann müsste ich nicht ständig wissen, wo er ist.','(Sie trocknet seine Tasse ab, sehr gründlich. In deinem Bericht steht: „{satz}“)'],
  a:[['Magst du ihn?',8,'„Als FEIND!“, sagt Anna und lässt die Tasse nicht los.',1],['Ich behalte ihn im Auge',2,'Anna sagt danke und will alles wissen. Auch, was er anhatte.']]},
 {wer:'ar',wenn:{heute:1},z:['Ich habe eine ideologiekritische Frage. Sie lacht. Über meine Witze. Was bezweckt sie damit?','In Kapitel zwei komme ich selbst nicht gut weg. Ich habe es trotzdem dringelassen. Das nennt sich Redlichkeit.','(Er reicht dir einen Teller und merkt nicht, dass es ein Buch ist. In deinem Bericht steht: „{satz}“)'],
  a:[['Vielleicht findet sie dich lustig',8,'Arthur muss sich setzen. Dafür gibt es bei Adorno keine Stelle.',1],['Lies mir Kapitel zwei vor',3,'Er liest. Das ist keine Kritik. Das ist ein Liebesbrief mit Fußnoten.']]},
 {wer:'ma',z:['Merkst du auch, dass Anna und Arthur immer gleichzeitig Tee wollen?','Ich wundere mich nicht mehr, was Leute voreinander verstecken. Meistens ist es was Liebes.','(Sie lässt den Satz hängen wie ein Geschirrtuch, das noch jemensch braucht.)'],
  a:[['Und wenn es nichts Liebes ist?',6,'Dann ist es meistens Angst, sagt Maja. Die kriegt mensch auch raus, aber nicht bei dreißig Grad.',1],['Ich versteck nichts',-3,'„Hab ich auch nicht gesagt“, sagt Maja.']]}
 ]},
{art:'glas',teller:['Glas 12 von 90, Limo','Glas 47 von 90, etwas mit Schirmchen','Glas 90 von 90, da schwimmt Dieters Stift'],
 auftakt:'Nach der Party stehen neunzig Gläser in der Küche. Zum Glück helfen alle mit, sagen sie, und gehen ins Bett.',
 schluss:'Du liegst wach. In deinen Ohren pfeift es. Es ist der Refrain. Auf dem Balkon zählt Thorsten Dieters Widersprüche auf, chronologisch ab 1973. Er klingt dabei sehr zärtlich.',
 szenen:[
 {wer:'us',wenn:{heute:1},z:['War es zu laut? Ich hab vergessen, dich zu fragen, und jetzt denk ich seit drei Stunden daran.','Weißt du, warum ich immer frage? Mich hat früher nie jemensch gefragt. Irgendwer muss ja mal anfangen.','(Er fragt, ob er dir ein Glas abnehmen darf. In deinem Bericht steht: „{satz}“)'],
  a:[['Ja, darfst du',8,'Ihr spült neunzig Gläser. Er fragt bei jedem. Ab dem dreißigsten ist es richtig schön.',1],['War laut, ja',3,'Usagi schreibt es sich auf. Beim nächsten Mal will er es besser machen, also lauter.']]},
 {wer:'do',wenn:{heute:1},z:['Ich war nur wegen der Analyse da. Vier Stunden, erste Reihe. Die Ohrstöpsel mit dem Bandnamen hab ich geschenkt bekommen.','Weißt du, was das Anstrengende ist, wenn mensch überall was sieht? Da ist ja wirklich überall was.','(Sie hält ein Glas gegen das Licht und danach dich. In deinem Bericht steht: „{satz}“)'],
  a:[['Und was siehst du bei mir?',8,'Dörte sieht lange hin. „Müde“, sagt sie. Es ist ihre kürzeste Analyse.',1],['Das ist nur ein Glas',1,'Das sagen sie alle, sagt Dörte.']]},
 {wer:'di',wenn:{heute:1},z:['Ich hab getanzt. Das bleibt unter uns. Die Mehrheit von mir war dagegen.','1973 hab ich auch mal getanzt, auf dem Parteitag. Danach war ich kein Delegierter mehr.','(Er summt. Es ist der Refrain. In deinem Bericht steht: „{satz}“)'],
  a:[['Mit wem hast du 1973 getanzt?',8,'Dieter sagt einen Namen. Es ist der erste, den er nicht abhakt.',1],['Bleibt unter uns',4,'Dieter glaubt dir. Das hat er seit 1973 nicht mehr gemacht.']]},
 {wer:'th',z:['Ist dir aufgefallen, dass du beim Refrain mitgesungen hast? Zweite Stimme. Sauber.','Woher kennst du eigentlich den Text? Das war die Uraufführung.','(Das ist keine Fangfrage. Thorsten stellt nie Fangfragen. Das macht sie so gefährlich.)'],
  a:[['Ich hab bei der Probe gelauscht',6,'„Durch die Klotür?“, fragt Thorsten. „Ja“, sagst du. Es ist das Ehrlichste seit Tagen.',1],['Ich sing halt gern',3,'Thorsten hat dazu keine Frage. Er singt die dritte Stimme.']]}
 ]},
{art:'nass',teller:['Linsen. K. trocknet ab.','Rührei. K. trocknet wieder ab.','Irgendwas. K. lässt sich nicht aufhalten.'],
 auftakt:'Kollege K. hilft beim Abtrocknen. Sein Geschirrtuch ist schmutziger als die Teller.',
 schluss:'Du liegst wach. Nebenan liegt K. auch wach. Ihr klopft beide einmal an die Wand. Dienstlich.',
 szenen:[
 {wer:'ul',wenn:{heute:1},z:['Zwei mit derselben Sonnenbrille. Kommt ihr aus einem Nest?','Klaus hatte auch so eine, 1981. Er war angeblich lichtempfindlich. Im November.','(Sie lacht nicht. Sie sieht nur nach, ob du es tust. In deinem Bericht steht: „{satz}“)'],
  a:[['Ich nehm sie mal ab',9,'Du hast braune Augen. Das stand nirgends in der Akte.',1],['Lichtempfindlich, ja',-3,'„Ach“, sagt Ulla.']]},
 {wer:'ma',wenn:{heute:1},z:['Ich hab K. gefragt, wie er heißt. Er hat auf einen Zettel geguckt und „Micha“ gesagt.','Ich glaub, der braucht Hilfe. Ich hab ihm das Gästebett bezogen.','(Sie stellt K. eine eigene Tasse hin. In deinem Bericht steht: „{satz}“)'],
  a:[['Das ist lieb von dir',8,'„Wieso?“, fragt Maja. „Das haben wir bei dir doch auch so gemacht.“',1],['Pass auf mit dem',3,'Maja sagt, sie passe auf alle auf. Das sei ja gerade der Trick.']]},
 {wer:'th',wenn:{heute:1},z:['Kurze Frage: Wenn zwei Leute dasselbe verschweigen, ist das noch ein Geheimnis oder schon eine Gruppe?','K. hat mir heute vierzig Minuten lang nicht geantwortet. Es war ein gutes Gespräch.','(Er sieht von dir zu K. und wieder zurück. In deinem Bericht steht: „{satz}“)'],
  a:[['Eine Gruppe, glaub ich',8,'Thorsten nimmt euch beide in den Arm. Ihr werdet steif wie zwei Bretter. Das ist die Ausbildung.',1],['Welches Geheimnis?',0,'„Eben“, sagt Thorsten.']]},
 {wer:'us',wenn:{heute:1},z:['Dein Bruder fragt auch immer, bevor er was macht. Das ist schön.','Er hat gefragt, ob er Fragen stellen darf. Da hab ich zum ersten Mal verstanden, wie das für andere ist.','(Er schenkt K. ein Paar Ohrstöpsel. In deinem Bericht steht: „{satz}“)'],
  a:[['Das ist nicht mein Bruder',7,'„Okay“, sagt Usagi. „Möchtest du, dass er es wird?“',1],['Ja, mein Bruder',1,'Jetzt habt ihr eine gemeinsame Kindheit. K. schreibt mit, damit er sie sich merkt.']]},
 {wer:'kk',z:['Ich soll aufschreiben, ob Sie noch einer von uns sind.','Ich denk da schon den ganzen Tag drüber nach. Hier fragt einen das keiner. Hier fragen sie, ob man Hunger hat.','Sagen Sie mal, wo haben Sie eigentlich den Lappen her? Der ist ja unglaublich.'],
  a:[['Den muss mensch sich verdienen',7,'K. trocknet bis drei Uhr früh ab. Sein Prüfbericht besteht aus einem Wort: „Kuchen“.',1],['Dienstgeheimnis',2,'K. nickt ernst. Er schreibt „Lappen“ und unterstreicht es zweimal.']]}
 ]},
{art:'licht',teller:['Vermutlich ein Teller','Ein Teller, glaubst du','Hoffentlich ein Teller'],
 auftakt:'Der Strom ist weg. Die Behörde sagt, sie war das nicht. Du spülst im Schein einer Taschenlampe.',
 schluss:'Du liegst wach. Über dem Stuhl hängt deine Jacke. Es raschelt. Du hältst das für einen Traum mit Schnurrhaaren.',
 szenen:[
 {wer:'jo',wenn:{heute:1},z:['Im Dunkeln sind wir alle nur Stimmen. Das hätte Derrida gefallen. Oder ihn wahnsinnig gemacht.','Alle suchen den Spitzel. Weißt du, was daran fies ist? Seitdem benehmen sich alle, als wären sie einer.','(Er hält sein Buch verkehrt herum. In deinem Bericht steht: „{satz}“)'],
  a:[['Und wenn er keiner mehr sein will?',9,'Es ist dunkel. Jonas sagt lange nichts. Dann sagt er: „Dann soll er mal Licht machen.“',1],['Vielleicht gibt es gar keinen',0,'„Das wär das Schlimmste“, sagt Jonas. „Dann hätten wir das ganz allein geschafft.“']]},
 {wer:'wi',wenn:{heute:1},z:['Ich brauch kein Licht. Ich kenn hier jede Treppe und jede Ausrede.','Mein Mann selig hat immer gesagt: Erika, du weißt ja doch alles. Ja, hab ich gesagt, und dann hab ich Kartoffeln aufgesetzt.','(Sie gibt dir eine Kerze. Im Dunkeln hat sie sofort deine Hand gefunden. In deinem Bericht steht: „{satz}“)'],
  a:[['Seit wann wissen Sie es?',9,'„Was denn, Junge?“, sagt sie. Und dann: „Seit dem Käsekuchen.“',1],['Danke für die Kerze',4,'„Dafür sind sie ja da“, sagt sie, und ihr redet beide nicht von der Kerze.']]},
 {wer:'do',wenn:{heute:1},z:['Ich hab alle Handschriften im Haus verglichen. Einkaufszettel, Putzplan, Klotür.','Eine ist anders. Da steht jeder Buchstabe stramm. So schreibt niemensch freiwillig.','(Sie bläst dir das Streichholz aus. Aus Versehen. In deinem Bericht steht: „{satz}“)'],
  a:[['Vielleicht hat er es nie anders gelernt',9,'„Dann soll er üben“, sagt Dörte und legt dir einen Stift hin. Einen weichen.',1],['Wem gehört die denn?',-2,'„Das frag ich dich“, sagt Dörte. „Du leitest doch den Ausschuss.“']]},
 {wer:'an',wenn:{heute:1},z:['Arthur war es nicht. Ich war die ganze Nacht bei ihm. Ich hab ihn OBSERVIERT.','Er schnarcht übrigens. Das steht in keinem seiner Texte.','(Hinter ihr im Dunkeln steht Arthur. Sie merkt es nicht. In deinem Bericht steht: „{satz}“)'],
  a:[['(Nichts sagen)',7,'Arthur legt den Finger an die Lippen. Du nickst. Zum ersten Mal deckst du jemenschen.',1],['Er steht hinter dir',4,'Es scheppert. Zwei Teller, ein Kuss, keine Verletzten.']]},
 {wer:'ma',z:['Seit es den Ausschuss gibt, redet hier niemensch mehr miteinander. Nur noch übereinander.','Ich hab heute überlegt, ob ich meine Tür abschließe. Zum ersten Mal. Hier.','(Sie leuchtet dir aus Versehen ins Gesicht. Ihr seht beide weg.)'],
  a:[['Schließ nicht ab',8,'„Okay“, sagt Maja. Sie fragt nicht, woher du das so genau weißt.',1],['Sicher ist sicher',-4,'In dieser Nacht klickt es elfmal im Flur. Du hast mitgezählt. Es ist dein Beruf.']]}
 ]},
{art:'eigener',teller:['Dein Teller','Dein Teller. Er ist sauber.','Dein Teller. Er ist immer noch sauber.'],
 auftakt:'Alles ist schon abgewaschen. Auf dem Gitter steht nur noch dein Teller. Den haben sie dir übrig gelassen.',
 schluss:'Du liegst wach. Im Flur sagt jemensch leise: „Lasst ihn schlafen.“',
 szenen:[
 {wer:'ma',wenn:{gestanden:1},z:['Komisch. Die Akte ist seit heute Mittag besser geworden.','Da hat wer Sachen zurückgenommen. Ich wusste gar nicht, dass das geht, bei einer Akte.','(Alle tun so, als hätten sie keine Ahnung, wer das war. Sie machen das furchtbar schlecht.)'],
  a:[['Maja, ich muss dir was sagen',8,'„Morgen“, sagt Maja. „Morgen ist Plenum. Da hören alle zu. Sogar Thorsten.“',1],['(Weiterspülen)',3,'Du spülst einen sauberen Teller. Maja trocknet ihn ab. Er war auch schon trocken.']]},
 {wer:'th',z:['Ich hab eine Frage. Ich stell sie aber nicht.','Ich glaub nämlich, ich kenn die Antwort. Das ist ganz neu für mich. Es fühlt sich nicht gut an.','(Er stellt dir deinen Teller hin und geht zur Tür. Thorsten. Ohne Rückfrage.)'],
  a:[['Thorsten, warte',5,'Er bleibt stehen. Du sagst nichts. Er nickt, als hättest du es wenigstens versucht.',1],['(Nichts sagen)',-4,'Der Teller ist sauber. Das ist er seit zwanzig Minuten.']]}
 ]},
{art:'akte',teller:['Ein Teller vom Plenum','Noch ein Teller vom Plenum','Die Akte. Tinte, wasserlöslich.'],
 auftakt:'Nebenan tagt das Plenum. Du spülst und hörst durch die Durchreiche alles mit. Zum ersten Mal schreibst du nichts auf.',
 frage:'Es wird still. Alle sehen durch die Durchreiche zu dir. Du hast noch Schaum an den Händen.',
 schluss:'',knopf:'Und dann',
 szenen:[
 {wer:'th',z:['Nur eine kurze Verständnisfrage, bevor wir anfangen: Was meinen wir eigentlich mit „anfangen“?',['di','Ich stelle fest, dass hier einer fehlt. Der mit der guten Handschrift.'],['pu','WER MACHT DAS KLO?']],
  a:[['Ich. Und ich bin Polizist. Darf ich bleiben?',0,'Niemensch sagt etwas. Nicht einmal Thorsten.'],['(Den Lappen aufhängen und gehen)',0,'Im Keller riecht es nach Kartoffeln. Draußen läuft schon der Motor.']]}
 ]}
];
const TELLER=['Linsen, schon länger','Tomatensoße, antiautoritär','Haferschleim, in Selbstverwaltung','Kartoffelbrei von Dienstag','Rote Bete, sehr entschlossen','Currysoße, seit dem letzten Plenum','Erbsensuppe, angetrocknet im Widerstand','Spinat, ungeklärte Zuständigkeit','Käsekuchen, nur Krümel, Ermittlungen laufen'];

/* ---------- Sätze, die das Spiel selbst sagt ---------- */
const SAGT={
still:'Was du nicht sagst:',genug:'Keine Fragen mehr',
voll:'Schlimmer geht es nicht. Und zurück auch nicht, das ist der Durchschlag.',
tipp:'Tipp auf ein unterstrichenes Wort. Jedes Mal klingt es amtlicher.',
tipp2:'Jetzt abstempeln oder ins Katzenklo damit. Wischen geht auch.',
hand:'Deine Hand macht das nicht mit. Sie hat neulich mit {n} gespült.',
fremd:{5:'Da unten liegt schon ein Zettel. Das ist nicht deine Handschrift.',8:'Foucault sitzt auf einem ganzen Stapel. So viele hast du nie reingeworfen.',11:'Ganz unten liegt ein Vordruck vom Landesamt. Komisch.'},
abgetrocknet:'K. hat abgetrocknet.',
letzter:'Der letzte Satz. Diesmal musst du nichts daran ändern.',
katze:['Foucault hat es gesehen.','Foucault schiebt etwas Streu drüber. Oder drunter.','Foucault prüft den Zettel. Er hebt ihn auf, für später.','Das Katzenklo ist jetzt eine Gegenakte.'],
lage:[[15,'Die Behörde vergisst dich gerade.'],[35,'Die Akte ist dünn.'],[65,'Die Behörde ist zufrieden.'],[85,'Behrens hat sich nach der Adresse erkundigt.'],[100,'Behrens zieht schon die Stiefel an.']],
drueber:'So steht Behrens morgen vor der Tür.',
drunter:'So hat dich die Behörde morgen früh vergessen.',
/* ab Tag 9 zählt die Dicke nicht mehr */
spaet:{9:'Die Akte liegt auf dem Küchentisch.',10:'Die Akte ist zu Ende geschrieben.'},
/* Wer auf dem Startbild an die Klotür klopft: [beim wievielten Mal]. Beim letzten kommt Klopapier unter der Tür durch. neujahr gilt am 31. Dezember und am 1. Januar. */
klopf:{3:'„Besetzt!“',4:'„Immer noch besetzt!“',5:'„Thorsten, bist du das?“',6:'„Ja, das ist politisch gemeint!“',7:'„Hier. Mehr hab ich nicht.“'},
neujahr:'„Besetzt! Und ein frohes neues Jahr!“',/* Ein Zettel am ersten Morgen, von Micha an dich. Kommt nur, wenn mensch in „Plenum: das Spiel“ im selben Browser über ihn entschieden hat. */
ausPlenum:{
raus:['An der Klotür klebt ein Zettel, in deiner eigenen Handschrift:','„In der anderen Nacht hast du mich rausgeworfen. Heute bist du ich. Diesmal vielleicht nett sein? Micha“'],
bleibt:['An der Klotür klebt ein Zettel, in deiner eigenen Handschrift:','„In der anderen Nacht durfte ich bleiben. Jetzt zeig mal, wie ich das verdient habe. Micha“']},
klopapier:['Nur für den','Dienstgebrauch'],
tuer:['Kurze Frage:','S. 9!','MIETE?','nein'],
heim:[[25,'zu Besuch'],[45,'auf Probe'],[70,'gehört dazu'],[101,'daheim']],
stufen:['unbescholten','auffällig','Gefährder'],
bilanz:['Gefährder vorgefunden','Gefährder hergestellt'],
/* Warum das Haus Nein sagt */
woran:'Woran es lag',
gruende:{gefaehrder:'Mehr als eine Person ist wegen dir Gefährder geworden.',gestanden:'Du hast nicht alle Sätze zurückgenommen, als sie auf dem Küchentisch lagen.',verraten:'Im Ausschuss hast du {n} beschuldigt.',heim:'Ihr kennt euch noch nicht gut genug.',gekuendigt:'Dein letzter Bericht war keine Kündigung. Die Wahrheit hätte gereicht.'},
zu:'Noch unter Verschluss'
};

/* ---------- Enden ---------- */
/* Die Karte zum Teilen. tag: je Tag ein Kästchen, von ruhig bis brenzlig. unklar steht bei Tagen aus alten Spielständen.
   ende ist die Schwärzung, für Tage, die es nicht mehr gab, und für den Ausgang. Mit Adresse muss alles unter 300 Zeichen bleiben, mehr nimmt Bluesky nicht. */
const KARTE={
kopf:'VERDECKT 📁 {n}',tag:['🟩','🟨','🟥'],unklar:'⬜',lesung:'📖',letzter:'✍️',ende:'⬛',
zahlen:['🚨 {n} Gefährder hergestellt','🐈‍⬛ {n} Zettel im Katzenklo','🧽 {n} Teller gespült'],
ausgang:'Ausgang: ',adresse:'https://kolkrabeofdoom.github.io/Verdeckt---ein-Plenum-Game/',
/* Dasselbe als Bild. zu ist der Stempel, solange der Ausgang geheim ist, gueltig steht für jedes Ende hinter „Gültig bis“ */
ausweis:{kopf:'DIENSTAUSWEIS',amt:'Referat 7b, Stimmung im Objekt',
zeilen:['Name','Dienstgrad','Hergestellt','Abgespült','Im Katzenklo'],name:'Micha (Name geändert)',zahlen:['{n} Gefährder','{n} Teller','{n} Zettel'],
bis:'Gültig bis',fuss:'Nicht im Klo liegen lassen.',zu:'Geschwärzt',
gueltig:{abzug:'Montag, Gartenverein',behrens:'das Boot kommt',selbst:'er sich selbst findet',befoerdert:'zur Pension',manifest:'zur zweiten Auflage',raus:'zur Haustür',bleib:'heute früh um sechs',geheim:'alle auffliegen'}}
};
const ENDEN={
abzug:{n:'Abgezogen',wer:'mi',c:'#8ccdf2',t:['Deine Akte war zu dünn. Ein Haus, über das nichts zu sagen ist, gibt es für die Behörde nicht. Ab Montag observierst du den Kleingartenverein Morgentau e. V. Dort soll jemensch laut über eine Hecke nachgedacht haben.','Der gute Lappen hängt noch am Haken. Niemensch benutzt ihn. Sie glauben, du kommst wieder.']},
behrens:{n:'Großeinsatz',wer:'be',c:'#ffffff',t:['Deine Akte war so dick, dass Behrens mit drei Hundertschaften, einem Hubschrauber und einem Boot kommt. Das Haus liegt nicht am Wasser. Sichergestellt werden ein Schal, eine Gurke und vorläufig der Hund.','Du stehst mit erhobenen Händen zwischen den anderen. „Keine Angst, Kleiner“, flüstert Ulla. „Das erste Mal ist immer komisch.“']},
selbst:{n:'Selbstanzeige',wer:'mi',c:'#b6e35a',t:['Du hast so gründlich über den Kollegen M. berichtet, dass die Behörde ihn jetzt sucht. Sie bittet dich um Mithilfe, du kennst ihn ja am besten.','Das Fahndungsfoto hängt in der Küche. Jonas findet, der sehe dir ähnlich. Thorsten findet, der sehe netter aus.']},
befoerdert:{n:'Befördert',wer:'mi',c:'#cfe3da',t:['Das Haus ist leer, dein Bericht ist tadellos. Du bekommst ein Büro mit Fenster, einen Stuhl mit Armlehnen und ein Klo, das jemensch anderes putzt.','In deiner Jacke steckt ein Schal. In der Inventarliste steht er als „Textil, Herkunft unbekannt“. Es ist kalt im Büro. Das schreibst du nicht auf.']},
manifest:{n:'Das Manifest',wer:'jo',c:'#ff8fb6',t:['Das Haus hat deine Akte gelesen und ist begeistert. So entschlossen hat es noch niemensch beschrieben. Das Plenum nimmt sie als Programm an, einstimmig, mit einer Rückfrage.','Ab Montag wird nach Akte gelebt. Ulla rüstet auf, der Käsekuchen ist jetzt eine Substanz, und Thorsten stellt die Systemfrage. Die Behörde hat in allem recht behalten. Jonas sagt, genau davor habe er gewarnt. Dann unterschreibt er.']},
raus:{n:'Raus',wer:'ul',c:'#8ccdf2',t:['„Raus“, sagt Ulla. Sie sagt es leise, das ist schlimmer. Niemensch schreit. Thorsten hält dir die Tür auf und fragt nichts.','Den guten Lappen lässt du da. Auf der Straße merkst du, dass dir jemensch einen Schal in die Tasche gesteckt hat. Um sechs kommt die Räumung. Du stehst auf der falschen Seite und frierst, aber nicht am Hals.']},
bleib:{n:'Bleib',wer:'mi',c:'#b6e35a',t:['Es wird abgestimmt, und es dauert drei Stunden. Alle, über die du geschrieben hast, lesen ihren Satz vor. Erst den falschen, dann den richtigen. Du musst zuhören. Das ist der teure Teil.','Dann sagt Maja: „Er bleibt. Klodienst, im Wechsel mit allen.“ Das ist der schöne Teil. Um sechs klopft Behrens. Du machst auf, den Lappen in der Hand. „Besetzt“, sagst du.','Am Nachmittag schreibt Ulla zum ersten Mal an Klaus zurück. Auf der Karte steht nur: „Wie ging das Gulasch?“']},
geheim:{n:'Alle verdeckt',wer:'hu',c:'#ffa04d',t:['Du sagst es. Da kippt Foucault das Katzenklo um. Auf dem Küchenboden liegen deine Zettel. Und andere. Sieben Handschriften, alle sehr ordentlich.','Ulla ist vom Landesamt. Jonas ist vom Bundesamt, seit drei Jahren, deshalb Seite neun. Maja schreibt fürs Finanzamt, Dieter für einen Verfassungsschutz, Lea für einen anderen. Thorsten arbeitet für eine Stelle, die ihm das nie erklärt hat. Frau Wischnewski ist vom Militär und eigentlich längst in Rente. Außer dir hat niemensch je etwas abgeschickt. Echt war nur der Hund.','Um sechs kommt die Räumung. Ihr seid alle noch im Dienst und fordert geschlossen Verstärkung an, gegen Behrens. Das Haus bleibt besetzt, jetzt mit Pensionsanspruch.']}
};
/* Zum Abschied gibt es ein Dienstzeugnis: [bis zu welchem Wert, Satz] */
const ZEUGNIS={
akte:[[35,'Herr M. hat sich stets kurzgefasst. Wir haben uns bemüht, etwas hineinzulesen.'],[65,'Die Berichte von Herrn M. entsprachen im Großen und Ganzen unseren Befürchtungen.'],[100,'Die Berichte von Herrn M. haben unsere Befürchtungen in jeder Hinsicht übertroffen.']],
heim:[[35,'Sein Verhältnis zu den Zielpersonen war stets korrekt.'],[60,'Sein Verhältnis zu den Zielpersonen war gesellig.'],[101,'Sein Verhältnis zu den Zielpersonen ist herzlich. Das wird noch ein Problem.']],
ruegen:['Vorschriften hat er befolgt. Das macht uns misstrauisch.','Eine Rüge nahm er schweigend entgegen.','Er erhielt mehrere Rügen und hat sie vermutlich gegessen.']
};
