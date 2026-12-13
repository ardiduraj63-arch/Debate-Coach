# Debate Coach

**Debate Coach** është një aplikacion web edukativ që u mundëson nxënësve të zhvillojnë aftësitë e tyre të argumentimit, mendimit kritik dhe komunikimit përmes debatit me Inteligjencën Artificiale (AI).

Projekti zhvillohet javë pas jave, duke përfshirë planifikimin, dizajnimin, zhvillimin e ndërfaqes dhe integrimin e AI.

## Qëllimi i projektit

Qëllimi kryesor është krijimi i një platforme ku nxënësi mund të:

- Zgjedhë një temë debati.
- Lexojë përshkrimin dhe kategorinë e temës.
- Zgjedhë qëndrimin PRO ose KUNDËR.
- Zhvillojë një debat në tri raunde.
- Shikojë përmbledhjen dhe raportin e argumenteve.
- Përmirësojë aftësitë e argumentimit.

## Teknologjitë e përdorura

- HTML5 – Struktura e webfaqes
- CSS3 – Dizajni dhe përshtatja responsive
- JavaScript – Funksionalitetet interaktive
- Figma – Dizajnimi i wireframe
- Git dhe GitHub – Versionimi dhe ruajtja e projektit

**Teknologji për integrimin e AI:** PHP dhe OpenAI API.

## Java 1 – Planifikimi dhe Setup

Në javën e parë janë realizuar:

- Përcaktimi i qëllimit dhe funksionaliteteve të projektit.
- Planifikimi i tri raundeve të debatit.
- Përgatitja e tetë temave me qëndrime PRO/KUNDËR.
- Krijimi i wireframe në Figma për tri ekranet kryesore.
- Krijimi i strukturës fillestare të projektit.

### Tri raundet e debatit

1. **Argumenti hyrës:** Nxënësi paraqet qëndrimin dhe argumentet kryesore.
2. **Kundërpërgjigjja:** Nxënësi kundërshton argumentet e kundërshtarit virtual.
3. **Përmbyllja:** Nxënësi përmbledh argumentet kryesore dhe përfundon debatin.

## Java 2 – Faqja kryesore dhe zgjedhja e temës

Në javën e dytë janë realizuar:

- Ndërtimi i faqes hyrëse me titullin Debate Coach.
- Krijimi i butonit "Fillo një debat".
- Shfaqja e tetë temave në formë kartelash.
- Shtimi i titullit, përshkrimit dhe kategorisë për secilën temë.
- Hapja e detajeve të temës me klikim.
- Shfaqja e dy qëndrimeve PRO dhe KUNDËR.
- Mundësia që nxënësi të zgjedhë qëndrimin që dëshiron të mbrojë.
- Ruajtja e temës dhe qëndrimit përmes sessionStorage.
- Kalimi në faqen e debatit.
- Përshtatja e dizajnit për kompjuter, tablet dhe telefon.

### Tetë temat e debatit

| Nr. | Tema | Kategoria |
|---|---|---|
| 1 | Telefonat në shkollë | Teknologji |
| 2 | Detyrat e shtëpisë | Arsim |
| 3 | Uniformat shkollore | Arsim |
| 4 | Inteligjenca Artificiale | Teknologji |
| 5 | Rrjetet sociale | Shoqëri |
| 6 | Mësimi online | Arsim |
| 7 | Provimet tradicionale | Arsim |
| 8 | Java shkollore 4-ditore | Arsim |

## Struktura e projektit

```text
Debate-Coach/
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── topics.js
│       ├── main.js
│       ├── debate.js
│       └── summary.js
├── backend/
│   └── ai.php
├── index.html
├── debate.html
├── summary.html
├── README.md
└── .gitignore
```

*Folderi backend dhe fajlli ai.php janë pjesë e fazës së integrimit të AI dhe përdoren nëse kjo fazë është konfiguruar.*

## Si të ekzekutohet projekti

1. Shkarko ose klono repository.
2. Hape folderin në Visual Studio Code.
3. Për funksionalitetet e HTML, CSS dhe JavaScript, hape `index.html` përmes Live Server.
4. Për funksionalitetet që përdorin PHP, vendose projektin në `laragon/www` dhe hape përmes localhost.
5. Zgjidh temën, qëndrimin dhe fillo debatin.

Për përdorimin e OpenAI API nevojitet konfigurimi i veçantë i çelësit API si variabël mjedisi. Çelësat sekretë nuk duhet të publikohen në GitHub.

## Dizajni në Figma

[Shiko wireframe të Debate Coach](https://www.figma.com/design/2dZPJ5x923oZ4PbHfFwUHc)

Wireframe përmban:

- Ekranin e zgjedhjes së temës
- Ekranin e debatit
- Ekranin e përmbledhjes

## Zhvillimi i mëtejshëm

Projekti parashikon përmirësimin e tri raundeve, integrimin e AI reale, vlerësimin e argumenteve dhe përmirësimin e raportit të performancës.

## Statusi

- [x] Java 1 – Planifikimi dhe Setup
- [x] Java 2 – Faqja kryesore dhe zgjedhja e temës
- [ ] Integrimi dhe testimi përfundimtar i AI
- [ ] Testimi dhe dokumentimi përfundimtar

## Përfundim

Debate Coach synon të krijojë një mjedis interaktiv dhe edukativ ku nxënësit praktikojnë argumentimin, mësojnë të mbrojnë një qëndrim dhe zhvillojnë mendimin kritik.