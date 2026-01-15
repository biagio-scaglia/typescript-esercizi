// * vuoi passare un brutto momento?
// * ok. vediamo come gestiamo il tempo e... l'eterno ritorno.

// --- 1. UNION TYPES (FIGHT OR MERCY) ---

type Action = "FIGHT" | "ACT" | "ITEM" | "MERCY";

function handleTurn(action: Action): string {
    if (action === "FIGHT") {
        return "* (dodged)"; // * credi davvero che io stia fermo?
    }
    if (action === "MERCY") {
        return "* getttttted on.";
    }
    return "* ...";
}

console.log(handleTurn("FIGHT"));

// --- 2. ASYNC LOOP (BAD TIME) ---

function wait(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function badTime() {
    console.log("* it's a beautiful day outside.");
    await wait(1000);
    console.log("* birds are singing, flowers are blooming...");
    await wait(1000);
    console.log("* on days like this, kids like you...");
    await wait(2000);
    console.log("* SHOULD BE BURNING IN HELL.");
    
    // * throw new Error("MEGALOVANIA STARTS PLAYING");
}

// badTime(); // * decommenta se hai il coraggio.

// --- 3. NEVER TYPE (RESET) ---

// * a volte, il gioco non finisce mai davvero.
function trueReset(): never {
    while (true) {
        console.log("* loading save file...");
    }
}

// * ma ehi, prendiamocela comoda. andiamo da grillby's?
