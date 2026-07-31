# Curavo Alpha v0.1

En responsiv Next.js-alpha med dashboard, medicinsøgning og filtre, produktsider med landesammenligning, interaktive behandlingsforløb og Curavo AI-demo.

> **Bemærk:** Alle priser, lagerstatusser og AI-svar er illustrative. Projektet yder ikke lægefaglig rådgivning.

## Kør lokalt

Du skal have Node.js 20.9 eller nyere installeret.

```bash
npm install
npm run dev
```

Åbn derefter `http://localhost:3000`.

Test produktionsversionen med:

```bash
npm run build
npm start
```

## Upload til GitHub

1. Opret et tomt repository på github.com (undlad README og `.gitignore`).
2. Udpak ZIP-filen og åbn en terminal i mappen `curavo-alpha`.
3. Kør kommandoerne herunder. Udskift URL'en med dit eget repository:

```bash
git init
git add .
git commit -m "Curavo Alpha v0.1"
git branch -M main
git remote add origin https://github.com/DIT-BRUGERNAVN/curavo-alpha.git
git push -u origin main
```

Alternativt kan du på GitHub vælge **Add file → Upload files** og trække alle udpakkede filer ind (undtagen `node_modules` og `.next`, hvis de findes).

## Deploy på Vercel

1. Log ind på [vercel.com](https://vercel.com) med din GitHub-konto.
2. Vælg **Add New → Project**.
3. Importér `curavo-alpha`-repositoryet.
4. Vercel registrerer automatisk Next.js. Behold standardindstillingerne:
   - Framework Preset: **Next.js**
   - Build Command: `next build`
   - Output Directory: `.next`
5. Klik **Deploy**. Der kræves ingen miljøvariabler til denne alpha.

## Indhold

- Next.js App Router, React og TypeScript
- Responsiv navigation og design
- Fire illustrative lægemidler med søgning og filtrering
- Statiske produktsider og prissammenligning for Danmark, Sverige og Tyskland
- Klikbart behandlingsforløb med fremdrift
- Lokal, regelbaseret Curavo AI-demo (ingen ekstern API-nøgle nødvendig)

## Videreudvikling

Data ligger i `lib/data.ts`. AI-demoens svar ligger i `app/ai/page.tsx`. En produktionsudgave bør hente verificerede data fra officielle kilder og have lægefaglig/juridisk kvalitetssikring.
