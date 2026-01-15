// 👋 Ultima lezione con Biagio! Coraggio!
// Parliamo di ASYNC e AWAIT. Ovvero: come gestire le cose lente (tipo scaricare dati da internet).

// --- 1. LE PROMISE (Promesse) ---

// Una Promise è come quando ordini la pizza.
// Non ce l'hai subito. Ti danno uno scontrino (la Promise).
// In futuro, la pizza arriverà (resolve) oppure il pizzaiolo ti dirà che è finita la farina (reject).

const ordinaPizza = (): Promise<string> => {
    return new Promise((resolve, reject) => {
        console.log("🍕 Pizza in forno...");
        setTimeout(() => {
            const successo = true; // Facciamo finta che vada tutto bene
            if (successo) {
                resolve("Ecco la tua Margherita!");
            } else {
                reject("Forno rotto! Niente pizza.");
            }
        }, 2000); // Ci mette 2 secondi
    });
};

// --- 2. OLD SCHOOL: .then() ---

// ordinaPizza().then((pizza) => {
//     console.log(pizza);
// }).catch((errore) => {
//     console.error(errore);
// });

// --- 3. NEW SCHOOL: ASYNC / AWAIT (Molto più bello!) ---

// 'async' dice: "questa funzione gestisce il tempo".
// 'await' dice: "fermati qui e aspetta che finisca, poi vai avanti".

async function cena() {
    console.log("Ho fame! Ordino.");

    try {
        // Qui il codice si PAUSA finché la pizza non è pronta!
        const pizza = await ordinaPizza();
        console.log("Gnam! Mangio: " + pizza);
    } catch (errore) {
        console.log("Oh no: " + errore);
    }

    console.log("Cena finita (o saltata).");
}

cena();

// Ricorda: puoi usare 'await' SOLO dentro una funzione 'async'.
// Biagio ti saluta! Grazie per aver seguito il corso! 🎉
