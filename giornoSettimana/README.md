# ESERCIZIO

Un calendario digitale deve mostrare il giorno esteso. Scrivi una funzione che riceve un numero da 1 a 7 e restituisce il nome del giorno corrispondente (1 = Lunedì, ..., 7 = Domenica). Se il numero non è valido, restituisce "Errore".


## RAGIONAMENTO

- Chiedere all'utente di inserire un numero
- Convertire l'input in tipo numerico
- Definire la funzione `getGiornoDellaSettimana` che riceve il numero inserito:
    - Valutare il numero tramite il blocco `switch`:
        - CASO 1: Ritornare "Lunedì"
        - CASO 2: Ritornare "Martedì"
        - CASO 3: Ritornare "Mercoledì"
        - CASO 4: Ritornare "Giovedì"
        - CASO 5: Ritornare "Venerdì"
        - CASO 6: Ritornare "Sabato"
        - CASO 7: Ritornare "Domenica"
        - DEFAULT (per tutti i valori diversi da 1-7): Ritornare "Errore"
- Stampare in console il risultato restituito dalla funzione