# Westcoast Education

En kurswebb för utbildningsföretaget Westcoast Education. Inlämningsuppgift i kursen JavaScript, BCU26D.

## Starta applikationen

Applikationen använder JavaScript-moduler och behöver därför köras via en webbserver.

1. Öppna mappen i VS Code
2. Högerklicka på `index.html` och välj **Open with Live Server**

Det finns ett färdigt konto att logga in med: `anna@example.com` och lösenordet `anna123`.

## Steg 1: Kurser och bokning

- Startsidan visar vilka vi är och de populära kurserna
- Kurssidan visar populära och aktuella kurser
- Detaljsidan visar kurstitel, kursnummer, antal dagar, startdatum, bild, pris och om kursen ges i klassrum eller på distans
- Bokningen kräver att man loggar in eller skapar ett konto

## Steg 2: Administration

- Lägg till nya kurser med titel, kursnummer, antal dagar och kostnad
- Startdatum, kursform och beskrivning anges också, eftersom detaljsidan visar dem
- Se vilka kunder som har bokat varje kurs

## Struktur

```
index.html     startsidan
assets/        gemensam css
data/          kurser, kunder och bokningar som arrayer
scripts/       funktioner som flera sidor använder
pages/         en mapp per sida med html, css och js
```

Kurser, kunder och bokningar ligger som arrayer i `data/`. Det som läggs till i webbläsaren sparas i `localStorage`.

## Begränsningar

Detta är ett proof of concept utan server. Inloggningen är simulerad, lösenord sparas i klartext i webbläsaren och adminsidan är öppen för alla. Använd därför inte ett riktigt lösenord.

Bilderna kommer från [Unsplash](https://unsplash.com) och ikonerna från [Ionicons](https://ionic.io/ionicons).
