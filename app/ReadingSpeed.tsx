"use client";

import { useEffect, useMemo, useState } from "react";

const readingParagraphs = [
  "Am frühen Morgen lag das Dorf noch ganz still zwischen den grünen Hügeln. Auf den Dächern glitzerte der Tau, und aus den Schornsteinen stieg langsam der Rauch der ersten Frühstücksfeuer. Lina öffnete das Fenster und hörte einen Vogel, der auf dem alten Apfelbaum sang. Heute wollte sie ihren Großvater besuchen. Er wohnte am anderen Ende des Dorfes und hatte versprochen, ihr etwas Besonderes zu zeigen. Lina zog ihre Jacke an, packte einen Apfel in ihre Tasche und machte sich auf den Weg.",
  "Der Weg führte zuerst am kleinen Bach entlang. Das Wasser plätscherte über runde Steine und spiegelte den hellen Himmel. An einer flachen Stelle entdeckte Lina eine winzige Brücke aus Holz. Sie blieb stehen und beobachtete eine Ente mit drei kleinen Küken. Die Tiere schwammen dicht hintereinander, bis sie am Ufer zwischen den Schilfhalmen verschwanden. Lina musste lächeln. Sie mochte diese ruhigen Augenblicke, in denen es nichts zu erledigen gab und die Welt einfach ihren eigenen Weg nahm.",
  "Als sie den Marktplatz erreichte, war dort schon einiges los. Der Bäcker stellte Körbe mit frischen Brötchen vor seine Tür, und die Blumenhändlerin band einen bunten Strauß. Zwei Kinder halfen einem älteren Mann, seine Einkaufstasche auf den Wagen zu legen. Lina grüßte alle freundlich. Vor dem Brunnen blieb sie kurz stehen, denn dort saß eine Katze mit weißem Fell. Sie blinzelte in die Sonne und schien sich von niemandem stören zu lassen. Lina ging weiter und nahm sich vor, später noch einmal nach ihr zu sehen.",
  "Hinter dem Dorf begann ein schmaler Pfad durch eine Wiese. Das Gras reichte Lina fast bis zu den Knien, und zwischen den Halmen leuchteten gelbe Blumen. Ein leichter Wind bewegte die Blüten hin und her. Am Rand der Wiese stand ein Wegweiser aus dunklem Holz. Darauf waren ein Berg, ein Wald und ein kleiner Stern gemalt. Lina wusste, dass der Stern den Garten ihres Großvaters zeigte. Sie folgte dem Pfeil und hörte bald das vertraute Klopfen seines Hammers.",
  "Großvater Emil reparierte gerade ein Vogelhaus. Er trug eine grüne Schürze und hatte Sägespäne auf den Ärmeln. Als er Lina sah, legte er das Werkzeug beiseite und begrüßte sie mit einer Umarmung. Hinter dem Schuppen stand eine große Kiste, die mit einem Tuch bedeckt war. Emil erklärte, dass sie gemeinsam etwas bauen würden. Dafür brauchten sie Geduld, gute Ideen und ein wenig Geschick. Lina durfte das Tuch anheben. Darunter lagen Bretter, Schrauben, Pinsel und mehrere kleine Blumentöpfe.",
  "Zuerst sortierten sie das Holz nach Länge. Die langen Bretter legten sie auf die Werkbank, die kurzen kamen in einen Korb. Emil zeigte Lina, wie man mit einem Maßband sorgfältig misst und eine gerade Linie zeichnet. Danach durfte sie die Bretter mit Schleifpapier glätten. Das machte mehr Staub, als sie erwartet hatte. Doch nach und nach fühlten sich die Kanten weich an. Als alle Teile vorbereitet waren, setzten sie den Rahmen zusammen. Emil hielt die Bretter fest, während Lina die Schrauben vorsichtig eindrehte.",
  "Aus dem Rahmen wurde eine kleine Bank für den Garten. Sie war nicht besonders groß, aber stabil und schön anzusehen. Lina wählte eine helle blaue Farbe aus und malte die Sitzfläche sorgfältig an. Emil kümmerte sich um die Beine. Während die Farbe trocknete, pflanzten sie Kräuter in die Töpfe. Es gab Minze, Petersilie und einen kleinen Rosmarin. Emil erklärte, dass Pflanzen Licht, Wasser und Zeit brauchen. Man könne ihr Wachstum nicht einfach schneller machen, aber man könne ihnen gute Bedingungen geben.",
  "Am Nachmittag setzten sie die Bank unter den Apfelbaum. Von dort aus konnte man den ganzen Garten sehen. Bienen flogen zwischen den Blüten, und ein Schmetterling landete kurz auf einem Blatt. Lina stellte die Kräutertöpfe neben die Bank und goss vorsichtig Wasser hinein. Dann holte Emil zwei Becher mit Apfelsaft. Sie setzten sich nebeneinander und ruhten sich aus. Lina erzählte von der Ente am Bach und der weißen Katze auf dem Marktplatz. Emil hörte aufmerksam zu und stellte viele Fragen.",
  "Bevor Lina nach Hause ging, schenkte ihr Großvater einen kleinen Notizblock. Darin sollte sie besondere Beobachtungen sammeln: Dinge, die sie entdeckt hatte, Fragen, die ihr einfielen, und Ideen für neue Projekte. Lina schrieb gleich den ersten Satz hinein: Heute habe ich gelernt, dass etwas Schönes entstehen kann, wenn man Schritt für Schritt arbeitet. Sie steckte den Block in ihre Tasche und versprach, bald wiederzukommen. Der Garten sah im Abendlicht friedlich aus, und die blaue Bank leuchtete zwischen den grünen Blättern.",
  "Am nächsten Tag nahm Lina den Notizblock mit in die Schule. In der Pause zeigte sie ihren Freunden die Zeichnung der blauen Gartenbank. Einige wollten wissen, wie lange der Bau gedauert hatte und ob sie auch einmal mithelfen durften. Lina erzählte vom Messen, Schleifen und Streichen. Ihre Freundin Nora schlug vor, gemeinsam ein kleines Insektenhotel zu bauen. Dafür könnten sie leere Dosen, dünne Äste und Schilf verwenden. Die Kinder fragten ihre Lehrerin, ob das eine gute Idee sei. Sie fand den Vorschlag prima und versprach, passende Materialien zu besorgen.",
  "Am Ende der Woche traf sich die kleine Gruppe im Schulgarten. Sie räumten zuerst eine freie Ecke auf und legten die Materialien auf einen Tisch. Nora sortierte die Äste, während Lina die Dosen mit Papier umwickelte. Ein Junge aus der Klasse brachte Schilfhalme mit. Gemeinsam füllten sie die Behälter und befestigten sie in einem stabilen Holzrahmen. Die Arbeit dauerte länger als gedacht, doch niemand wurde ungeduldig. Als sie fertig waren, stellten sie das Insektenhotel an einen sonnigen, windgeschützten Platz. Nun wollten alle beobachten, welche Tiere dort einziehen würden.",
  "Auf dem Rückweg wurde der Himmel langsam orange. Am Bach waren die Enten wieder zu sehen, diesmal ruhten sie am Ufer. Auf dem Marktplatz schloss der Bäcker gerade seinen Laden. Die Katze lag noch immer am Brunnen, hatte aber den Platz gewechselt und saß nun auf einer warmen Steinplatte. Lina blieb kurz stehen und winkte ihr zu. Zu Hause erzählte sie ihrer Familie von der neuen Bank und dem Notizblock. Noch vor dem Abendessen schrieb sie eine zweite Beobachtung auf: Ein guter Tag muss nicht laut oder aufregend sein. Manchmal reicht es, aufmerksam durch die Welt zu gehen."
];

const additionalTexts = [
  {
    "title": "Das Geheimnis des Leuchtturms",
    "paragraphs": [
      "An der Nordküste lag das kleine Dorf Windhafen. Die Häuser standen dicht beieinander, und ihre Dächer waren vom Salz der Seeluft grau geworden. Am Ende des Hafens ragte ein alter Leuchtturm auf einem Felsen in den Himmel. Sein Licht war schon von weitem zu sehen, wenn Fischer am Abend nach Hause kamen. Mara wohnte mit ihrer Mutter in einem Haus nahe dem Strand. Sie liebte das Meer, besonders an Tagen, an denen der Wind die Wellen gegen die Mole trieb. Oft saß sie dann auf einer Bank und stellte sich vor, welche Geschichten die Schiffe erzählen könnten.",
      "Der Leuchtturm war seit vielen Jahren nicht mehr bewohnt. Eine moderne Anlage auf der anderen Seite der Bucht hatte seine Aufgabe übernommen. Trotzdem kümmerte sich Maras Großonkel Hannes um das alte Gebäude. Er war früher Leuchtturmwärter gewesen und kannte jede Treppenstufe. An einem regnerischen Nachmittag fragte Mara ihn, ob sie den Turm einmal von innen sehen dürfe. Hannes lächelte und holte einen großen Schlüssel aus einer Schublade. „Aber pass auf“, sagte er. „Dort oben gibt es mehr zu entdecken als nur eine Aussicht.“",
      "Gemeinsam gingen sie den schmalen Weg hinauf. Der Wind zerrte an Maras Jacke, und Möwen kreisten kreischend über den Felsen. Im Inneren roch es nach Stein, Holz und ein wenig nach Maschinenöl. Eine enge Wendeltreppe führte nach oben. Hannes zeigte ihr die alte Küche, den kleinen Schlafraum und den Raum, in dem früher die Technik gestanden hatte. Auf einem Tisch lagen sorgfältig beschriftete Hefte. Darin hatte Hannes über viele Jahre Wetter, Windrichtung, Sichtweite und besondere Beobachtungen notiert. Mara blätterte vorsichtig durch die Seiten.",
      "Auf einer Seite entdeckte sie eine Zeichnung der Bucht. Neben einer kleinen Insel war ein Kreuz eingezeichnet, darunter stand: „Bei Nordostwind auf die helle Linie achten.“ Mara fragte, was das bedeute. Hannes erklärte, dass die Strömung dort manchmal Sand bewegte und eine flache Stelle entstehen ließ. Bei ruhigem Wetter war sie kaum zu erkennen, bei starkem Wind konnte sie für kleine Boote gefährlich werden. Die Zeichnung stammte von seinem Vorgänger. Hannes hatte sie immer wieder ergänzt, doch die letzten Einträge waren schon viele Jahre alt. Mara wollte wissen, ob die Stelle noch existierte.",
      "Sie stiegen bis zur Laterne hinauf. Von dort oben sah die Küste ganz anders aus. Die Dächer des Dorfes wirkten winzig, und draußen auf dem Wasser zogen dunkle Wolken auf. Hannes öffnete eine schmale Klappe und zeigte Mara die alte Linse. Sie bestand aus vielen geschliffenen Glasstücken, die das Licht bündelten. Früher hatte sich die große Linse langsam gedreht, damit Seeleute das Leuchtfeuer regelmäßig sehen konnten. Heute stand sie still. Trotzdem glänzten die Glasflächen, als Hannes mit einem Tuch darüberwischte. Mara stellte sich vor, wie das Licht in einer dunklen Nacht über das Meer wanderte.",
      "Als sie wieder unten waren, hörten sie ein lautes Klopfen an der Tür. Draußen stand der Fischer Ole, dessen kleines Boot am Kai lag. Er berichtete, dass er am Morgen nahe der Insel auf ungewöhnlich flaches Wasser gestoßen sei. Sein Boot habe den Grund fast berührt. Hannes holte sofort die alten Karten. Gemeinsam verglichen sie Oles Beschreibung mit den Zeichnungen im Heft. Die Angaben passten erstaunlich gut zusammen. Mara erkannte, dass die alte Markierung möglicherweise noch immer wichtig war. Hannes versprach, die Hafenmeisterin zu informieren, bevor jemand wieder in diesen Bereich fuhr.",
      "Am nächsten Tag besuchten Mara und Hannes die Hafenmeisterin. Sie hörte aufmerksam zu und breitete eine aktuelle Seekarte auf ihrem Schreibtisch aus. Die alte Zeichnung war nicht genau genug, um allein damit eine sichere Entscheidung zu treffen. Deshalb vereinbarten sie, die Stelle von einem Fachteam überprüfen zu lassen. Die Hafenmeisterin erklärte Mara, dass sich Sandbänke durch Strömungen und Stürme verschieben können. Seekarten müssen deshalb regelmäßig kontrolliert und erneuert werden. Mara war überrascht, wie viel Wissen nötig war, damit Schiffe sicher in einen Hafen gelangen konnten.",
      "Einige Tage später durfte Mara gemeinsam mit der Hafenmeisterin die alten Karten vergleichen. Sie legten eine aktuelle Seekarte neben die Zeichnung ihres Großonkels. Dabei stellten sie fest, dass sich eine Sandbank in den vergangenen Jahren deutlich verschoben hatte. Die Hafenmeisterin erklärte, dass Strömungen und Stürme den Meeresboden verändern können. Deshalb müssen sichere Fahrwege regelmäßig überprüft werden. Mara verstand, dass die Notizen ihres Großonkels nicht nur Erinnerungen waren. Sie enthielten Hinweise, die auch heute noch nützlich sein konnten. Die Gemeinde beschloss, besonders wichtige Beobachtungen in die neue Sammlung aufzunehmen.",
      "Für Mara wurde der Leuchtturm bald zu einem zweiten Klassenzimmer. Sie lernte, wie man alte Schrift entziffert, Karten vergleicht und Informationen sorgfältig überprüft. Nicht jede Notiz war eindeutig, und manchmal musste sie mehrere Einträge nebeneinanderlegen, um eine Erklärung zu finden. Ihr Großonkel zeigte ihr, wie wichtig es ist, zwischen einer Beobachtung und einer Vermutung zu unterscheiden. Wenn er früher einen ungewöhnlichen Wellengang gesehen hatte, schrieb er genau auf, wann und bei welchem Wetter das geschehen war. So konnten andere später beurteilen, ob sich ein Muster erkennen ließ.",
      "Im Dorf entstand inzwischen eine kleine Ausstellung über die Geschichte des Leuchtturms. Die Schule sammelte Fotos, alte Werkzeuge und Berichte von Menschen, die früher auf dem Meer gearbeitet hatten. Mara durfte die Notizbücher ihres Großonkels vorstellen. Sie wählte einige Seiten aus und erklärte, wie sich Wetter und Küste im Laufe der Zeit verändert hatten. Ihre Mitschüler stellten viele Fragen. Einer wollte wissen, ob ein Leuchtturm bei dichtem Nebel überhaupt helfen könne. Hannes erklärte später, dass es früher zusätzlich Nebelhörner gab und dass Seeleute mehrere Hinweise miteinander verbinden mussten.",
      "Am Eröffnungstag kamen viele Menschen in den alten Turm. Die Hafenmeisterin zeigte die neuen Karten, und Hannes erzählte von Nächten, in denen das Wetter besonders schwierig gewesen war. Mara stand neben dem Tisch mit den Heften und führte die Besucher durch ihre Ausstellung. Sie war ein wenig nervös, doch sobald sie anfing zu erzählen, vergaß sie ihre Aufregung. Am Fenster blieb eine ältere Frau stehen. Sie berichtete, dass das Licht des Turms sie als Kind beruhigt habe, wenn ihr Vater draußen auf See gewesen sei. Mara verstand, dass der Leuchtturm für jeden Menschen eine andere Bedeutung hatte.",
      "Am Abend gingen Mara und Hannes noch einmal hinauf zur Laterne. Die Sonne sank hinter den Wolken, und die ersten Lichter im Dorf gingen an. Obwohl die alte Anlage nicht mehr in Betrieb war, konnte Mara sich vorstellen, wie ihr Strahl früher über das dunkle Wasser geglitten war. „Ein Leuchtturm zeigt den Weg“, sagte Hannes, „aber Menschen müssen trotzdem aufmerksam bleiben und gute Entscheidungen treffen.“ Mara dachte an die Karten, die Notizen und die vielen Fragen, die sie noch hatte. Das Geheimnis des Leuchtturms war kein Schatz aus Gold. Es war das Wissen vieler Menschen, das sorgfältig bewahrt und weitergegeben worden war."
    ]
  },
  {
    "title": "Eine Reise mit dem Zug",
    "paragraphs": [
      "Jonas hatte sich schon seit Wochen auf die Ferien bei seiner Tante gefreut. Sie wohnte in einer kleinen Stadt am Rand der Berge, mehrere Stunden von seinem Zuhause entfernt. Diesmal sollte er zum ersten Mal allein mit dem Zug zu ihr fahren. Seine Eltern begleiteten ihn zum Bahnhof und halfen ihm, den Rucksack zu überprüfen. Darin lagen ein Buch, eine Trinkflasche, ein belegtes Brot und sein kleines Notizheft. Die Fahrkarte hatte Jonas sicher in eine Seitentasche gesteckt. Seine Mutter erinnerte ihn daran, auf die Anzeigen zu achten und bei Fragen das Bahnpersonal anzusprechen.",
      "Auf dem Bahnsteig war viel los. Menschen zogen Koffer hinter sich her, eine Durchsage kündigte eine verspätete Verbindung an, und ein Zug fuhr mit lautem Rauschen ein. Jonas suchte auf der großen Anzeigetafel nach seiner Verbindung. Die Abfahrt war mit einem Gleis angegeben, das er noch nicht kannte. Er verglich Zugnummer und Zielbahnhof mit seiner Fahrkarte. Als alles übereinstimmte, stellte er sich an die Stelle, an der der Wagen mit seiner Sitzplatznummer halten sollte. Kurz darauf verabschiedete er sich von seinen Eltern und stieg ein.",
      "Im Zug fand Jonas seinen Fensterplatz. Er verstaute den Rucksack im Gepäckfach und setzte sich ans Fenster. Als der Zug langsam anfuhr, winkte er seinen Eltern zu, bis der Bahnsteig hinter einer Kurve verschwand. Zuerst fuhren sie an Wohnhäusern und Lagerhallen vorbei. Dann wurden die Gärten größer, und bald lagen Felder neben den Gleisen. Jonas beobachtete Kühe auf einer Weide und einen Traktor, der eine lange Spur im Boden hinterließ. Er schrieb in sein Notizheft, welche Orte und Landschaften er unterwegs entdeckte.",
      "Einige Stationen später stieg eine ältere Frau ein. Sie trug einen Korb mit Äpfeln und fragte Jonas freundlich, ob der Platz neben ihm frei sei. Während sie sich setzte, erzählte sie, dass sie ihre Enkel besuchen wolle. Jonas berichtete von seiner Reise und zeigte ihr auf der Fahrkarte, wo er umsteigen musste. Die Frau erklärte, dass sie die Strecke gut kenne und ihm sagen könne, wann der richtige Bahnhof komme. Jonas war erleichtert, wollte sich aber trotzdem selbst auf die Anzeige verlassen. Er merkte, dass es hilfreich sein konnte, aufmerksam zu bleiben und zugleich andere um Rat zu bitten.",
      "Als der Zug einen größeren Bahnhof erreichte, wurde es plötzlich unruhig. Auf der Anzeige stand, dass der Anschlusszug heute von einem anderen Gleis abfahren sollte. Jonas nahm seinen Rucksack und stieg aus. Er hatte nur wenige Minuten zum Umsteigen. Auf dem Bahnsteig sah er die neue Gleisangabe und folgte den Schildern zur Unterführung. Dort musste er eine Treppe hinaufsteigen und auf der anderen Seite wieder hinuntergehen. Für einen Moment war er unsicher, ob er richtig war. Dann fragte er eine Mitarbeiterin in einer roten Weste. Sie zeigte ihm den Weg und erklärte, dass sein Zug bereits am gegenüberliegenden Bahnsteig bereitstand.",
      "Jonas erreichte den Zug rechtzeitig und fand einen Platz am Fenster. Kaum hatte er sich hingesetzt, begann es draußen zu regnen. Dicke Tropfen liefen über die Scheibe und verwandelten die Landschaft in ein verschwommenes Bild. Der Zug fuhr nun durch eine hügelige Gegend. Immer wieder tauchten kleine Dörfer auf, deren Häuser sich um eine Kirche oder einen Marktplatz gruppierten. In der Ferne konnte Jonas die ersten Berge erkennen. Ihre Gipfel waren von Wolken bedeckt. Er fragte sich, ob das Wetter am Ziel besser sein würde. Seine Tante hatte schließlich einen Spaziergang geplant.",
      "Nach einer Weile hielt der Zug auf freier Strecke. Über die Lautsprecher kam eine Durchsage: Wegen einer technischen Störung müsse der Zug kurz warten. Einige Fahrgäste seufzten, andere telefonierten. Jonas schaute auf die Uhr und machte sich Sorgen, dass er seine Tante nicht rechtzeitig treffen würde. Dann erinnerte er sich daran, dass sie seine Zugverbindung kannte. Er schrieb ihr eine kurze Nachricht und erklärte, dass es eine Verzögerung gab. Sie antwortete, er solle sich keine Sorgen machen. Sie würde einfach später zum Bahnhof kommen. Jonas steckte das Telefon weg und nutzte die Wartezeit, um sein Brot zu essen.",
      "Als der Zug wieder losfuhr, hatte der Regen aufgehört. Zwischen den Wolken fiel Sonnenlicht auf die Wiesen, und in kleinen Pfützen spiegelte sich der Himmel. Jonas entdeckte einen Fluss, der sich durch das Tal schlängelte. Eine alte Steinbrücke führte darüber hinweg. Er versuchte, die Brücke zu zeichnen, doch der Zug war schneller, als sein Stift folgen konnte. Deshalb schrieb er nur ein paar Stichwörter auf: breiter Fluss, drei Bögen, moosige Steine. Er nahm sich vor, später einmal mit seiner Tante dorthin zu fahren. Vielleicht gab es in der Nähe einen Wanderweg.",
      "Schließlich kündigte die Lautsprecherstimme den Zielbahnhof an. Jonas packte seine Sachen zusammen und stellte sich neben die Tür. Als der Zug hielt, stieg er aus und sah sich um. Der Bahnhof war kleiner als der, von dem er losgefahren war. Auf einer Bank saß seine Tante und winkte ihm zu. Jonas lief zu ihr und erzählte sofort von der veränderten Gleisangabe, dem Umsteigen und der unerwarteten Wartezeit. Seine Tante hörte aufmerksam zu und lobte ihn dafür, dass er ruhig geblieben war. Gemeinsam gingen sie zum Ausgang, wo die frische Bergluft sie begrüßte.",
      "Im Haus ihrer Tante angekommen, packte Jonas zuerst seine Sachen aus. Dabei bemerkte er, dass er eine kleine Fahrkarte vom ersten Bahnhof aufgehoben hatte. Er legte sie in das Notizheft und schrieb das Datum daneben. Seine Tante schlug vor, am nächsten Tag mit einem Regionalzug zu einem Aussichtspunkt zu fahren. Dort gab es einen kurzen Wanderweg und eine alte Berghütte. Jonas freute sich, denn so konnte er die Strecke noch einmal aus einer anderen Perspektive erleben. Gemeinsam prüften sie den Fahrplan und überlegten, wie viel Zeit sie für den Spaziergang brauchen würden.",
      "Am nächsten Morgen war der Himmel klar. Am Bahnhof kauften sie Fahrkarten am Automaten und warteten auf dem richtigen Bahnsteig. Jonas las die Anzeige sorgfältig und bemerkte, dass der Zug heute von einem anderen Gleis abfuhr. Er sagte seiner Tante Bescheid, bevor sie auf die falsche Seite wechselten. Während der Fahrt erklärte sie ihm, wie man einen Fahrplan liest und Umsteigezeiten einschätzt. Jonas erkannte, dass gute Vorbereitung eine Reise leichter macht. Trotzdem bleibt immer Platz für Überraschungen. Als sie ausstiegen, wehte ein kräftiger Wind über den Bahnsteig, und in der Ferne zogen bereits neue Wolken auf.",
      "Der Wanderweg begann direkt hinter dem Bahnhof. Zuerst führte er durch einen kleinen Wald, in dem der Boden noch feucht vom Regen war. Zwischen den Bäumen hörten sie Vögel rufen. An einer Weggabelung blieb Jonas stehen und verglich die Wegweiser mit der Karte, die seine Tante mitgebracht hatte. Sie entschieden sich für den Pfad, der etwas länger war, aber an einem Aussichtspunkt vorbeiführte. Unterwegs kamen sie an einer Wiese vorbei, auf der Schafe grasten. Ein schmaler Bach kreuzte den Weg. Sie legten eine kurze Pause ein und aßen die Äpfel aus dem Korb.",
      "Vom Aussichtspunkt aus konnten sie das Tal überblicken. Unten schlängelten sich die Bahngleise zwischen Wiesen und Wäldern hindurch. Ein Zug fuhr gerade in der Ferne vorbei und sah von dort oben aus wie ein kleines Spielzeug aus. Jonas erkannte sogar den Fluss mit der alten Steinbrücke, die er am Vortag gesehen hatte. Seine Tante zeigte ihm die Berghütte auf der anderen Seite des Hangs. Dort wollten sie etwas Warmes trinken, bevor sie zurück zum Bahnhof gingen. Jonas machte ein Foto und zeichnete die Landschaft in sein Notizheft.",
      "Auf dem Rückweg sprachen sie darüber, was eine Zugreise angenehm macht. Jonas fand es spannend, dass man während der Fahrt lesen, aus dem Fenster schauen oder mit anderen Menschen sprechen konnte. Seine Tante meinte, dass Züge außerdem viele Menschen gleichzeitig befördern und dabei oft weniger Platz benötigen als einzelne Autos. Natürlich müsse man Fahrpläne beachten und manchmal Geduld haben, wenn etwas nicht nach Plan laufe. Jonas dachte an die Verzögerung vom Vortag. Sie hatte ihn zuerst geärgert, aber am Ende war alles gut gegangen. Er hatte gelernt, dass man mit Ruhe und ein wenig Vorbereitung auch unerwartete Situationen meistern kann.",
      "Als sie am Bahnhof ankamen, war noch Zeit bis zur Rückfahrt. Jonas kaufte eine Postkarte mit einem Bild der Berge. Er wollte sie seinen Eltern schicken und ihnen von seiner ersten allein bewältigten Reise erzählen. Auf der Rückfahrt setzte er sich wieder ans Fenster. Die Landschaft zog langsam vorbei, und er erkannte einige Orte vom Hinweg. In seinem Notizheft sammelten sich inzwischen Fahrkarten, kleine Zeichnungen und kurze Beschreibungen. Jonas wusste, dass er diese Reise nicht so schnell vergessen würde. Nicht nur das Ziel war besonders gewesen, sondern auch alles, was unterwegs passiert war."
    ]
  }
  {
    "title": "Wie ein Wald entsteht",
    "paragraphs": [
      "Besonders deutlich wird die Bedeutung eines Waldes, wenn man ihn mit einer offenen Fläche vergleicht. Nach einem kräftigen Regenschauer kann Wasser auf einem unbewachsenen Hang schnell abfließen und Erde mitnehmen. Zwischen Bäumen bremsen Blätter, Äste und der Waldboden das Wasser. Ein Teil versickert und füllt den Bodenwasserspeicher auf. Davon profitieren Pflanzen auch dann noch, wenn es einige Tage nicht regnet. Gleichzeitig bietet der Wald vielen Tieren Rückzugsräume. Manche Arten brauchen alte Bäume mit Höhlen, andere leben in feuchten Mulden oder auf sonnigen Lichtungen. Je abwechslungsreicher ein Wald ist, desto mehr unterschiedliche Lebensräume kann er bieten.",
      "Auch die Jahreszeiten prägen das Leben im Wald. Im Frühling nutzen viele Pflanzen das Licht, bevor die Baumkronen dicht werden. Im Sommer suchen Tiere Schatten und Wasserstellen. Im Herbst fallen Blätter zu Boden und werden von kleinen Lebewesen zerkleinert. Im Winter verlangsamen viele Pflanzen ihr Wachstum, während einige Tiere Vorräte nutzen oder geschützte Plätze aufsuchen. Diese Veränderungen gehören zum natürlichen Rhythmus. Wer zu verschiedenen Jahreszeiten denselben Weg geht, entdeckt deshalb immer wieder etwas Neues. Ein Wald ist nie ganz gleich, auch wenn die Wege und Bäume vertraut erscheinen."
    ]
  }
];

const readingTexts = [
  { title: "Ein Tag im Garten", paragraphs: readingParagraphs },
  ...additionalTexts,
];

function formatTime(milliseconds: number) {
  const total = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  const centiseconds = Math.floor((milliseconds % 1000) / 10);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`;
}

export default function ReadingSpeed({ onBack }: { onBack: () => void }) {
  const [selectedTextIndex, setSelectedTextIndex] = useState(0);
  const [paragraphs, setParagraphs] = useState(readingTexts[0].paragraphs);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);

  const text = useMemo(() => paragraphs.join("\n\n"), [paragraphs]);
  const wordCount = useMemo(() => text.trim().split(/\s+/).filter(Boolean).length, [text]);

  useEffect(() => {
    if (startedAt === null || finished) return;
    const update = () => setElapsed(performance.now() - startedAt);
    update();
    const interval = window.setInterval(update, 50);
    return () => window.clearInterval(interval);
  }, [startedAt, finished]);

  function start() {
    setElapsed(0);
    setFinished(false);
    setStartedAt(performance.now());
  }

  function stop() {
    if (startedAt === null) return;
    setElapsed(performance.now() - startedAt);
    setFinished(true);
  }

  function selectText(index: number) {
    setSelectedTextIndex(index);
    setParagraphs(readingTexts[index].paragraphs);
    setStartedAt(null);
    setElapsed(0);
    setFinished(false);
  }

  const wordsPerMinute = elapsed > 0 ? Math.round(wordCount / (elapsed / 60000)) : 0;

  return (
    <section className="reading-game">
      <div className="game-toolbar">
        <button className="game-back" onClick={onBack}>← Zurück</button>
        <span className="game-label">LESETEMPO</span>
      </div>

      <label className="reading-select-label" htmlFor="reading-text-select">Lesetext auswählen</label>
      <select id="reading-text-select" className="reading-text-select" value={selectedTextIndex} onChange={(event) => selectText(Number(event.target.value))}>
        {readingTexts.map((item, index) => <option key={item.title} value={index}>{item.title} · {item.paragraphs.join(" ").trim().split(/\s+/).length} Wörter</option>)}
      </select>

      <button className="reading-start-button" onClick={start} disabled={startedAt !== null && !finished}>
        {finished ? "Noch einmal starten" : startedAt === null ? "Stoppuhr starten" : "Läuft …"}
      </button>
      <div className="reading-timer" aria-live="off">{formatTime(elapsed)}</div>

      <article className="reading-text" aria-label="Lesetext">
        {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </article>

      <div className="reading-bottom">
        <button className="reading-stop-button" onClick={stop} disabled={startedAt === null || finished}>Stoppuhr stoppen</button>
        {finished && (
          <div className="reading-result" aria-live="polite">
            <span>Dein Lesetempo</span>
            <strong>{wordsPerMinute} <small>Wörter pro Minute</small></strong>
            <p>{wordCount} Wörter · Lesezeit: {formatTime(elapsed)}</p>
            <button className="reading-again-button" onClick={start}>Diesen Text erneut lesen</button>
          </div>
        )}
      </div>
    </section>
  );
}
