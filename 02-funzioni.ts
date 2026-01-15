// 👋 Eccoci tornati! Sono Biagio e ora parliamo di: FUNZIONI!
// Le funzioni sono il cuore del tuo programma. Vediamo come renderle robuste.

// --- 1. FUNZIONI CLASSICHE ---

// In TypeScript, DOBBIAMO dire che tipo di dati entrano e che tipo esce.
// 'a: number, b: number' -> Gli ingredienti devono essere numeri.
// ': number' (dopo le parentesi) -> Il risultato sarà un numero.

function somma(a: number, b: number): number {
    return a + b;
}

const risultato = somma(5, 10); // ✅ 15
// somma("5", 10); // ❌ ERRORE! Biagio vigila: "5" è una stringa!

// --- 2. FUNZIONI CHE NON RITORNANO NULLA (VOID) ---

// A volte una funzione fa solo qualcosa (stampa, salva, ecc) ma non ridà indietro un valore.
// Usiamo 'void'.

function saluta(nome: string): void {
    console.log("Ciao " + nome + "! Benvenuto nel corso di Biagio.");
    // return 5; // ❌ ERRORE! Hai detto che non ritornavi nulla!
}

saluta("Marco");

// --- 3. PARAMETRI OPZIONALI (?) ---

// E se un dato non fosse obbligatorio? Usiamo il punto interrogativo '?'.

function creaPanino(pane: string, salsa?: string): string {
    if (salsa) {
        return `Panino con ${pane} e salsa ${salsa}`;
    } else {
        return `Panino semplice con ${pane}`;
    }
}

console.log(creaPanino("Integrale", "Maionese")); // ✅ Con salsa
console.log(creaPanino("Bianco")); // ✅ Senza salsa (non esplode!)

// --- 4. ARROW FUNCTIONS (LE FRECCE) ---

// Sono un modo moderno e veloce di scrivere funzioni. Molto usate.

const moltiplica = (x: number, y: number): number => {
    return x * y;
};

// Oppure ancora più breve se è una sola riga:
const dividi = (x: number, y: number): number => x / y;

console.log("Moltiplicazione:", moltiplica(3, 3));

// Hai visto? Con i tipi non puoi sbagliare per distrazione!
