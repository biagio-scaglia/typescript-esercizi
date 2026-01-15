// 👋 Sei arrivato fin qui? Grande! Io sono Biagio e ora affrontiamo il boss finale:
// I GENERICS (<T>). 🧊
// Sembrano difficili, ma in realtà sono solo delle etichette flessibili.

// --- 1. IL PROBLEMA SENZA GENERICS ---

// Vuoi una funzione che restituisce quello che le passi.
// function dammiIndietro(valore: any): any { return valore; }
// Usare 'any' fa schifo (ricordi?). Perdi il controllo dei tipi.

// --- 2. LA SOLUZIONE: GENERICS ---

// Immagina <T> come una variabile per i TIPI, non per i valori.
// Quando chiami la funzione, T diventa il tipo che hai passato.

function scatolaMagica<T>(contenuto: T): T {
    console.log("Sto impacchettando qualcosa...");
    return contenuto;
}

// Se passo una stringa, T diventa 'string'
const parola = scatolaMagica<string>("Ciao");
// parola è di tipo string!

// Se passo un numero, T diventa 'number'
const numero = scatolaMagica<number>(123);
// numero è di tipo number!

// TypeScript è furbo, spesso non serve nemmeno scriverlo:
const booleano = scatolaMagica(true); // Capisce da solo che T è boolean!

// --- 3. GENERICS CON LE INTERFACCE ---

// Puoi fare scatole per qualsiasi cosa.

interface RispostaAPI<T> {
    dati: T;
    errore: boolean;
}

interface UtenteWeb {
    nome: string;
}

interface Prodotto {
    prezzo: number;
}

// Una risposta che contiene un Utente
const rispostaUtente: RispostaAPI<UtenteWeb> = {
    dati: { nome: "Biagio" },
    errore: false
};

// Una risposta che contiene un Prodotto
const rispostaProdotto: RispostaAPI<Prodotto> = {
    dati: { prezzo: 99.99 },
    errore: false
};

// Hai visto? Abbiamo riutilizzato 'RispostaAPI' per due cose diverse senza usare 'any'!
// Questa è la potenza dei Generics. Flessibilità + Sicurezza.
