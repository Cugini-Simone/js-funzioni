// 1. Chiediamo l'età all'utente
let etaInserita = Number(prompt("Inserisci la tua età:"));

// 2. Chiamiamo la funzione e salviamo il risultato in una variabile
let risposta = calcolaFasciaEta(etaInserita);

// 3. Stampiamo il risultato
console.log(risposta);


// --- QUI SOTTO DEFINIAMO LA FUNZIONE ---

function calcolaFasciaEta(eta) {
    if (eta < 0) {
        return "Errore: inserisci un'età valida";
    } else if (eta < 18) {
        return "Minorenne";
    } else if (eta <= 35) {
        return "Giovane Adulto";
    } else if (eta <= 60) {
        return "Adulto";
    } else {
        return "Senior";
    }
}