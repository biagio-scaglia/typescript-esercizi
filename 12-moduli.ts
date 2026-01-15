// 👋 Biagio alla logistica! Livello 12: MODULI e ORDINE.
// Basta scrivere tutto in un file. Impariamo a organizzare.

// --- 1. EXPORT (METTERE IN VETRINA) ---

// Se vuoi usare una funzione altrove, devi esportarla.
export const PI_GRECO = 3.14;

export function calcolaCerchio(raggio: number): number {
    return PI_GRECO * raggio * raggio;
}

// Puoi anche esportare interfacce!
export interface Configurabile {
    conf: string;
}

// --- 2. IMPORT (COMPRARE DALLA VETRINA) ---

// In un altro file faresti:
// import { PI_GRECO, calcolaCerchio } from "./12-moduli";

// Oppure rinominando:
// import { calcolaCerchio as cerchio } from "./12-moduli";

// --- 3. EXPORT DEFAULT (IL PIATTO PRINCIPALE) ---

// Ogni file può avere UN SOLO default export.
export default class GestoreModuli {
    static log() { console.log("Sono il modulo principale!"); }
}

// Importazione: import Gestore from "./12-moduli"; (senza graffe!)

// --- 4. BARREL FILES (INDEX.TS) ---

// I "Barrel files" sono file chiamati 'index.ts' che raccolgono tutto.
// Esempio in una cartella 'utils':
// export * from "./date";
// export * from "./stringhe";

// Così puoi importare tutto da 'utils' in un colpo solo!

// --- Biagio Tips ---
// - Preferisci 'export' nominali (con le graffe) per refactoring più facili.
// - Non usare troppi 'export default', a volte confondono.
