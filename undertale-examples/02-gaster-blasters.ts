// * parliamo di attacchi.
// * ne ho un paio. niente di che.

// --- 1. CLASSI ASTRATTE (LO SCHELETRO... LETTERALMENTE) ---

abstract class Attack {
    damage: number;

    constructor(damage: number) {
        this.damage = damage;
    }

    // * ogni attacco deve fare qualcosa.
    abstract execute(): void;
}

// --- 2. GASTER BLASTER (EREDITARIETÀ) ---

class GasterBlaster extends Attack {
    size: "small" | "medium" | "large";

    constructor(size: "small" | "medium" | "large") {
        super(10); // * fa male, fidati.
        this.size = size;
    }

    execute(): void {
        console.log(`* (Gaster Blaster ${this.size} fires!) BOOM.`);
    }
}

// --- 3. BONE ATTACK (OSSA) ---

class Bone extends Attack {
    color: "white" | "blue" | "orange";

    constructor(color: "white" | "blue" | "orange") {
        super(1); // * il danno dipende dal KR.
        this.color = color;
    }

    execute(): void {
        if (this.color === "blue") {
            console.log("* (Blue bone) don't move.");
        } else if (this.color === "orange") {
            console.log("* (Orange bone) keep moving.");
        } else {
            console.log("* (Bone flies at you).");
        }
    }
}

const blaster = new GasterBlaster("large");
blaster.execute(); // * BOOM.

const bone = new Bone("blue");
bone.execute(); // * don't move.
