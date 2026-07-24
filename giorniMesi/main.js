let month = Number(prompt("inserisci il mese"));


const daysInMonth = getDaysByMonth(month);

console.log(daysInMonth);

function getDaysByMonth(monthIndex) {

    if (monthIndex < 1 || monthIndex > 12) {
        console.log('Valore non valido');
    }

    const year = 2028;



    // switch (monthIndex) {
    //     case 1: return 31;
    //     case 2: return 28;
    //     case 3: return 31;
    //     case 4: return 30;
    //     case 5: return 31;
    //     case 6: return 30;
    //     case 7: return 31;
    //     case 8: return 31;
    //     case 9: return 30;
    //     case 10: return 31;
    //     case 11: return 30;
    //     case 12: return 31;
    //     default: return 'Mese non valido';
    // }

    // if (monthIndex === 1) {
    //     return "il mese è Geannio e ha 31 giorni";
    // } else if (monthIndex === 2) {
    //     if (year % 4 === 0) {
    //         return "il mese è Febbraio e ha 29 giorni";
    //     } else {
    //         return "il mese è Febbraio e ha 28 giorni";
    //     }
    // }
    // else if (monthIndex === 3) {
    //     return "il mese è Marzo e ha 31 giorni";
    // }
    // else if (monthIndex === 4) {
    //     return "il mese è Aprile e ha 30 giorni";
    // }
    // else if (monthIndex === 5) {
    //     return "il mese è Maggio e ha 31 giorni";
    // }
    // else if (monthIndex === 6) {
    //     return "il mese è Giugno e ha 30 giorni";
    // }
    // else if (monthIndex === 7) {
    //     return "il mese è Luglio e ha 31 giorni";
    // }
    // else if (monthIndex === 8) {
    //     return "il mese è Agosto e ha 31 giorni";
    // }
    // else if (monthIndex === 9) {
    //     return "il mese è Settembre e ha 30 giorni";
    // }
    // else if (monthIndex === 10) {
    //     return "il mese è Ottobre e ha 31 giorni";
    // }
    // else if (monthIndex === 11) {
    //     return "il mese è Novembre e ha 30 giorni";
    // }
    // else if (monthIndex === 12) {
    //     return "il mese è Dicembre e ha 31 giorni";
    // }
}

