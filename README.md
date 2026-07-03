# Portfolio Project Index

Portfolio Project Index to dashboard zbierający projekty portfolio 001-004 w jednym miejscu.

Projekt pokazuje listę aplikacji, typy projektów, technologie, wartość portfolio, screenshoty i gotowe linie opisowe do przyszłego CV.

## Aktualny status

```text
PPI_v0.1_PROJECT_INDEX_DASHBOARD_WORKS_IN_BROWSER
```

Status:

```text
Dzialajace MVP portfolio
```

## Cel projektu

Celem projektu jest uporządkowanie dotychczasowych projektów portfolio i przygotowanie bazy pod:

- nowe CV
- profil GitHub
- LinkedIn
- portfolio osobiste
- rozmowy rekrutacyjne
- pełną wyprawkę do szukania pracy

## Projekty w indeksie

| Nr | Projekt | Typ |
|---|---|---|
| 001 | Kontinuum HUD App | UI Concept |
| 002 | Research Desk | Dashboard |
| 003 | Kontinuum Kitchen | Interactive App |
| 004 | Job Application Tracker | Recruitment Tool |

## Główne funkcje

- lista projektów portfolio
- filtrowanie po typie projektu
- statystyki portfolio
- lista technologii
- wartość projektu do portfolio
- gotowe linie opisowe do CV
- informacje o screenshotach
- responsywny layout
- dashboard przygotowany pod rekrutację

## Technologie

- Next.js
- React
- TypeScript
- CSS
- Turbopack

## Struktura projektu

```text
app/
├── globals.css
├── layout.tsx
└── page.tsx
```

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Adres lokalny:

```text
http://localhost:3000
```

## Build produkcyjny

```bash
npm run build
```

## Co pokazuje projekt

| Obszar | Co pokazuje |
|---|---|
| React | stan aplikacji i filtrowanie |
| TypeScript | typy projektów, statusów i danych |
| UI | dashboard portfolio |
| Logika | filtrowanie, liczenie technologii i statystyk |
| Produkt | organizację portfolio pod CV |
| Rekrutacja | gotowe opisy projektów do dalszego użycia |

## Decyzje projektowe

Projekt jest celowo statyczny.

Wersja v0.1 nie używa backendu ani bazy danych, ponieważ jej celem jest:

- uporządkowanie portfolio
- szybki build
- czytelna prezentacja projektów
- przygotowanie materiału pod CV
- pokazanie filtrowania i pracy z danymi
- łatwa rozbudowa w kolejnych wersjach

## Możliwe dalsze rozwijanie

- dodanie linków do repozytoriów
- dodanie linków do screenshotów
- localStorage dla notatek
- eksport listy projektów do Markdown
- filtr po technologii
- filtr po statusie
- widok szczegółów projektu
- wersja jako główna strona portfolio

## Autorstwo

Projekt przygotowany jako część serii aplikacji portfolio budowanych pod nowe CV i wyprawkę rekrutacyjną.