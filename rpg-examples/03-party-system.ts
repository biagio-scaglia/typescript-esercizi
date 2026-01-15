// 👋 Biagio Party Manager!
// Formiamo la squadra perfetta con TIPI AVANZATI e UTILITY TYPES.

interface Character {
    name: string;
    role: "Healer" | "Tank" | "DPS";
    level: number;
}

// --- 1. PICK & OMIT (CREARE ANTEPRIME) ---

// Vogliamo una lista rapida del party, senza dettagli inutili.
type PartyMemberPreview = Pick<Character, "name" | "role">;

const showParty = (members: PartyMemberPreview[]) => {
    members.forEach(m => console.log(`[${m.role}] ${m.name}`));
};

// --- 2. RECORD (MAPPE TIPIZZATE) ---

// Vogliamo un inventario delle abilità per ogni ruolo.
type RoleSkills = Record<Character["role"], string[]>;

const skills: RoleSkills = {
    Healer: ["Cura", "Resurrezione"],
    Tank: ["Scudo", "Provocazione"],
    DPS: ["Palla di fuoco", "Taglio"]
    // "Mago": [] // ❌ ERRORE! "Mago" non è un ruolo valido.
};

// --- 3. TUPLE CONSTRAINTS (PARTY PERFETTO) ---

// Un party deve avere ESATTAMENTE: 1 Tank, 1 Healer, 2 DPS.
type PerfectParty = [Character, Character, Character, Character];

function startRaid(party: PerfectParty) {
    console.log("Raid partito con 4 membri!");
}

const tank: Character = { name: "Mario", role: "Tank", level: 50 };
const healer: Character = { name: "Peach", role: "Healer", level: 50 };
const dps1: Character = { name: "Luigi", role: "DPS", level: 50 };
const dps2: Character = { name: "Toad", role: "DPS", level: 45 };

// startRaid([tank, healer, dps1]); // ❌ ERRORE! Ne mancano 4.
startRaid([tank, healer, dps1, dps2]); // ✅ OK!

// Biagio dice: Con i tipi giusti, non puoi dimenticare il Tank a casa!
