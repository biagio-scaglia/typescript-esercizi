// 👋 Biagio livello leggenda. Livello 16-20: MASTERY.
// Qui parliamo di architettura e testing. Roba da Senior.

// --- 1. TEST TYPE-SAFE ---

// Quando testi, vuoi che anche i test siano tipizzati.
// Immagina di mockare (fingere) un database.

interface Database {
    salva(id: string, dato: any): void;
}

// Un mock tipizzato parzialmente
const mockDB: Partial<Database> = {
    salva: (id) => console.log(`Finto salvataggio ${id}`)
};
// Se cambio l'interfaccia Database, il mio test si rompe (BENE!).

// --- 2. BRANDED TYPES (NOMINAL TYPING) ---

// TypeScript è "Structural" (se ha la forma di un'anatra, è un'anatra).
// Ma a volte vuoi distinguere due stringhe uguali (es. ID Utente vs ID Prodotto).

type UserID = string & { __brand: "UserID" };
type ProductID = string & { __brand: "ProductID" };

function creaUserID(id: string): UserID {
    return id as UserID;
}

function cancellaUtente(id: UserID) { /* ... */ }

const uID = creaUserID("user_123");
const pID = "prod_999" as ProductID;

cancellaUtente(uID); // ✅ OK
// cancellaUtente(pID); // ❌ ERRORE! Anche se sono stringhe, TS le distingue!

// --- 3. IMMUTABILITÀ PROFONDA ---

// Vuoi che un oggetto sia totalmente bloccato?
type DeepReadonly<T> = {
    readonly [P in keyof T]: DeepReadonly<T[P]>;
};

interface ConfigComplessa {
    server: {
        port: number;
    }
}

const configSicura: DeepReadonly<ConfigComplessa> = {
    server: { port: 8080 }
};

// configSicura.server.port = 3000; // ❌ ERRORE! Nemmeno i figli si toccano.

// --- CONGRATULAZIONI! ---
// Hai finito il percorso con Biagio.
// Ora la strada è tua. Codice pulito, tipi stretti e never give up! 🚀
