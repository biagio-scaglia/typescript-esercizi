// 👋 Ciao ciao! Biagio è tornato per spiegare: LE CLASSI (OOP).
// Se vieni da Java o C#, ti sentirai a casa.
// Se vieni solo da JavaScript... preparati, si fa sul serio.

// --- 1. UNA CLASSE SEMPLICE ---

class Automobile {
    // Proprietà
    marca: string;
    modello: string;

    // Costruttore: la prima cosa che viene eseguita quando crei l'auto
    constructor(marca: string, modello: string) {
        this.marca = marca;
        this.modello = modello;
    }

    // Metodo (una funzione dentro la classe)
    suonaClacson(): void {
        console.log("Beeeep! Sono una " + this.marca);
    }
}

// Creiamo un oggetto (istanza) dalla classe
const autoDiBiagio = new Automobile("Fiat", "Panda");
autoDiBiagio.suonaClacson(); // Output: Beeeep! Sono una Fiat

// --- 2. PRIVATE, PUBLIC, PROTECTED ---

// Possiamo nascondere le cose. Si chiama "Incapsulamento" (parolone da usare alle feste).

class ContoBancario {
    public intestatario: string; // Tutti possono vederlo
    private saldo: number;       // 🔒 SOLO la classe stessa può toccarlo

    constructor(nome: string, soldiIniziali: number) {
        this.intestatario = nome;
        this.saldo = soldiIniziali;
    }

    // Per vedere il saldo, devo chiedere permesso a questo metodo
    getSaldo(): string {
        return "Fatti i fatti tuoi... ok, hai: " + this.saldo + " euro";
    }

    deposita(soldi: number): void {
        if (soldi > 0) {
            this.saldo += soldi;
        }
    }
}

const mioConto = new ContoBancario("Biagio", 100);
console.log(mioConto.intestatario); // ✅ OK
// console.log(mioConto.saldo); // ❌ ERRORE! È privato! Non puoi sbirciare!
console.log(mioConto.getSaldo()); // ✅ Questo è il modo corretto.

// --- 3. EREDITARIETÀ (Inheritance) ---

class MacchinaSportiva extends Automobile {
    modalitaTurbo: boolean = false;

    attivaTurbo() {
        this.modalitaTurbo = true;
        console.log("Vroooom! Turbo attivo!");
    }
}

const ferrari = new MacchinaSportiva("Ferrari", "Testarossa");
ferrari.suonaClacson(); // Usa il metodo di papà 'Automobile'
ferrari.attivaTurbo();  // Usa il suo metodo speciale
