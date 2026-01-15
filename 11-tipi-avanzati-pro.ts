// 👋 Biagio Mode: HARDCORE. Livello 11: Advanced Types.
// Se capisci questo, sei nell'1% dei dev TypeScript.

// --- 1. CONDITIONAL TYPES (Tipi con IF) ---

// Sintassi: T extends U ? Vero : Falso

type IsString<T> = T extends string ? "Sì, è stringa" : "No, non lo è";

type A = IsString<string>; // "Sì, è stringa"
type B = IsString<number>; // "No, non lo è"

// --- 2. EXTRACT & EXCLUDE (Filtrare le Union) ---

type Animali = "Cane" | "Gatto" | "Pesce" | "Uccello";
type Domestici = "Cane" | "Gatto";

// Voglio solo quelli che NON sono domestici
type Selvatici = Exclude<Animali, Domestici>; // "Pesce" | "Uccello"

// --- 3. MAPPED TYPES (Loop sui tipi) ---

// Vogliamo trasformare tutte le proprietà di un tipo in boolean?
interface UtenteDati {
    id: number;
    nome: string;
    email: string;
}

// [K in keyof T] significa: "Per ogni chiave K dentro T..."
type UtenteFlags = {
    [K in keyof UtenteDati]: boolean;
};

/*
Risultato:
{
    id: boolean;
    nome: boolean;
    email: boolean;
}
*/

// --- 4. TEMPLATE LITERAL TYPES (Stringhe magiche) ---

type Mondo = "World";
type Saluto = `Hello ${Mondo}`; // "Hello World"

type Colori = "red" | "blue";
type Sfumature = "light" | "dark";

// Combina tutto! 🤯
type Palette = `${Sfumature}-${Colori}`;
// "light-red" | "light-blue" | "dark-red" | "dark-blue"

// --- 5. INFER (L'investigatore privato) ---

// Vogliamo sapere cosa ritorna una funzione senza eseguirla.
type RitornoDi<T> = T extends (...args: any[]) => infer R ? R : never;

function dammiNumero(): number { return 42; }
function dammiStringa(): string { return "Biagio"; }

type T1 = RitornoDi<typeof dammiNumero>; // number
type T2 = RitornoDi<typeof dammiStringa>; // string

// Biagio dice: Questi strumenti servono molto nelle librerie (come React o Redux).
// Nella vita di tutti i giorni? Forse meno, ma fanno scena! 😎
