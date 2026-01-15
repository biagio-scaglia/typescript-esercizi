// 👋 Biagio Battle System!
// Qui si menano le mani con INTERFACCE e POLIMORFISMO.

// --- 1. L'INTERFACCIA NEMICO ---

interface Enemy {
    name: string;
    hp: number;
    attack(): number; // Ritorna il danno
    takeDamage(amount: number): void;
}

// --- 2. I MOSTRI CONCRETI ---

class Slime implements Enemy {
    name = "Slime Viscido";
    hp = 20;

    attack(): number {
        console.log(`* ${this.name} ti ingloba!`);
        return 5;
    }

    takeDamage(amount: number): void {
        this.hp -= amount;
        console.log(`* ${this.name} perde ${amount} HP. (Plop!)`);
    }
}

class Dragon implements Enemy {
    name = "Drago Antico";
    hp = 500;

    attack(): number {
        console.log(`* ${this.name} sputa fuoco!`);
        return 50;
    }

    takeDamage(amount: number): void {
        this.hp -= amount;
        console.log(`* ${this.name} ruggisce! (${this.hp} HP rimasti)`);
    }
}

// --- 3. IL SISTEMA DI COMBATTIMENTO (POLIMORFICO) ---

// Questa funzione se ne frega se è uno Slime o un Drago.
// Le basta sapere che è un 'Enemy'.
function battleRound(heroName: string, enemy: Enemy) {
    console.log(`--- ${heroName} VS ${enemy.name} ---`);
    
    // Eroe attacca
    enemy.takeDamage(10);

    // Nemico attacca (non importa quale nemico sia!)
    const dmg = enemy.attack();
    console.log(`${heroName} subisce ${dmg} danni!`);
}

const slime = new Slime();
const dragon = new Dragon();

battleRound("Biagio", slime);
battleRound("Biagio", dragon); // Ahi.

// Biagio dice: Tratta tutti allo stesso modo (polimorfismo), ma lascia che ognuno reagisca a modo suo!
