
const pesoBagaglio=Number(prompt("inserisci il peso del bagaglio in kg"));
const locazione=categoria(pesoBagaglio)

function categoria(pesoBagaglio) {

   if (pesoBagaglio > 23) {
        return "Collo ingombrante";
    } else if (pesoBagaglio >= 10) {
        return "Bagaglio da stiva";
    } else {
        return "Bagaglio a mano";
    }
}
console.log(locazione);
