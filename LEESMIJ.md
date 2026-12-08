# Avondgebeden in de Oosterheemkerk – rooster 2027

Een eenvoudige website met het rooster van de avondgebeden. Bezoekers kunnen linksonder op **Beschikbaarheid** drukken, hun naam invullen bij voorganger of pianist en opslaan. Met het vinkje "ook lezingen bewerken" kunnen ook de lezingen en psalmverzen worden aangepast. Een leeg lezingveld zet de standaardlezing terug.

## Inhoud

| Bestand | Wat het doet |
|---|---|
| `index.html` | De pagina, met het volledige leesrooster van 2027 |
| `netlify/functions/rooster.mjs` | Leest en bewaart de ingevulde namen (`/api/rooster`) |
| `package.json` | Laat Netlify de opslagmodule `@netlify/blobs` installeren |
| `netlify.toml` | Instellingen voor Netlify |

De ingevulde namen worden bewaard in **Netlify Blobs** (onderdeel van Netlify, geen aparte database nodig).

## Online zetten

Let op: slepen naar Netlify Drop werkt hier **niet**, omdat de site een functie bevat. Kies een van deze twee manieren:

**A. Via GitHub (aanbevolen)**
1. Zet deze map in een GitHub-repository.
2. Netlify → *Add new site* → *Import an existing project* → kies de repository.
3. Build command leeg laten, publish directory `.` → *Deploy*.

**B. Via de Netlify CLI**
1. `npm install -g netlify-cli`
2. In deze map: `netlify login`, dan `netlify deploy --prod`.

## Toegangscode (aanbevolen)

Zonder code kan iedereen met de link namen invullen of wissen. Stel een code in via
*Site configuration → Environment variables → Add a variable*:

- Key: `EDIT_CODE`
- Value: een zelfgekozen code

Deploy daarna opnieuw. Wie op Beschikbaarheid drukt, moet dan eerst de code invoeren; pas als die klopt, verschijnen de invulvelden. De browser onthoudt een juiste code.

## Lettertypes (Adobe Fonts)

De pagina laadt Beaufort Pro en Profile Pro via Adobe Fonts (kit `nsr2umj`). Voeg het Netlify-adres van de site (bijv. `avondgebeden.netlify.app`) en een eventueel eigen domein toe aan de domeinen van die kit in Adobe Fonts, anders worden de letters niet geladen en valt de pagina terug op Georgia en Arial.

## Volgend jaar

Het rooster staat in `index.html` in de lijst `BASIS` (één regel per donderdag). De namen worden per datum opgeslagen onder de sleutel `rooster-2027`; pas voor een nieuw jaar die sleutel en de datumcontrole (`2027-`) in `rooster.mjs` aan.
