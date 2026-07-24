
let numero = Number(prompt("Inserisci un numero da 1 a 7:"));

function getGiornoDellaSettimana(giornoIndex) {
    switch (giornoIndex) {
        case 1:
            return "Lunedì";
        case 2:
            return "Martedì";
        case 3:
            return "Mercoledì";
        case 4:
            return "Giovedì";
        case 5:
            return "Venerdì";
        case 6:
            return "Sabato";
        case 7:
            return "Domenica";
        default:
            return "Errore"; // Corrisponde all'else finale!
    }
}

console.log(getGiornoDellaSettimana(numero));