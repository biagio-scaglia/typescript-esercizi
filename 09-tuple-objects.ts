// 👋 Biagio qui! Livello 3: Tuple e Oggetti seri.
// Qui si inizia a fare sul serio.

// --- 1. TUPLE (ARRAY RIGIDI) ---

// Un array normale può avere quanti elementi vuoi.
// Una TUPLE ha una lunghezza FISSATA e tipi FISSATI in ordine.

let coordinate: [number, number] = [10.5, 45.3];
// coordinate = [10.5, 45.3, 33]; // ❌ Errore! Troppi elementi.
// coordinate = ["Nord", 10];     // ❌ Errore! Il primo deve essere un numero.

// Esempio classico: risposta di una funzione (come React useState)
let statoUtente: [string, (nuovoNome: string) => void] = ["Biagio", (n) => console.log(n)];

// --- 2. READONLY ARRAY (NON TOCCARE!) ---

// A volte vuoi essere sicuro che nessuno modifichi la tua lista.
const giorni: ReadonlyArray<string> = ["Lun", "Mar", "Mer"];
// giorni.push("Gio"); // ❌ Errore! Non puoi aggiungere.
// giorni[0] = "Domenica"; // ❌ Errore! Non puoi cambiare.

// Syntax sugar (scorciatoia):
const mesi: readonly string[] = ["Gen", "Feb"];

// --- 3. OGGETTI CON INDEX SIGNATURES ---

// A volte non sai i nomi delle proprietà, ma sai il loro tipo.
// Esempio: un dizionario di traduzioni.

interface Dizionario {
    [chiave: string]: string; // "Qualsiasi proprietà stringa deve avere valore stringa"
}

const traduzioni: Dizionario = {
    gatto: "cat",
    cane: "dog",
    // numero: 42 // ❌ Errore! Deve essere stringa
};

traduzioni["mela"] = "apple"; // ✅ Possiamo aggiungere proprietà dinamiche!

// --- Biagio Tips ---
// Le tuple sono utilissime per ritornare più valori da una funzione senza creare un oggetto.
// Usa readonly ogni volta che puoi: meno modifichi, meno rompi!
