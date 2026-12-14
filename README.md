# Veritas Security

Nederlandstalig redesign voor [Veritas Security](https://veritassecurity.nl/) uit Hengelo. De statische Astro-site bevat acht diensten, drie vacatures, een bedrijfspagina, contact en een offerteaanvraag. De homepage heeft een handmatig bedienbare carrousel met veegbediening.

[Desktopvoorbeeld](docs/desktop.png) · [Mobiel voorbeeld](docs/mobiel.png)

![Homepage op desktop](docs/desktop.png)

## Lokaal ontwikkelen

Gebruik Node.js 24 LTS of een compatibele versie met npm. De ontwikkelserver toont het lokale adres in de terminal.

```sh
npm ci
npm run dev
```

## Controleren en bouwen

```sh
npm run check
npx playwright install chromium
npm test
npm run preview
```

De tests bouwen de site en controleren interne links, afbeeldingen, navigatie, de carrousel en formulieren in Chromium. De tests versturen geen echte berichten. Met `CHROMIUM_PATH` kies je eventueel een eigen Chromium-installatie. Gebruik `npm run build` om alleen de statische bestanden in `dist/` te genereren.

## Inhoud aanpassen

- In `src/data.ts` staan de contactgegevens, diensten en URL's.
- In `src/jobs.ts` staan de vacatures.
- De pagina's en de gedeelde navigatie staan in `src/pages/` en `src/layouts/Site.astro`.
- De vormgeving staat in `src/styles/global.css` en in de Astro-componenten. DM Sans en de foto's worden lokaal geladen.

## Formulieren

Standaard opent de bezoeker een ingevulde e-mail en verstuurt deze zelf. Als er geen mailprogramma beschikbaar is, kan de bezoeker de gegevens kopiëren. Sollicitaties gaan per e-mail.

Voor rechtstreekse verzending kun je voor de build in `.env` een openbaar formulieradres instellen, bijvoorbeeld `PUBLIC_FORM_ENDPOINT=/api/contact`. De ontvangende service moet je apart aanbieden. Het adres is zichtbaar in de browser, dus gebruik hiervoor geen geheime sleutel.

De service ontvangt een POST met `multipart/form-data` en de velden `Onderwerp`, `Naam`, `E-mail`, `Telefoon`, `Bericht` en bij een offerte ook `Dienst` en `Locatie`. Geef alleen na succesvolle verwerking een 2xx-status terug. Controleer invoer op de server en stel daar de ontvanger en spambescherming in.

## Voor publicatie

Dit is een redesign en geen volledige WordPress-migratie. De lege blog, alle lokale landingspagina's en het volledige referentiearchief zijn niet gemigreerd. De links naar privacybeleid, algemene voorwaarden en klachtenregeling verwijzen naar de bestaande site. Behoud deze routes bij een domeinwissel of verhuis de inhoud mee. Controleer ook de actuele vacatures, het formulieradres en de gebruiksrechten van het beeldmateriaal.

De bedrijfsinformatie, de klantreferentie en de bedrijfsfoto's komen van [Veritas Security](https://veritassecurity.nl/). Het beeld op de eerste dia is met AI gemaakt en het logo is als SVG nagetekend. Het ontwerp gebruikt DM Sans en Lucide-pictogrammen.
