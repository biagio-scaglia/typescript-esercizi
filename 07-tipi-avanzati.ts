// 👋 Biagio alla riscossa!
// Ora che sei bravo, vediamo cose da veri PRO: I TIPI AVANZATI.

// --- 1. UNION TYPES (L'UNO O L'ALTRO) ---

// A volte una variabile può essere due cose diverse.
// Usiamo la barra verticale '|' (pipe).

let codice: string | number;

codice = "AB-123"; // ✅ Stringa
codice = 999;      // ✅ Numero
// codice = true;  // ❌ ERRORE! Biagio dice: "Solo stringhe o numeri!"

// Esempio utile: ID utenti
type IDUtente = string | number;

function cercaUtente(id: IDUtente) {
    console.log("Cerco l'utente con ID: " + id);
}

// --- 2. INTERSECTION TYPES (QUESTO E QUELLO) ---

// Vogliamo unire due pezzi insieme? Usiamo '&'.

interface Guerriero {
    forza: number;
    colpisci(): void;
}

interface Mago {
    mana: number;
    lanciaIncantesimo(): void;
}

// Un Paladino sa fare entrambe le cose!
type Paladino = Guerriero & Mago;

const mioEroe: Paladino = {
    forza: 100,
    mana: 50,
    colpisci() { console.log("SDENG!"); },
    lanciaIncantesimo() { console.log("WOSH!"); }
};

// --- 3. TYPE GUARDS (CHI SEI VERAMENTE?) ---

// Se una variabile è 'string | number', come faccio a usare metodi delle stringhe?
// Devo essere sicuro che sia una stringa!

function stampaCodice(valore: string | number) {
    // console.log(valore.toUpperCase()); // ❌ ERRORE! Se è un numero non ha 'toUpperCase'!

    if (typeof valore === "string") {
        // Qui dentro TypeScript SA che è una stringa.
        console.log("Codice testuale: " + valore.toUpperCase());
    } else {
        // Qui dentro TypeScript SA che è un numero.
        console.log("Codice numerico: " + valore.toFixed(2));
    }
}

stampaCodice("ciao");
stampaCodice(15.555);

// Biagio consiglia: usa le Union Types invece di 'any'. È molto più sicuro!
