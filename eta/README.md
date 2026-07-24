# ESERCIZIO

Etichetta l'utente in base alla sua età. Sotto i 18 anni "Minorenne", "Giovane Adulto" tra 18 e 35, "Adulto" se tra 36 e 60, "Senior" oltre 60.


## RAGIONAMENTO

- Chiedere all'utente la propria età e convertirla in numero
- Definire la funzione calcolaFasciaEta che riceve come parametro il numero dell'età:
    - SE l'età è minore di 0:
        - Restituire ("return") "Errore: inserisci un'età valida"
    - ALTRIMENTI SE l'età è minore di 18:
        - Restituire "Minorenne"
    - ALTRIMENTI SE l'età è minore o uguale a 35:
        - Restituire "Giovane Adulto"
    - ALTRIMENTI SE l'età è minore o uguale a 60:
        - Restituire "Adulto"
    - ALTRIMENTI (per chi ha più di 60 anni):
        - Restituire "Senior"
- Chiamare la funzione passando l'età inserita dall'utente
- Stampare in console il messaggio restituito dalla funzione