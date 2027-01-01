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

function shuffleParagraphs() {
  const copy = [...readingParagraphs];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(milliseconds: number) {
  const total = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  const centiseconds = Math.floor((milliseconds % 1000) / 10);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`;
}

export default function ReadingSpeed({ onBack }: { onBack: () => void }) {
  const [paragraphs, setParagraphs] = useState(readingParagraphs);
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

  function newText() {
    setParagraphs(shuffleParagraphs());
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
            <button className="reading-again-button" onClick={newText}>Neuen Text laden</button>
          </div>
        )}
      </div>
    </section>
  );
}
