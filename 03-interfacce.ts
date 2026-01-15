// 👋 Biagio qui! Passiamo al livello successivo: LE INTERFACCE.
// Le interfacce sono stampini per i tuoi oggetti. Servono a mettere ordine nel disordine.

// --- 1. IL PROBLEMA ---

// Immagina di avere una funzione che accetta un utente.
// Senza interfacce, dovresti scrivere un mostro tipo:
// function salvaUtente(utente: { nome: string, eta: number, email: string }) ...
// Che fatica! 😓

// --- 2. LA SOLUZIONE: INTERFACE ---

// Definiamo la "forma" che deve avere un Utente.
interface Utente {
    nome: string;
    cognome: string;
    anni: number;
    email?: string; // L'email è opzionale (vedi punto interrogativo?)
}

// Ora possiamo usare 'Utente' come se fosse un tipo normale!

const ilMioUtente: Utente = {
    nome: "Mario",
    cognome: "Rossi",
    anni: 25
    // nota: non ho messo l'email ed è ok perché c'è il '?'
};

// --- 3. INTERFACCE NELLE FUNZIONI ---

function stampaUtente(u: Utente): void {
    console.log(`Utente: ${u.nome} ${u.cognome}, età: ${u.anni}`);
}

stampaUtente(ilMioUtente); // ✅ Perfetto, l'oggetto rispetta lo stampino.

// --- 4. TYPE vs INTERFACE ---

// Sentirai parlare anche di 'type'. Sono molto simili.
// Biagio consiglia: usa 'interface' per gli oggetti, 'type' per cose più strane (unioni).

type Colore = "Rosso" | "Verde" | "Blu"; // Questo è un type, non un'interfaccia.
let ilMioColore: Colore = "Rosso";
// ilMioColore = "Giallo"; // ❌ ERRORE! Giallo non è permesso!

console.log("Colore scelto:", ilMioColore);

// --- 5. INTERFACE MERGING (LA MAGIA) ---

// Se definisci due volte la stessa interfaccia, TypeScript le UNISCE.
// Questo non si può fare con i Type!

interface Impostazioni {
    audio: boolean;
}

interface Impostazioni {
    video: boolean;
}

// Ora Impostazioni ha SIA audio CHE video!
const config: Impostazioni = {
    audio: true,
    video: false
};

// --- 6. TYPE VS INTERFACE: IL VERDETTO DI BIAGIO ---

// - Usa INTERFACE per definire oggetti (è più veloce e si unisce).
// - Usa TYPE per Union Types, Intersection Types, Tuple, e tipi primitivi complessi.
// - Se devi scrivere una libreria per altri, usa Interface (così possono estenderla con il merging).

// Le interfacce sono tue amiche. Usale per descrivere i tuoi dati!
