// * heya.
// * soy sans. sans el esqueleto.
// * mira esto. codigo tipado. genial, eh?

// --- 1. READONLY STATS (PIGRIZIA ASSOLUTA) ---

interface Monster {
    readonly name: string;
    readonly hp: number; // * non puoi cambiarlo. è 1.
    def: number;
    atk: number;
}

const sans: Monster = {
    name: "Sans",
    hp: 1, // * yup. solo uno.
    def: 1,
    atk: 1
};

// sans.hp = 100; // ❌ ERRORE.
// * non provarci nemmeno, kid.
// * le mie stat sono quel che sono.

// --- 2. INTERFACE ESTESE (PAPYRUS È MEGLIO) ---

interface BossMonster extends Monster {
    specialAttack: string;
}

const papyrus: BossMonster = {
    name: "Papyrus",
    hp: 680,
    def: 20,
    atk: 20,
    specialAttack: "Blue Attack"
};

console.log(`* mio fratello ${papyrus.name} è molto più forte.`);
console.log(`* io ho ${sans.hp} hp. sufficienti.`);
