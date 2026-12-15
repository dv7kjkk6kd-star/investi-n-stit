# Kontext projektu (předáno z chatu v Claude)

> **Stav od 15. 12. 2026:** tahle složka je `model/kod/` v repozitáři investi-n-stit (Investiční štít). Repozitář portfolio-risk-engine je smazaný a web „Milion pod tlakem“ taky: jeho stránky jsou teď přímo ve štítu (`#riziko`, `#krize`, kalkulačka bytu, metodika v `#pravidla`). Web čte výsledky z `model/data.js`, který zapisuje `python site/build.py`. Hračky jsou v `model/riziko.js`. Popis souborů níž, který mluví o index.html, riziko/, krize/, app.js a style.css, je historický.


Uživatel: Daniel (Instagram @d.toman39). Píše česky, odpovídej česky. Zajímá ho
osobní finance, investování, trading a jak vydělávat s pomocí AI/Clauda.
Nejsi finanční poradce: dávej fakta a výpočty, ne doporučení k nákupu.

## Co se v chatu udělalo

1. Prošli jsme 269 účtů, které sleduje na Instagramu, a vybrali finanční a AI účty.
   Nejdůležitější AI/Claude účty: @nishantaqc (finance + AI), @muzikant.ai
   (AI po česku, návody na Clauda), @nicholas.puru (AI automatizace pro firmy).
2. Z jejich příspěvků jsme sestavili nápady. Uživatel zvolil č. 1 a č. 4:
   - **Č. 1 – finanční skilly (HOTOVO):** `company-valuation`, `forward-risk`,
     `diversification`, upravené z himself65/finance-skills a
     joellewis/finance_skills (MIT). Uložené v jeho účtu a kopie v `.claude/skills/`.
   - **Č. 4 – projekt do CV (HOTOVO, tento repozitář):** model rizika portfolia
     za 1 mil. Kč (VaR/ES čtyřmi metodami, rozklad rizika, backtest, stress testy).
3. Další nápady, na které zatím nedošlo:
   - 2: backtest strategie (OpenBB, Qlib, TradingAgents) jen na demo účtu, ne ostrý účet
   - 3: prodávat AI služby malým firmám (AI recepční přes Claude Code + Vapi,
     automatizace follow-upů a faktur, AI reklamy); pro OSVČ skill „Účetní a právník“
   - 5: Claude jako asistent na peníze (měsíční přehled výdajů z CSV výpisu banky;
     Personal Finance v Claudovi je jen v USA)
   - další projekty do CV: ocenění firmy (DCF), backtest s poplatky, párové obchodování

## Nemovitosti (přidáno později)

Uživatel chce přidat realitní investování ve stylu Martina Vohralíka (@martinvohralik).
Jeho přístup a kompletní zadání projektu „Kalkulačka investičního bytu“ je
v `NEMOVITOSTI.md`. To je další úkol po ověření a nahrání tohoto projektu na GitHub.

## Tento repozitář

Repozitář: investi-n-stit (složka model/kod; web https://dv7kjkk6kd-star.github.io/investi-n-stit/#riziko)

- `portfolio_risk.py` – celý model. `python portfolio_risk.py` (data z `data/ceny.csv`),
  `--source yahoo` stáhne čerstvá data přes yfinance.
- Web „Milion pod tlakem“ (GitHub Pages, bez Jekyllu), postavený skillem web-z-inspirace:
  `index.html` (úvod), `riziko/`, `krize/`, `nemovitosti/index.html`, `o-projektu/`, `404.html`.
  Sdílené `style.css` a `app.js`; data z modelů jsou v `data.js`, který vyrábí
  `python site/build.py`. Po změně modelu nebo `byt.yaml` spusť modely a pak `site/build.py`.
  Hračky v `app.js` počítají VaR, stres a byt znovu v JS (přepis Pythonu); samokontrola
  `console.assert` na stránkách s `data-check` hlídá, že sedí s `results.json`.
- `test_portfolio_risk.py` – testy proti učebnicovým příkladům (`python -m pytest -q`).
- `outputs/` – grafy a `results.json`. README je v češtině (uživatel si to přál) a jeho čísla
  odpovídají `results.json`; po změně modelu README aktualizuj podle nových výsledků.
- Portfolio: SPY 35 %, VGK 15 %, ČEZ 10 %, Komerční banka 10 %, AGG 20 %, GLD 10 %,
  vše přepočteno na CZK kurzem USD/CZK. Data 2020-12-01 až 2026-11-27.
- Hlavní výsledky: historický 1denní VaR 99 % = 20 577 Kč vs. normální 16 378 Kč;
  SPY = 35 % kapitálu, ale 50 % rizika; 250denní VaR selhal 22× (čekáno 12,6),
  Kupiec p = 0,015; posílení koruny o 10 % = −8 %.

## Další kroky

1. Hotovo: kód je v repozitáři investi-n-stit. Žádný samostatný repozitář nezakládej.
2. Spustit s `--source yahoo` a ověřit, že výsledky sedí s čerstvými daty.
3. Možná vylepšení: EWMA/GARCH volatilita do backtestu (rychlejší reakce),
   interaktivní report, vlastní portfolio uživatele místo modelového.

Řádek do CV (CZ): Vytvořil jsem v Pythonu model rizika portfolia za 1 mil. Kč:
VaR a Expected Shortfall čtyřmi metodami (historická simulace, parametrická,
Monte Carlo s normálním i Studentovým t-rozdělením), rozklad rizika podle pozic,
zpětné testování (Kupiecův a Christoffersenův test) a stress testy. Ukázal jsem,
že normální model podceňuje 99% VaR o 20 %.
