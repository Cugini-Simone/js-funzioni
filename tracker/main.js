let codice = Number(prompt("Inserisci il codice di spedizione (1, 2 o 3):"));

let risposta = stato(codice);
console.log(risposta);

function stato(codiceSpedizione) {
    if (codiceSpedizione === 1) {
        return "In elaborazione";
    } else if (codiceSpedizione === 2) {
        return "Spedito";
    } else if (codiceSpedizione === 3) {
        return "Consegnato";
    } else {
        return "Stato sconosciuto";
    }
}