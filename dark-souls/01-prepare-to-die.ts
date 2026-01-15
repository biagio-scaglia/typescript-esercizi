// ☀️ Praise the Type! Benvenuto a Lordran.
// Qui ogni errore è fatale. Strict Null Checks sono attivi.

// --- 1. TIPI BASE (LA MALEDIZIONE) ---

type Souls = number;
type Humanity = number;
type BonfireLevel = 1 | 2 | 3; // Estus max: 5, 10, 15...

interface Undead {
    name: string;
    souls: Souls;
    humanity: Humanity;
    isHollow: boolean;
    estusFlasks: number;
}

// --- 2. IL FALÒ (CHECKPOINT) ---

// Quando ti riposi, recuperi Estus ma i nemici respawnano (non simulato qui).
function restAtBonfire(player: Undead, level: BonfireLevel) {
    console.log("* Bonfire Lit *");
    player.estusFlasks = level * 5;
    console.log(`Estus ripristinate a ${player.estusFlasks}.`);
}

// --- 3. YOU DIED (LA CRUDA REALTÀ) ---

// Se muori, perdi anime e umanità. 
// A meno che tu non abbia l'anello del sacrificio (ma qui siamo hardcore).

function youDied(player: Undead): Undead {
    console.log("\nYOU DIED\n");
    
    // Ritorna un NUOVO oggetto (immutabilità parziale)
    // Mantieni il nome e hollow state, ma azzeri il resto.
    return {
        ...player,
        souls: 0,       // Perse per sempre (se non le recuperi)
        humanity: 0,    // Perse
        estusFlasks: 5, // Reset al minimo
        isHollow: true  // Diventi vuoto
    };
}

// --- 4. GAMEPLAY ---

let chosenUndead: Undead = {
    name: "Biagio il Cavaliere",
    souls: 5000,
    humanity: 2,
    isHollow: false,
    estusFlasks: 5
};

console.log("Stato iniziale:", chosenUndead);

// Combatte contro Capra Demon... e muore.
chosenUndead = youDied(chosenUndead);

console.log("Dopo la morte:", chosenUndead);

// Trova un'umanità e la usa al falò
function reverseHollowing(player: Undead) {
    if (player.humanity > 0) {
        player.isHollow = false;
        player.humanity -= 1;
        console.log("Humanity Restored.");
    } else {
        console.log("Non hai umanità (Item required).");
    }
}

// Biagio dice: In TypeScript, come in Dark Souls, la preparazione è tutto.
// Gestisci i tuoi 'null' e i tuoi 'undefined' prima che loro gestiscano te.
