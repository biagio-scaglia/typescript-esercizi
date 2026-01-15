// 👋 Eccoci all'ultimo capitolo dei Jedi di TypeScript.
// Sono Biagio e ti presento gli: UTILITY TYPES.
// Sono scorciatoie magiche che TypeScript ti regala. Usale!

interface Auto {
    marca: string;
    modello: string;
    anno: number;
    prezzo: number;
}

// --- 1. PARTIAL<T> (Tutto diventa opzionale) ---

// Mettiamo che vuoi aggiornare solo il prezzo dell'auto.
// Non vuoi passare TUTTO l'oggetto Auto.

function aggiornaAuto(autoOriginale: Auto, modifiche: Partial<Auto>) {
    // 'modifiche' può avere SOLO marca, o SOLO prezzo, o nulla!
    return { ...autoOriginale, ...modifiche };
}

const miaAuto: Auto = { marca: "Fiat", modello: "Panda", anno: 2010, prezzo: 5000 };

// Cambio solo il prezzo
const autoNuova = aggiornaAuto(miaAuto, { prezzo: 4500 });
// Non ho dovuto riscrivere marca, modello, etc. Comodo no?

// --- 2. PICK<T, keys> (Prendi solo quello che ti serve) ---

// Voglio mostrare solo marca e modello in una lista.
// Creo un tipo al volo che ha SOLO quelle due proprietà.

type AutoAnteprima = Pick<Auto, "marca" | "modello">;

const anteprima: AutoAnteprima = {
    marca: "Tesla",
    modello: "Model 3"
    // anno: 2022 // ❌ ERRORE! Non esiste in AutoAnteprima
};

// --- 3. OMIT<T, keys> (Butta via quello che non vuoi) ---

// Il contrario di Pick. Voglio tutto TRANNE il prezzo (magari è segreto).

type AutoSenzaPrezzo = Omit<Auto, "prezzo">;

const autoSegreta: AutoSenzaPrezzo = {
    marca: "Ferrari",
    modello: "F40",
    anno: 1987
    // prezzo: 1000000 // ❌ ERRORE! Ho detto niente prezzo!
};

// --- 4. READONLY<T> (Guardare ma non toccare) ---

const autoIntoccabile: Readonly<Auto> = {
    marca: "Unica", modello: "Rara", anno: 1900, prezzo: 999999
};

// autoIntoccabile.prezzo = 10; // ❌ ERRORE! È sola lettura!

// Biagio dice: Con questi strumenti puoi modellare i dati come creta. Divertiti!
