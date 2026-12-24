// Schreibt die App-Liste fest in index.html. Nach jeder Änderung hier: node build.mjs
// Neue App: einen Eintrag ergänzen, Bilder nach img/shots/<id>-1.webp … und img/icons/<id>.webp legen.
// colors: Hintergrund, Schrift, Akzent, Schrift auf dem Akzent
import { readFileSync, writeFileSync } from "node:fs";

const apps = [
  { id: "uferlos", name: "Uferlos", repo: "3d-game", group: "spielen", kind: "Rätsel und Abenteuer auf dem Meer", colors: ["#15496e", "#fdf8ec", "#ff5a67", "#2a0408"],
    hook: "Mal neues Land und hol deine Freunde heim.",
    desc: "Ein Sturm hat alle Inseln verschluckt. Ein Otter zieht mit seiner Schnur neues Land ins Meer, rettet seine Freunde von ihren Flößen und bringt sie auf die Heimatinsel.",
    facts: ["30 Meere in fünf Welten, mit Kraken als Wächtern", "Erst denken: Wer darf mit wem in einen Bogen?", "Heimatinsel, Endlosmodus und jeden Tag ein neues Meer"],
    shots: ["Der Otter zieht seine Schnur um zwei Küken", "Titelbild mit dem Otter auf seiner Insel", "Die erste Aufgabe: Umschließ deine Freunde"] },
  { id: "dopamin", name: "Dopamin", repo: "dopamin", group: "spielen", kind: "Schnelles Arcade-Spiel", colors: ["#1a0b2e", "#f6ecff", "#ff4d8d", "#22000f"],
    hook: "Ein Finger, pures Adrenalin.",
    desc: "Du steuerst einen leuchtenden Kern, sammelst Funken und weichst allem Roten aus. Knappe Manöver füllen die Leiste, bis der Overdrive zündet.",
    facts: ["Bosse, Kräfte zum Wählen und Upgrades", "Reise mit Etappen und Sternen", "Tageslauf, Wochen-Aufgabe und Trophäen"],
    shots: ["Eine laufende Runde mit Funken und Gegnern", "Startbildschirm von Dopamin", "Die Reisekarte mit Etappen"] },
  { id: "cube", name: "Cube Swap", repo: "3dgame", group: "spielen", kind: "3D-Puzzle · Oberfläche auf Englisch", colors: ["#0e1630", "#e9edff", "#7ea2ff", "#06102b"],
    hook: "Ein Würfel, in den man hineinsehen kann.",
    desc: "27 durchsichtige kleine Würfel sind durcheinandergeraten. Tausche und drehe sie, bis das Bild im Inneren wieder stimmt, vom Molekül bis zum Korallenriff.",
    facts: ["Drehen, Schieben und Spreizen mit den Fingern", "Geführte Einführung beim ersten Start", "Rückgängig, Tipps und mehrere Stufen"],
    shots: ["Durchsichtiger Würfel mit Molekülen", "Menü über einem Würfel mit Korallen"] },
  { id: "insel", name: "Die Insel", repo: "MPgame", group: "spielen", kind: "Gemeinsames Inselleben · 2 bis 8 Personen", colors: ["#d8edc4", "#17301a", "#2c6e3f", "#ffffff"], url: "https://insel.tsoo.de/",
    hook: "Sammeln, anbauen, bauen. Zusammen.",
    desc: "Eine gemütliche Welt für kleine private Gruppen: Bäume fällen, Felder bestellen, Tiere halten, kochen, bauen und zu weiteren Inseln fliegen.",
    facts: ["Eigene Welt mit Beitrittscode", "Angeln, Schatzkarten, Markt und Ziele", "Deutsch oder Englisch"],
    hint: "Zum Mitspielen legst du dir beim ersten Besuch ein Konto an.",
    shots: ["Figur auf der Wiese mit Baumenü", "Karte mit drei Inseln", "Wiese mit Bäumen und Steinen"] },
  { id: "harfimon", name: "Harfimon", repo: "Pokemonlabyrint", group: "lernen", kind: "Arabisches Alphabet · ab etwa 5 Jahren", colors: ["#bfe6f7", "#14304a", "#2e2a72", "#ffffff"],
    hook: "Buchstaben finden heißt Freunde finden.",
    desc: "Auf sieben Inseln leben 28 freundliche Fantasiewesen, eines zu jedem Buchstaben. Mit kleinen Hör- und Suchspielen werden sie zu Freunden.",
    facts: ["Figur durch eine 3D-Welt führen", "Über 160 Wörter entdecken und aus Buchstaben bauen", "Gesprochen wird Arabisch, nach dem ersten Start auch ohne Internet"],
    shots: ["Die Blumenwiese mit den ersten Buchstaben", "Auswahl der eigenen Figur", "Titelbild der Buchstaben-Inseln"] },
  { id: "dino", name: "Dino-Entdecker", repo: "Dino", group: "lernen", kind: "Wissens-App für Kinder", colors: ["#f5d98e", "#22391f", "#1f5130", "#ffffff"],
    hook: "200 Millionen Jahre zurück.",
    desc: "Dinosaurier im Lexikon kennenlernen, im Quiz raten, Sticker sammeln und Memory spielen. Texte lassen sich vorlesen.",
    facts: ["Große Knöpfe und Vorlesefunktion", "Sticker-Album mit 42 Urzeit-Tieren", "Bilder aus Wikipedia und Wikimedia Commons"],
    shots: ["Das Dino-Lexikon mit Fotos", "Eine Quizfrage zum Protoceratops"] },
  { id: "koran", name: "Koran", repo: "koran-app", group: "lernen", kind: "Lesen, Hören, Lernen", colors: ["#0f4a3c", "#f4efdf", "#e3c478", "#1d1603"],
    hook: "Lesen, hören und auswendig lernen.",
    desc: "Alle 114 Suren mit arabischem Text, deutscher Übersetzung und Umschrift, dazu Rezitation Vers für Vers und ein Plan für das eigene Tempo.",
    facts: ["Über 30 Rezitatoren, das gesprochene Wort ist markiert", "Arabisch verstehen: Suren Wort für Wort", "Hifz-Trainer, Karteikarten und Quiz", "Lernstand auf mehreren Geräten, Text offline"],
    shots: ["Sure Al-Fatiha mit Übersetzung", "Startseite mit Leseplan", "Arabisch verstehen: die Lektionen"] },
  { id: "anatomie", name: "Anatomie lernen", repo: "colab-knowledge-graph", path: "colab-knowledge-graph/learning-app/", group: "lernen", kind: "Anatomie und Physiologie · Deutsch und Englisch", colors: ["#e3e8fb", "#161f45", "#3f55d6", "#ffffff"],
    hook: "Den Körper als Zusammenhang verstehen.",
    desc: "Eine Lern-App mit Gliederung, Karteikarten, Quiz und kniffligen Fällen zum Lösen, auch nach Gehör mit echten Herz- und Lungengeräuschen.",
    facts: ["13 Datensätze mit über 4.600 Einträgen", "Über 70 Fälle, dazu eine Bibliothek häufiger Krankheiten", "Lernstand auf mehreren Geräten, Lernen in der Gruppe"],
    shots: ["Gliederung des Herz-Kreislauf-Systems", "Eine Karteikarte zum rechten Vorhof", "Die Tagesübersicht mit einem Fall"] },
  { id: "radio", name: "Radio-Zeitmaschine", repo: "radiotimemachine", group: "werkeln", kind: "Tondokumente von 1900 bis 1990", colors: ["#3a2415", "#f7e9d2", "#f0a93c", "#271700"],
    hook: "Dreh am Jahr und hör hin.",
    desc: "Jede Epoche bekommt ihr eigenes Gerät, vom Grammophon über das Kathedralradio bis zum Kofferradio. Du hörst Reden, Nachrichten und Musik aus dem gewählten Jahr.",
    facts: ["Historische Momente direkt anspringen", "Suche und Fahrt durch die Zeit", "Weltempfänger mit Live-Sendern von heute"],
    shots: ["Kofferradio aus dem Jahr 1969", "Kathedralradio aus dem Jahr 1933", "Grammophon aus dem Jahr 1908"] },
  { id: "foto3d", name: "Foto zu 3D", repo: "3d", group: "werkeln", kind: "Werkzeug für das Handy", colors: ["#1b2a63", "#eef1ff", "#8fb0ff", "#0a1440"],
    hook: "Aus Fotos wird ein drehbares Modell.",
    desc: "Nimm einen Gegenstand von allen Seiten auf, und die App baut daraus ein 3D-Modell. Gerechnet wird auf dem Handy, deine Fotos werden nicht hochgeladen.",
    facts: ["Frei aufnehmen oder auf einem Teller drehen", "Als Video teilen oder als 3D-Datei speichern", "Ein Beispiel zum Ausprobieren ist dabei"],
    shots: ["Fertiges 3D-Modell einer Tasse", "Die Tasse von oben gedreht", "Startseite zum Aufnehmen"] }
];

const iconOf = (a) => `img/icons/${a.id}.${a.icon || "webp"}`;

const shelf = apps.map((a) => `<li><a href="#${a.id}"><img src="${iconOf(a)}" alt="" width="68" height="68">${a.name}</a></li>`).join("\n");

const cards = apps.map((a) => {
  const [bg, fg, accent, on] = a.colors;
  const live = a.url || `https://holgerbuick.github.io/${a.path || a.repo + "/"}`;
  return `<article class="app" id="${a.id}" data-group="${a.group}" style="--bg:${bg};--fg:${fg};--accent:${accent};--on-accent:${on}">
    <div class="title"><img src="${iconOf(a)}" alt="" width="64" height="64"><div><p class="kind">${a.kind}</p><h2>${a.name}</h2></div></div>
    <p class="hook display">${a.hook}</p>
    <div class="actions">
      <a class="btn main" data-live href="${live}">App öffnen</a><button type="button" class="btn" data-more aria-expanded="false" aria-controls="more-${a.id}">Mehr ansehen</button>
    </div>
    <div class="more" id="more-${a.id}" hidden>
      <div>
        <p class="desc">${a.desc}</p>
        <ul>${a.facts.map((f) => `<li>${f}</li>`).join("")}</ul>
        ${a.hint ? `<p class="hint">${a.hint}</p>` : ""}
        <div class="actions"><button type="button" class="btn" data-share="${a.id}">Teilen</button></div>
      </div>
      <div class="screens${a.shots.length === 2 ? " two" : ""}">
        ${a.shots.map((alt, i) => `<button type="button" class="phone" aria-label="${alt} vergrößern"><img src="img/shots/${a.id}-${i + 1}.webp" alt="${alt}" width="520" height="1040" loading="lazy" decoding="async"></button>`).join("")}
      </div>
    </div>
  </article>`;
}).join("\n");

const fill = (html, name, content) => {
  const marker = new RegExp(`(<!--${name}-->)[\\s\\S]*?(<!--/${name}-->)`);
  if (!marker.test(html)) throw new Error(`Markierung ${name} fehlt in index.html`);
  return html.replace(marker, (_, open, close) => `${open}\n${content}\n${close}`);
};

const file = new URL("index.html", import.meta.url);
writeFileSync(file, fill(fill(readFileSync(file, "utf8"), "shelf", shelf), "apps", cards));
