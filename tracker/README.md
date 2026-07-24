# ESERCIZIO

Un tracker di spedizioni usa codici numerici. Scrivi una funzione che riceve un codice (1, 2, 3) e restituisce "In elaborazione" per 1, "Spedito" per 2, "Consegnato" per 3. Se il codice non esiste, restituisce "Stato sconosciuto".

## RAGIONAMENTO

- Chiedere all'utente di inserire un codice di spedizione e convertirlo in numero
- Definire la funzione stato che accetta il codice come parametro:
    - SE il codice è uguale a 1:
        - Restituire "In elaborazione"
    - ALTRIMENTI SE il codice è uguale a 2:
        - Restituire "Spedito"
    - ALTRIMENTI SE il codice è uguale a 3:
        - Restituire "Consegnato"
    - ALTRIMENTI (per qualsiasi altro numero o valore):
        - Restituire "Stato sconosciuto"
- Eseguire la funzione passando il codice dell'utente
- Stampare in console lo stato restituito