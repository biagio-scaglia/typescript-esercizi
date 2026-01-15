// 👋 Ciao! Io sono Biagio e oggi ti spiego: LE BASI DI TYPESCRIPT!
// Mettiti comodo.

// --- 1. LE VARIABILI ---

// In JavaScript usavi 'var', vero? Dimenticalo. Qui siamo persone serie.
// Usiamo 'let' se il valore può cambiare, 'const' se rimane fisso.

let nome: string = "Biagio"; // Ho detto esplicitamente: "questo deve essere una stringa!"
const eta: number = 30; // Questo è un numero e NON cambierà mai.

// nome = 42; // ❌ ERRORE! Biagio ti sgrida: "Hai detto che era una stringa!"
nome = "Luigi"; // ✅ OK, è sempre una stringa.

// --- 2. I TIPI PRINCIPALI ---

// TypeScript è intelligente (più di me a volte). Spesso capisce i tipi da solo.
// Ma vediamo i principali:

let isSimpatico: boolean = true; // Vero o Falso
let stipendio: number = 1000.5; // Numeri (anche con la virgola)
let messaggio: string = "Ciao a tutti!"; // Testo

// --- 3. IL TIPO "ANY" (IL MALE ASSOLUTO 😈) ---

// 'any' dice a TypeScript: "Fidati di me, può essere qualsiasi cosa".
// USALO IL MENO POSSIBILE! Se usi 'any', perdi i superpoteri di TypeScript.

let variabilePazza: any = "Sono una stringa";
variabilePazza = 100; // TypeScript non dice nulla...
variabilePazza = true; // È il caos!

// --- 4. ARRAY (VETTORI) ---

// Vogliamo una lista di numeri? Facile.
let numeriFortunati: number[] = [10, 24, 66, 99];
// numeriFortunati.push("Ciao"); // ❌ ERRORE! Solo numeri qui!

// Vogliamo una lista di stringhe?
// Vogliamo una lista di stringhe?
let listaSpesa: string[] = ["Pane", "Latte", "Biscotti"];

// --- 5. IL TIPO "UNKNOWN" (IL CUGINO SAGGIO DI ANY) ---

// Se proprio non sai cosa ti arriva, usa 'unknown'.
// È come 'any', ma ti obbliga a controllare prima di usarlo.
let boh: unknown = "Forse sono una stringa?";
// boh.toUpperCase(); // ❌ ERRORE! TypeScript ti blocca.
if (typeof boh === "string") {
    console.log(boh.toUpperCase()); // ✅ Ora è sicuro!
}

// --- 6. IL TIPO "NEVER" (VICOLO CIECO) ---

// Si usa per funzioni che NON finiscono mai (loop infinito o errore).
function lanciaErrore(messaggio: string): never {
    throw new Error(messaggio);
}
// Il codice dopo questa funzione non verrà mai eseguito (è morto).

// --- 7. LITERAL TYPES (TIPI SPECIFICI) ---

// Possiamo dire che una variabile può essere ESATTAMENTE un valore specifico.
let direzione: "su" | "giu" | "sinistra" | "destra";
direzione = "su"; 
// direzione = "nord"; // ❌ ERRORE! Solo quei 4 valori sono ammessi.

console.log("Ciao da Biagio! Il nome è:", nome);
console.log("Numeri fortunati:", numeriFortunati);

// Esegui questo file con: ts-node 01-basi.ts
