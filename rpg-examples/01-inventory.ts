// 👋 Biagio RPG Edition!
// Benvenuto nel "Bag of Holding". Qui usiamo i GENERICS per gestire l'inventario.

// --- 1. L'OGGETTO GENERICO ---

interface Item {
    id: number;
    name: string;
    weight: number;
}

interface Weapon extends Item {
    damage: number;
}

interface Potion extends Item {
    healAmount: number;
}

// --- 2. L'INVENTARIO (LA CLASSE GENERICA) ---

// <T extends Item> significa: "Accetto solo cose che hanno id, name e weight".
class Inventory<T extends Item> {
    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
        console.log(`+ Aggiunto: ${item.name}`);
    }

    getItem(id: number): T | undefined {
        return this.items.find(i => i.id === id);
    }

    getTotalWeight(): number {
        return this.items.reduce((total, item) => total + item.weight, 0);
    }
}

// --- 3. UTILIZZO ---

// Inventario per sole armi
const armory = new Inventory<Weapon>();
armory.addItem({ id: 1, name: "Spada di Legno", weight: 2, damage: 5 });
// armory.addItem({ id: 2, name: "Pozione", weight: 0.5, healAmount: 20 }); // ❌ ERRORE! Non è un Weapon.

// Inventario misto (se usiamo Item come base)
const bag = new Inventory<Item>();
bag.addItem({ id: 1, name: "Sasso", weight: 1 });
bag.addItem({ id: 3, name: "Pozione Rossa", weight: 0.5 }); // ✅ Potion rispetta Item (duck typing)

console.log("Peso totale borsa:", bag.getTotalWeight());

// Biagio dice: I generics salvano la vita quando devi riutilizzare la logica come uno zaino!
