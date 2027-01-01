'use strict';
/* Alles, was mensch lesen kann. Für neue Zettel, Szenen und Enden reicht diese Datei, gerechnet wird in regeln.js.

   Sprache: Hier heißt es mensch, jemensch und niemensch. Nur die Behörde und Behrens reden wie früher.
   Die Behörde spricht in der Dienstpost und auf den Zetteln ab der zweiten Wortstufe. */

/* ---------- Leute: n Name, k Kürzel in der Akte, s Beschreibung, c Papierfarbe, a Augenhöhe im Bild (für den Balken) ----------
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
mi:{n:'Micha',k:'Kollege M.',s:'das bist du',c:'#b6e35a',a:0.27}
};

/* ---------- Wer an welchem Tag auf den Zetteln steht ---------- */
const TAGE=[
  {leute:['ul','th','jo','wi','hu'],klopft:'Es klopft. Thorsten: „Ist besetzt?“ Du sagst ja. Er fragt, ob du das politisch meinst.'},
  {leute:['le','th','ul','wi','mi'],klopft:'Es klopft. Jonas: „Brauchst du noch lange?“ Du raschelst mit dem Klopapier. Es klingt nach Arbeit.'},
  {leute:['jo','ul','hu','th','ma','mi'],klopft:'Es klopft. Maja: „Putzt du da schon wieder? Du bist ein Schatz.“ Du unterstreichst „Gefährder“.'}
];

/* ---------- Zettel ----------
   Name: Kürzel der Person, dann der Tag, dann b (Akte: auffällig) oder c (Akte: Gefährder).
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
mi3b:{g:5,t:'Micha beobachtet {0}. Er verhält sich {1}.',w:[['sich selbst','einen Kollegen','einen Doppelagenten'],['unsicher','verdächtig','genau so, wie es im Bericht stand']]}
};

/* ---------- Dienstvorschriften: eine neue pro Tag, die alten gelten weiter ----------
   p ist die Prüfung in regeln.js, kurz steht auf dem Klebezettel im Klo */
const VORSCHRIFTEN=[
  {p:'drei',kurz:'mindestens 3 Meldungen',t:'Jeder Bericht enthält mindestens drei Meldungen. Passiert weniger, ist genau das verdächtig.',
    ruege:'Ihr Bericht enthielt weniger als drei Meldungen. In einem Haus dieser Größe ist so viel Ruhe ein Geständnis.'},
  {p:'woerter',kurz:'verboten: gemütlich, lecker, nett, schön',t:'Die Wörter „gemütlich“, „lecker“, „nett“ und „schön“ haben in einem Bericht nichts verloren. Sie sind nicht im Urlaub.',
    ruege:'Ihr Bericht enthielt ein verbotenes Wort. Zwei Kollegen haben beim Lesen gelächelt und wurden versetzt.'},
  {p:'fuehrung',kurz:'Rädelsführer benennen',t:'Wir brauchen bis heute Abend einen Rädelsführer. Die Gruppe behauptet, sie habe keinen. Das sagen alle, die einen haben.',
    ruege:'Sie haben keinen Rädelsführer benannt. Das hatten wir befürchtet. Er ist also schon untergetaucht.'}
];

/* ---------- Dienstpost ---------- */
const POST={
  kopf:'Referat 7b, Stimmung im Objekt',
  fuss:'i. A. (unleserlich)',
  vermerk:'Nur für den Dienstgebrauch. Nach dem Lesen aufessen.',
  knopf:['Lesen und aufessen','Aufessen, mit Senf','Aufessen. Schmeckt nach Kantine.'],
  /* Was du erlebst, bevor du den Brief aufmachst */
  lage:[
    'Seit gestern wohnst du im besetzten Haus. Nur ein Raum lässt sich abschließen: das Klo. Hier schreibst du deine Berichte. Hinterher putzt du es, irgendwie musst du ja erklären, was du eine Stunde lang gemacht hast.',
    'Der Brief steckt in der Klopapierrolle. Die Behörde nennt das einen toten Briefkasten. Ulla nennt es „wieder leer“.',
    'Der Brief lag unter Foucault. Foucault ist erst aufgestanden, als du bitte gesagt hast.'],
  /* Der erste Brief */
  anfang:['Herr M.,','Sie sind drin. Glückwunsch. In zwölf Dienstjahren haben Sie sich nie beschwert, deshalb wohnen Sie ab sofort in einem besetzten Haus.','Wir wissen, dass dort etwas geplant wird. Was, erfahren wir aus Ihrem Bericht. Fassen Sie sich kurz, aber belastend.'],
  /* Urteil über den letzten Bericht, je nachdem, wie schwer er war */
  duenn:'Ihr Bericht war dünn. Ein Kollege hielt ihn für einen Notizzettel und hat seinen Einkauf draufgeschrieben.',
  mittel:'Ihr Bericht liegt vor. Er wurde sogar gelesen, das ist bei uns nicht üblich.',
  dick:'Ihr Bericht war hervorragend. Der Minister hat beim Abendessen daraus vorgelesen. Seine Kinder schlafen jetzt bei der Oma.',
  /* Die Behörde zählt das Papier */
  fehlt:['Laut Materialausgabe fehlt ein Zettel. Bitte sehen Sie in Ihrer Jacke nach.','Laut Materialausgabe fehlen {n} Zettel. Papier verschwindet nicht von allein. Wir müssen es wissen, wir sind eine Behörde.'],
  schwund:['','Über Nacht ist die Akte dünner geworden. Es gab Kuchen im Referat, da bleibt einiges liegen.','Über Nacht ist die Akte dünner geworden. Jemand hat damit ein Fenster offen gehalten.'],
  massnahmen:'Maßnahmen',neu:'Neue Vorschrift'
};

/* Was aus den Leuten wird, sobald die Akte es sagt: [auffällig, Gefährder] */
const MASSNAHMEN={
ul:['Bei U. wurden zwei Stricknadeln sichergestellt, Stärke 4. Sie fragte, ob wir auch Stärke 8 brauchen. Das gilt als Drohung.','U. ist ab heute Gefährder. Beim Hausbesuch hat sie den Kollegen Maß genommen. Wofür, wollte sie nicht sagen.'],
th:['T. wurde elf Stunden lang vernommen. Die Fragen stellte überwiegend T. Zwei Kollegen sind krankgeschrieben, einer studiert jetzt Philosophie.','T. ist ab heute Gefährder. Er bat um eine Definition. Wir arbeiten daran, er hat schon Anmerkungen.'],
jo:['Das Buch von J. wurde beschlagnahmt und wird ausgewertet. Der Kollege ist auf Seite neun.','J. ist ab heute Gefährder. Er bestreitet das. Er bestreitet auch „ist“ und „heute“.'],
ma:['Die Liste von M. liegt uns vor. Wir haben uns eingetragen. Wir sind nach T. dran, also 2031.','M. ist ab heute Gefährder. Sie hat geseufzt. Das Seufzen liegt als Tondatei vor.'],
le:['Die Kachel von L. wurde ausgedruckt, gelocht und im Flur aufgehängt. Niemand versteht sie. Alle bleiben davor stehen.','L. ist ab heute Gefährder. Sie hat es gepostet. Das Referat hat versehentlich ein Herz vergeben.'],
wi:['Der Kuchen von Frau W. ging ins Labor. Er ist dort nicht mehr vollständig. Wir brauchen eine zweite Probe, möglichst mit Kirschen.','Frau W., 78, ist ab heute Gefährder. Sie hat gefragt, ob das auf die Rente angerechnet wird.'],
hu:['Gegen den Hund wurde Leinenzwang verhängt. Er hat die Leine gefressen. Es handelte sich um Staatseigentum.','Der Hund ist ab heute Gefährder. Das Formular hat er ebenfalls gefressen.'],
mi:['Uns ist ein gewisser Kollege M. aufgefallen. Bitte behalten Sie ihn im Auge. Er darf nichts davon merken.','']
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

/* ---------- Nächte ----------
   wer   spricht
   wenn  heute:1    steht im Bericht von heute mit mindestens zwei Zuspitzungen
         besuch:1   hatte heute Morgen Besuch von der Behörde
         weg:n      mindestens n Zettel liegen im Katzenklo
         irgendwer:1  irgendwer hat schon eine schlechte Akte
         ohne wenn passt es immer, das ist die Ersatzszene
   z     ein Satz je Teller. {satz} ist der Satz aus deinem Bericht, {weg} der erste weggeworfene Zettel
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
 {wer:'wi',wenn:{besuch:1},z:['Die haben meinen Käsekuchen beschlagnahmt. Den ganzen. Sie hatten eigene Gabeln dabei.','Einer war noch ganz jung. Der hat mich nach dem Rezept gefragt. Geflüstert hat er.','Geheimnisverrat, Jungchen, hab ich gesagt. Aber das hat bei euch ja Tradition.'],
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
 ]}
];
const TELLER=['Linsen, schon länger','Tomatensoße, antiautoritär','Haferschleim, in Selbstverwaltung','Kartoffelbrei von Dienstag','Rote Bete, sehr entschlossen','Currysoße, seit dem letzten Plenum','Erbsensuppe, angetrocknet im Widerstand','Spinat, ungeklärte Zuständigkeit','Käsekuchen, nur Krümel, Ermittlungen laufen'];

/* ---------- Sätze, die das Spiel selbst sagt ---------- */
const SAGT={
tipp:'Tipp auf ein unterstrichenes Wort. Jedes Mal klingt es amtlicher.',
tipp2:'Jetzt abstempeln oder ins Katzenklo damit. Wischen geht auch.',
hand:'Deine Hand macht das nicht mit. Sie hat neulich mit {n} gespült.',
katze:['Foucault hat es gesehen.','Foucault schiebt etwas Streu drüber. Oder drunter.','Foucault prüft den Zettel. Er hebt ihn auf, für später.','Das Katzenklo ist jetzt eine Gegenakte.'],
lage:[[15,'Die Behörde vergisst dich gerade.'],[35,'Die Akte ist dünn.'],[65,'Die Behörde ist zufrieden.'],[85,'Behrens hat sich nach der Adresse erkundigt.'],[100,'Behrens zieht schon die Stiefel an.']],
drueber:'So steht Behrens morgen vor der Tür.',
drunter:'So hat dich die Behörde morgen früh vergessen.',
tuer:['Kurze Frage:','S. 9!','MIETE?','nein'],
heim:[[25,'zu Besuch'],[45,'auf Probe'],[70,'gehört dazu'],[101,'daheim']],
stufen:['unbescholten','auffällig','Gefährder'],
bilanz:['Gefährder vorgefunden','Gefährder hergestellt']
};

/* ---------- Enden ---------- */
const ENDEN={
abzug:{n:'Abgezogen',wer:'mi',c:'#8ccdf2',t:['Deine Akte war zu dünn. Ein Haus, über das nichts zu sagen ist, gibt es für die Behörde nicht. Ab Montag observierst du den Kleingartenverein Morgentau e. V. Dort soll jemensch laut über eine Hecke nachgedacht haben.','Der gute Lappen hängt noch am Haken. Niemensch benutzt ihn. Sie glauben, du kommst wieder.']},
behrens:{n:'Großeinsatz',wer:'be',c:'#ffffff',t:['Deine Akte war so dick, dass Behrens mit drei Hundertschaften, einem Hubschrauber und einem Boot kommt. Das Haus liegt nicht am Wasser. Sichergestellt werden ein Schal, eine Gurke und vorläufig der Hund.','Du stehst mit erhobenen Händen zwischen den anderen. „Keine Angst, Kleiner“, flüstert Ulla. „Das erste Mal ist immer komisch.“']},
selbst:{n:'Selbstanzeige',wer:'mi',c:'#b6e35a',t:['Du hast so gründlich über den Kollegen M. berichtet, dass die Behörde ihn jetzt sucht. Sie bittet dich um Mithilfe, du kennst ihn ja am besten.','Das Fahndungsfoto hängt in der Küche. Jonas findet, der sehe dir ähnlich. Thorsten findet, der sehe netter aus.']},
zeugnis:{n:'Zwischenzeugnis',wer:'mi',c:'#ffe04a',t:['Drei Tage im Dienst, und noch stehen das Haus, die Behörde und das Geschirr. Tag vier bis zehn werden derzeit observiert.']}
};
/* Das Zeugnis setzt sich aus drei Tagen zusammen: [bis zu welchem Wert, Satz] */
const ZEUGNIS={
akte:[[35,'Herr M. hat sich stets kurzgefasst. Wir haben uns bemüht, etwas hineinzulesen.'],[65,'Die Berichte von Herrn M. entsprachen im Großen und Ganzen unseren Befürchtungen.'],[100,'Die Berichte von Herrn M. haben unsere Befürchtungen in jeder Hinsicht übertroffen.']],
heim:[[35,'Sein Verhältnis zu den Zielpersonen war stets korrekt.'],[60,'Sein Verhältnis zu den Zielpersonen war gesellig.'],[101,'Sein Verhältnis zu den Zielpersonen ist herzlich. Das wird noch ein Problem.']],
ruegen:['Vorschriften hat er befolgt. Das macht uns misstrauisch.','Eine Rüge nahm er schweigend entgegen.','Er erhielt mehrere Rügen und hat sie vermutlich gegessen.'],
/* Die zweite Beurteilung hängt am Kühlschrank */
haus:[[35,'Am Kühlschrank hängt ein Zettel: „Wer ist eigentlich der mit der Sonnenbrille? Spült gut.“'],[60,'Am Kühlschrank hängt ein Zettel: „Klo: Micha. Herd: Micha. Müll: Micha. Danke!!!“ Daneben ein Herz, von drei Leuten nachgezogen.'],[101,'Am Kühlschrank hängt ein Zettel: „Micha, setz dich auch mal hin.“ Du hast ihn eingesteckt. Nicht für die Akte.']]
};
