# Portfolio Project Index - opis portfolio

## Nazwa projektu

Portfolio Project Index

## Typ projektu

Dashboard portfolio / indeks projektów / narzędzie rekrutacyjne.

## Krótki opis

Portfolio Project Index to aplikacja zbierająca dotychczasowe projekty portfolio w jednym dashboardzie.

Projekt pokazuje projekty 001-004, ich typy, technologie, wartość do CV, screenshoty i krótkie opisy gotowe do dalszego użycia w materiałach rekrutacyjnych.

## Cel portfolio

Ten projekt pełni rolę spinającą całą serię.

Jego zadaniem jest nie tylko pokazanie kolejnego dashboardu, ale też uporządkowanie materiałów pod:

- CV
- GitHub
- LinkedIn
- portfolio osobiste
- rozmowy rekrutacyjne

## Problem

Po stworzeniu kilku projektów portfolio łatwo stracić kontrolę nad tym:

- co dokładnie pokazuje każdy projekt
- jakie technologie zostały użyte
- które projekty są interaktywne
- które są dashboardami
- jakie screenshoty istnieją
- jak opisać projekt w CV
- jak uporządkować portfolio dla rekrutera

## Rozwiązanie

Portfolio Project Index zbiera najważniejsze informacje w jednym miejscu.

Aplikacja pokazuje:

- listę projektów
- typ projektu
- status
- technologie
- wartość portfolio
- opis projektu
- CV-ready line
- screenshoty
- filtry po typie projektu
- statystyki całego portfolio

## Zakres wersji v0.1

Aktualna wersja:

```text
PPI_v0.1_PROJECT_INDEX_DASHBOARD_WORKS_IN_BROWSER
```

Zakres:

- statyczna lista 4 projektów
- filtrowanie po typie
- statystyki portfolio
- lista technologii
- karty projektów
- opisy wartości
- linie do CV
- responsywny layout
- build produkcyjny

## Decyzje projektowe

| Decyzja | Uzasadnienie |
|---|---|
| Statyczne dane | szybki i stabilny MVP |
| Filtrowanie po typie | pokazuje interakcję i strukturę danych |
| Dashboard portfolio | porządkuje materiały pod CV |
| CV-ready line | przyspiesza późniejsze pisanie CV |
| Technologie jako tagi | ułatwiają szybkie skanowanie |
| Screenshoty jako tagi | pokazują kompletność pakietu portfolio |

## Co projekt pokazuje technicznie

### 1. React state

Projekt używa `useState` do aktywnego filtra typu projektu.

### 2. Derived data

Projekt używa `useMemo` do wyliczania listy projektów widocznych po filtrowaniu.

### 3. TypeScript

Projekt definiuje typy:

```text
ProjectType
ProjectStatus
Project
```

### 4. Data modeling

Każdy projekt zawiera:

- numer
- tytuł
- typ
- status
- technologie
- wartość portfolio
- opis
- linię do CV
- screenshoty

### 5. UI

Interfejs zawiera:

- hero
- panel savepointu
- statystyki
- filtr typów
- listę technologii
- karty projektów
- sekcję CV-ready line

## Co projekt pokazuje produktowo

Projekt ma jasny cel: uporządkować portfolio przed przygotowaniem CV.

To jest aplikacja pomocnicza, która jednocześnie pokazuje umiejętności frontendowe i realną organizację procesu rekrutacyjnego.

## Wartość do CV

Projekt można opisać jako:

```text
Portfolio Project Index - dashboard portfolio w Next.js, React i TypeScript, zbierający projekty, technologie, screenshoty i gotowe opisy do CV z filtrowaniem po typie projektu.
```

## Mocne strony projektu

- porządkuje całą serię projektów
- bezpośrednio wspiera przygotowanie CV
- pokazuje filtrowanie
- pokazuje strukturę danych
- prezentuje technologie i wartość projektów
- działa jako most między portfolio a wyprawką rekrutacyjną
- jest łatwy do rozwinięcia w główną stronę portfolio

## Ograniczenia

Wersja v0.1 nie zawiera jeszcze:

- linków do repozytoriów
- linków do screenshotów
- filtrowania po technologii
- widoku szczegółowego projektu
- automatycznego eksportu opisów
- prawdziwego hostingu

## Możliwe dalsze etapy

Wersja v0.2 może dodać:

- linki do repozytoriów
- linki do folderów screenshotów
- filtr po technologii
- widok szczegółowy projektu
- eksport opisów do Markdown
- sekcję "best projects for CV"
- przygotowanie jako główną stronę portfolio

## Podsumowanie portfolio

Portfolio Project Index jest projektem spinającym serię.

Pokazuje przejście od pojedynczych aplikacji do uporządkowanego systemu portfolio:

```text
projekty -> dane -> indeks -> filtrowanie -> CV-ready summaries -> wyprawka rekrutacyjna
```