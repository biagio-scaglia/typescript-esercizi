// 👋 Biagio al microfono! Livello 7: ENUMS e le loro alternative.
// Qui c'è un dibattito acceso nella community. Io ti dico la mia.

// --- 1. ENUMS CLASSICI (Numerici) ---

// Assegnano numeri automatici: 0, 1, 2...
enum StatoOrdine {
    InAttesa,   // 0
    Spedito,    // 1
    Consegnato  // 2
}

let statoAttuale: StatoOrdine = StatoOrdine.Spedito;
console.log("Stato:", statoAttuale); // Stampa "1"

// --- 2. STRING ENUMS (Più leggibili) ---

enum ColorePreferito {
    Rosso = "RED",
    Verde = "GREEN",
    Blu = "BLUE"
}

let mioColore: ColorePreferito = ColorePreferito.Verde;
console.log("Colore:", mioColore); // Stampa "GREEN"

// --- 3. L'ALTERNATIVA MODERNA (UNION TYPES) ---

// Biagio preferisce spesso questi. Più semplici, meno codice JS generato.
type StatoSemaforo = "ROSSO" | "GIALLO" | "VERDE";

let semaforo: StatoSemaforo = "ROSSO";
// semaforo = "BLU"; // ❌ Errore!

// --- 4. OBJECT AS CONST (IL TRUCCO PRO) ---

// Se vuoi un oggetto che si comporta come un Enum ma è più potente:
const LivelloAccesso = {
    ADMIN: "admin_role",
    EDITOR: "editor_role",
    GUEST: "guest_role"
} as const; // 👈 Questo 'as const' blocca tutto!

// Ora puoi estrarre i valori
type LivelloAccesso = (typeof LivelloAccesso)[keyof typeof LivelloAccesso];

function verifica(ruolo: LivelloAccesso) {
    if (ruolo === LivelloAccesso.ADMIN) {
        console.log("Benvenuto Capo!");
    }
}

// Biagio Tips:
// - Usa Enum se ti servono valori nominati fissi.
// - Usa Union Types ("A" | "B") se vuoi semplicità.
// - Usa 'as const' se vuoi la potenza massima.
