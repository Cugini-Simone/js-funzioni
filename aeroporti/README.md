# ESERCIZIO

In aeroporto, i bagagli hanno categorie precise. Scrivi una funzione che riceve il peso in kg e restituisce "Bagaglio a mano" se >= 10kg, "Bagaglio da stiva" se >= 23kg, "Collo ingombrante" se superiore.

## RAGIONAMENTO

- Chiedere all'utente di inserire il peso del bagaglio in kg e convertirlo in numero
- Chiamare la funzione `categoria` passando il peso inserito
- All'interno della funzione, controllare le condizioni 
    - SE il peso è maggiore di 23 kg:
        - Restituire "Collo ingombrante"
    - ALTRIMENTI SE il peso è maggiore o uguale a 10 kg:
        - Restituire "Bagaglio da stiva"
    - ALTRIMENTI (per tutti i pesi inferiori a 10 kg):
        - Restituire "Bagaglio a mano"
- Salvare il testo restituito dalla funzione nella variabile `locazione`
- Stampare il risultato in console