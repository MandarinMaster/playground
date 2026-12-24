"use client";

import { useEffect, useMemo, useState } from "react";

type Crop = { id: string; name: string; emoji: string; seed: number; sell: number; seconds: number; xp: number; unlock: number; yield: number };
type Bed = { crop: string; plantedAt: number } | null;
type Save = { coins: number; xp: number; level: number; beds: Bed[]; inventory: Record<string, number>; plantedSeeds: number; };
const CROPS: Crop[] = [
  { id: "carrot", name: "Karotte", emoji: "🥕", seed: 1, sell: 1, seconds: 600, xp: 2, unlock: 1, yield: 2 },
  { id: "lettuce", name: "Salat", emoji: "🥬", seed: 1, sell: 1, seconds: 840, xp: 2, unlock: 1, yield: 2 },
  { id: "cucumber", name: "Gurke", emoji: "🥒", seed: 2, sell: 2, seconds: 2400, xp: 4, unlock: 2, yield: 4 },
  { id: "radish", name: "Radieschen", emoji: "🌶️", seed: 2, sell: 2, seconds: 3000, xp: 4, unlock: 2, yield: 3 },
  { id: "strawberry", name: "Erdbeere", emoji: "🍓", seed: 4, sell: 4, seconds: 7200, xp: 6, unlock: 3, yield: 4 },
  { id: "tomato", name: "Tomate", emoji: "🍅", seed: 5, sell: 5, seconds: 8400, xp: 6, unlock: 3, yield: 4 },
  { id: "onion", name: "Zwiebel", emoji: "🧅", seed: 18, sell: 18, seconds: 28800, xp: 8, unlock: 4, yield: 4 },
  { id: "spinach", name: "Spinat", emoji: "🥬", seed: 21, sell: 21, seconds: 33600, xp: 8, unlock: 4, yield: 4 },
  { id: "calendula", name: "Ringelblume", emoji: "🌼", seed: 18, sell: 18, seconds: 21600, xp: 10, unlock: 5, yield: 4 },
  { id: "cauliflower", name: "Blumenkohl", emoji: "🥦", seed: 38, sell: 38, seconds: 60000, xp: 10, unlock: 5, yield: 4 },
  { id: "potato", name: "Kartoffel", emoji: "🥔", seed: 36, sell: 36, seconds: 57600, xp: 12, unlock: 6, yield: 4 },
  { id: "garlic", name: "Knoblauch", emoji: "🧄", seed: 51, sell: 51, seconds: 79200, xp: 12, unlock: 6, yield: 4 },
  { id: "broccoli", name: "Brokkoli", emoji: "🥦", seed: 45, sell: 45, seconds: 72000, xp: 14, unlock: 7, yield: 4 },
  { id: "pepper", name: "Paprika", emoji: "🫑", seed: 73, sell: 73, seconds: 144000, xp: 14, unlock: 7, yield: 5 },
  { id: "sunflower", name: "Sonnenblume", emoji: "🌻", seed: 15, sell: 15, seconds: 18000, xp: 16, unlock: 8, yield: 3 },
  { id: "asparagus", name: "Spargel", emoji: "🌱", seed: 78, sell: 78, seconds: 151200, xp: 16, unlock: 8, yield: 5 },
  { id: "eggplant", name: "Aubergine", emoji: "🍆", seed: 89, sell: 89, seconds: 172800, xp: 18, unlock: 9, yield: 5 },
  { id: "zucchini", name: "Zucchini", emoji: "🥒", seed: 110, sell: 110, seconds: 172800, xp: 18, unlock: 9, yield: 4 },
  { id: "blueberry", name: "Heidelbeere", emoji: "🫐", seed: 50, sell: 50, seconds: 115200, xp: 20, unlock: 10, yield: 6 },
  { id: "raspberry", name: "Himbeere", emoji: "🫐", seed: 76, sell: 76, seconds: 172800, xp: 20, unlock: 10, yield: 5 },
  // Vorhandene Speicherstände bleiben kompatibel; diese Sorten sind spätere Freischaltungen.
  { id: "pumpkin", name: "Kürbis", emoji: "🎃", seed: 120, sell: 120, seconds: 86400, xp: 22, unlock: 11, yield: 4 },
  { id: "apple", name: "Apfel", emoji: "🍎", seed: 140, sell: 140, seconds: 172800, xp: 22, unlock: 11, yield: 5 },
  { id: "pear", name: "Birne", emoji: "🍐", seed: 145, sell: 145, seconds: 172800, xp: 24, unlock: 12, yield: 5 },
  { id: "cherry", name: "Kirsche", emoji: "🍒", seed: 150, sell: 150, seconds: 172800, xp: 24, unlock: 12, yield: 5 },
];
const INITIAL: Save = { coins: 35, xp: 0, level: 1, beds: Array(4).fill(null), inventory: {}, plantedSeeds: 0 };
const STORE = "playground-wurzelgarten-v1";
const xpForNext = (level: number) => level * 35;
const xpAtLevel = (level: number) => 35 * (level - 1) * level / 2;
const levelForXp = (xp: number) => { let level = 1; while (xp >= xpAtLevel(level + 1)) level++; return level; };

export default function GardenGame({ onBack }: { onBack: () => void }) {
  const [save, setSave] = useState<Save>(INITIAL);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState<"garden" | "shop" | "market" | "orders">("garden");
  const [selectedCrop, setSelectedCrop] = useState("carrot");
  const [now, setNow] = useState(Date.now());
  const [notice, setNotice] = useState("Willkommen in deinem Garten!");
  const [orderDone, setOrderDone] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE);
      if (raw) {
        const parsed = JSON.parse(raw) as Save;
        if (parsed && Array.isArray(parsed.beds) && parsed.inventory) {
          const level = Math.max(1, Number(parsed.level) || 1);
          setSave({ ...INITIAL, ...parsed, level, beds: [...parsed.beds, ...Array(Math.max(0, 4 - parsed.beds.length)).fill(null)] });
        }
      }
    } catch { /* start with a fresh garden if the save is unreadable */ }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(STORE, JSON.stringify(save)); }, [save, loaded]);
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(timer); }, []);

  const cropById = (id: string) => CROPS.find(c => c.id === id)!;
  const xpProgress = save.xp - xpAtLevel(save.level);
  const levelProgress = Math.min(100, xpProgress / xpForNext(save.level) * 100);
  const readyCount = save.beds.filter((bed): bed is NonNullable<Bed> => !!bed && now >= bed.plantedAt + cropById(bed.crop).seconds * 1000).length;
  const unlocked = CROPS.filter(c => c.unlock <= save.level);
  const order = useMemo(() => {
    const choices = CROPS.filter(c => c.unlock <= save.level);
    const crop = choices[Math.min(choices.length - 1, Math.max(0, save.level - 1))] ?? choices[0];
    return { crop, amount: 3 + (save.level % 3) };
  }, [save.level]);

  function update(patch: Partial<Save>) { setSave(current => ({ ...current, ...patch })); }
  function plant(index: number) {
    const bed = save.beds[index];
    if (bed) return;
    const crop = cropById(selectedCrop);
    if (crop.unlock > save.level) return;
    if (save.coins < crop.seed) { setNotice("Dafür fehlen dir noch Münzen."); return; }
    const beds = [...save.beds]; beds[index] = { crop: crop.id, plantedAt: Date.now() };
    update({ beds, coins: save.coins - crop.seed, plantedSeeds: save.plantedSeeds + 1 });
    setNotice(crop.name + " wurde ausgesät!");
  }
  function harvest(index: number) {
    const bed = save.beds[index]; if (!bed) return;
    const crop = cropById(bed.crop);
    if (now < bed.plantedAt + crop.seconds * 1000) return;
    const beds = [...save.beds]; beds[index] = null;
    const inventory = { ...save.inventory, [crop.id]: (save.inventory[crop.id] ?? 0) + crop.yield };
    const xp = save.xp + crop.xp;
    const level = Math.max(save.level, levelForXp(xp));
    update({ beds, inventory, xp, level });
    setNotice("Ernte! " + crop.yield + " " + crop.name + (level > save.level ? " – Levelaufstieg!" : " gesammelt."));
  }
  function sell(crop: Crop, amount: number) {
    const have = save.inventory[crop.id] ?? 0;
    if (have < amount) return;
    update({ inventory: { ...save.inventory, [crop.id]: have - amount }, coins: save.coins + crop.sell * amount });
    setNotice(amount + " × " + crop.name + " verkauft.");
  }
  function fulfillOrder() {
    if (orderDone || (save.inventory[order.crop.id] ?? 0) < order.amount) return;
    const inventory = { ...save.inventory, [order.crop.id]: (save.inventory[order.crop.id] ?? 0) - order.amount };
    update({ inventory, coins: save.coins + order.amount * order.crop.sell + 12, xp: save.xp + 12 });
    setOrderDone(true); setNotice("Auftrag erledigt! Bonusmünzen und Erfahrung erhalten.");
  }
  function expand() {
    if (save.beds.length >= 12 || save.coins < 45 + (save.beds.length - 4) * 25) return;
    update({ coins: save.coins - (45 + (save.beds.length - 4) * 25), beds: [...save.beds, null] });
    setNotice("Ein neues Beet ist dazugekommen!");
  }
  const formatTime = (ms: number) => {
    const seconds = Math.max(0, Math.ceil(ms / 1000));
    if (seconds >= 3600) return Math.floor(seconds / 3600) + " Std. " + String(Math.floor((seconds % 3600) / 60)).padStart(2, "0") + " Min.";
    return seconds >= 60 ? Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0") + " Min." : seconds + " Sek.";
  };

  return (
    <section className="garden-game">
      <header className="garden-header">
        <button className="garden-back" onClick={onBack}>← Zurück</button>
        <div className="garden-title"><span>🌱</span><div><h1>Mein kleiner Garten</h1><p>Dein eigenes kleines Gemüseparadies</p></div></div>
        <div className="garden-wallet">🪙 {save.coins}</div>
      </header>
      <div className="garden-status">
        <div className="garden-level">Level {save.level}</div>
        <div className="garden-xp"><div><span>Erfahrung</span><b>{xpProgress} / {xpForNext(save.level)} XP</b></div><i><span style={{ width: levelProgress + "%" }} /></i></div>
        <div className="garden-harvest">🌾 {readyCount} erntereif</div>
      </div>
      <nav className="garden-tabs">
        {([["garden","🌿 Garten"],["shop","🛒 Saatgut"],["market","🏪 Markt"],["orders","📋 Aufträge"]] as const).map(([id,label]) => <button key={id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}>{label}</button>)}
      </nav>
      <p className="garden-notice" aria-live="polite">{notice}</p>

      {tab === "garden" && <>
        <div className="garden-scene"><div className="garden-sun">☀️</div><div className="garden-cloud">☁️</div><div className="garden-sign">Willkommen in deinem Schrebergarten!</div>
          <div className="garden-beds">{save.beds.map((bed,index) => {
            const crop = bed ? cropById(bed.crop) : null;
            const remaining = bed && crop ? bed.plantedAt + crop.seconds * 1000 - now : 0;
            const ready = !!bed && remaining <= 0;
            const stage = bed && crop ? Math.min(3, Math.floor((1 - Math.max(0, remaining) / (crop.seconds * 1000)) * 3)) : 0;
            return <button key={index} className={"garden-bed " + (bed ? "planted" : "empty") + (ready ? " ready" : "")} onClick={() => bed ? harvest(index) : plant(index)}>
              <span className="bed-crop">{!bed ? "＋" : ready ? crop!.emoji : stage === 0 ? "🌱" : stage === 1 ? "🌿" : "🌳"}</span>
              <b>{!bed ? "Freies Beet" : crop!.name}</b>
              <small>{!bed ? "Antippen zum Säen" : ready ? "Ernten! +" + crop!.yield : "Wächst noch " + formatTime(remaining)}</small>
              {bed && <i className="bed-progress"><span style={{ width: Math.max(0, Math.min(100, (1 - remaining / (crop!.seconds * 1000)) * 100)) + "%" }} /></i>}
            </button>;
          })}</div>
          <div className="garden-fence">🌼 🌷 🌼 🌷 🌼 🌷 🌼</div>
        </div>
        <div className="garden-plant-picker"><b>Samen auswählen</b><div>{unlocked.map(c => <button key={c.id} className={selectedCrop === c.id ? "selected" : ""} onClick={() => setSelectedCrop(c.id)}>{c.emoji} {c.name}<small>{c.seed} 🪙</small></button>)}</div></div>
        {save.beds.length < 12 && <button className="garden-expand" disabled={save.coins < 45 + (save.beds.length - 4) * 25} onClick={expand}>➕ Beet erweitern – {45 + (save.beds.length - 4) * 25} Münzen</button>}
      </>}

      {tab === "shop" && <div className="garden-crop-list"><h2>🌱 Saatgutladen</h2><p>Kaufe Samen und pflanze sie in deinem Garten. Jede Ernte bringt drei Stück Gemüse.</p>{CROPS.map(c => <article key={c.id} className={"garden-crop-card " + (c.unlock > save.level ? "locked" : "")}><span>{c.emoji}</span><div><b>{c.name}</b><small>{c.unlock > save.level ? "Ab Level " + c.unlock : "Wachstum: " + formatTime(c.seconds * 1000) + " · Ernte: " + c.yield + " Stück"}</small></div><strong>{c.seed} 🪙</strong>{c.unlock > save.level && <em>🔒</em>}</article>)}</div>}

      {tab === "market" && <div className="garden-crop-list"><h2>🏪 Dein Marktstand</h2><p>Verkaufe deine Ernte und verdiene Münzen für neue Samen und Beete.</p>{CROPS.filter(c => (save.inventory[c.id] ?? 0) > 0).length === 0 ? <div className="garden-empty">Dein Lager ist noch leer. Ernte zuerst ein paar Pflanzen!</div> : CROPS.filter(c => (save.inventory[c.id] ?? 0) > 0).map(c => <article key={c.id} className="garden-crop-card"><span>{c.emoji}</span><div><b>{c.name}</b><small>Im Lager: {save.inventory[c.id]} · {c.sell} Münzen pro Stück</small></div><button onClick={() => sell(c,1)}>1 verkaufen</button><button onClick={() => sell(c,save.inventory[c.id])}>Alle</button></article>)}</div>}

      {tab === "orders" && <div className="garden-order"><span className="order-avatar">🧑‍🌾</span><h2>Ein Auftrag vom Nachbarn</h2><p>„Hallo! Kannst du mir bitte etwas für meinen Gemüseeintopf mitbringen?“</p><div className="order-request">{order.crop.emoji} <b>{order.amount} × {order.crop.name}</b></div>{orderDone ? <div className="order-complete">✓ Auftrag erledigt! Morgen gibt es einen neuen.</div> : <><small>Belohnung: {order.amount * order.crop.sell + 12} 🪙 + 12 XP</small><button disabled={(save.inventory[order.crop.id] ?? 0) < order.amount} onClick={fulfillOrder}>Auftrag erfüllen</button><small>Du hast {save.inventory[order.crop.id] ?? 0} / {order.amount} Stück.</small></>}</div>}

      <footer className="garden-footer"><span>🌻 Dein Garten wächst mit dir.</span><button onClick={() => { if (confirm("Möchtest du deinen Garten wirklich zurücksetzen?")) { localStorage.removeItem(STORE); setSave(INITIAL); setOrderDone(false); setNotice("Ein neuer Garten wartet auf dich!"); } }}>Neu anfangen</button></footer>
    </section>
  );
}
