// 👋 Biagio nel mondo reale! Livello 13-15: TypeScript al lavoro.
// Qui vediamo come si usa TS quando devi fatturare.

// --- 1. MIGRAZIONE DAL JAVASCRIPT ---

// Hai un progetto vecchio in JS? Non devi riscriverlo tutto.
// Aggiungi // @ts-check in cima a un file JS per attivare i controlli di TS!

// @ts-check
// let numero = "ciao"; // TS ti darebbe errore anche in un file .js!

// --- 2. TYPESCRIPT NEL FRONTEND (React Example) ---

// Immagina un componente (non serve React installato per capire il tipo).

interface BottoneProps {
    etichetta: string;
    onClick: (evento: any) => void; // 'any' qui è brutto, usiamo il tipo vero!
    // onClick: (evento: MouseEvent) => void; // Meglio!
}

const BottoneSimulato = (props: BottoneProps) => {
    console.log(`Disegno bottone: ${props.etichetta}`);
};

// --- 3. TYPESCRIPT NEL BACKEND (Node/Express Example) ---

// Quando ricevi dati dal nulla (API), non fidarti.
// Usa librerie come 'Zod' per validare, ma qui facciamo a mano.

interface RichiestaUtente {
    body: {
        username: string;
        anni: number;
    }
}

function gestisciLogin(req: RichiestaUtente) {
    // TypeScript sa che req.body ha username e anni.
    // Se provi req.body.password ti ferma!
    console.log("Login per: " + req.body.username);
}

// --- 4. ASSEGNAZIONE DI TIPI A LIBRERIE ESTERNE ---

// A volte usi una libreria vecchia che non ha tipi.
// Puoi creare un file '.d.ts' per dirgli che tipi ha.
// declare module "vecchia-libreria" {
//     export function faiCose(): void;
// }

// Biagio dice: TS brilla proprio qui. Ti salva dai bug stupidi tipo "cannot read property of undefined".
