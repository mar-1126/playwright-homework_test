# Run evidence — Instructions search BMW X5

- Tool: Codex extension for VS Code, ChatGPT sign-in
- Test file: `tests/instructions-search.spec.ts`
- Environment: Windows, Playwright Chromium, `https://qauto.forstudy.space` (URL без credentials)
- Run 1 timestamp: не визначено; у terminal output час не зафіксовано.
- Run 2 artifact timestamp: `2026-11-26T17:04:39.1246268+02:00` — `LastWriteTime` файла `test-results/.last-run.json`; це час запису артефакту, не гарантований час початку тесту.

## Run 1 — Failed

- Command: `npx.cmd playwright test tests/instructions-search.spec.ts --project=chromium`
- Actual: тест упав на `toBeVisible()` для `getByRole('listitem').nth(3)`: елемент не знайдено після timeout 5000 ms. Помилка повторилася на автоматичному retry.
- Diagnostics: error context показував три видимі картки BMW X5, кожна з посиланням `Download`, тоді як тест очікував четверту картку.
- Cause: остаточно не встановлена. Можлива проблема синхронізації не підтверджена через trace.
- Fix: перед підрахунком тест почав чекати на картки з `BMW X5` і на відсутність карток із невідповідним текстом. Перевірки кожної картки та її `Download` збережено.
- Evidence limitation: після другого запуску локальні failure artifacts першого запуску вже відсутні; діагностика спирається на error context, який було переглянуто після failure.

## Run 2 — Passed

- Command: `npx.cmd playwright test tests/instructions-search.spec.ts --project=chromium`
- Actual:
  ```text
  Running 1 test using 1 worker
  ok 1 [chromium] › tests\instructions-search.spec.ts:3:5 › guest can find instructions for BMW X5 (9.1s)
  1 passed (13.6s)
  ```
- Warning: `(node:9240) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.` Попередження не вплинуло на виконання.

- FACTS:
  - один тест завершився Failed у першому запуску та Passed у другому;
  - другий запуск завершився з `1 passed (13.6s)`.
- ASSUMPTIONS: остаточна причина першого failure не встановлена; можлива проблема синхронізації не підтверджена trace.
- RISKS: точний час початку запусків не зафіксовано; timestamp Run 2 є часом запису артефакту, а не гарантованим часом запуску; failure artifacts першого запуску після другого запуску не збереглися.
- HUMAN CORRECTION:
- DECISION: ACCEPT

| Елемент | Джерело |
|---|---|
| setup | `tests/instructions-search.spec.ts`; `playwright.config.ts` |
| locator/action | CLI snapshot та locator inspection; `tests/instructions-search.spec.ts` |
| assertions | `requirements/instructions-search-requirement.md`; `tests/instructions-search.spec.ts` |

## Add car — Guest Garage

### Specification

- Source: постановка завдання та погоджений `specs/add-car.md`.
- Scenario: `Guest log in → Add car → Audi → TT → Mileage 12000`.
- Expected result: URL Garage та видимий запис `Audi TT`.
- Scope: один UI-тест у Chromium через наявний `baseURL`; без registration, API-викликів, credentials у тесті, Fuel Expenses чи інших сценаріїв.
- Test data: Brand `Audi`, Model `TT`, Mileage `12000`.
- `cases/qauto/requirements/add-car.md`: `MISSING`. Дані сценарію взяті з постановки завдання.

### Confirmed UI locators

- `Guest log in`: `getByRole('button', { name: 'Guest log in' })`.
- Garage heading: `getByRole('heading', { name: 'Garage' })`; URL містив `/panel/garage`.
- `Add car`: `getByRole('button', { name: 'Add car' })`.
- Form heading: `getByRole('heading', { name: 'Add a car' })`.
- Brand: `getByLabel('Brand')`; option `Audi`.
- Model: `getByLabel('Model')`; option `TT`.
- Mileage: `getByRole('spinbutton', { name: 'Mileage' })`.
- Submit: `getByRole('button', { name: 'Add' })`; після заповнення форми кнопка була активна.
- Saved car: після натискання `Add` Garage показав `Audi TT`; locator `getByText('Audi TT')`.
- У записі Garage також відображалося mileage `12000`.

### Test

- File: `tests/add-car.spec.ts`.
- Test diff погоджено й записано. `tests/guest-garage.spec.ts` не змінювався.
- CLI inspection і додавання авто в тимчасовій гостьовій сесії виконані після погодження.
- Preflight: `npm run preflight` спершу заблокував PowerShell через `npm.ps1`; `npm.cmd run preflight` завершився успішно. CLI v1.62.1, Chromium і CLI config ready, структура проєкту OK.

### Run — Passed

- Approval: `APPROVE RUN` отримано.
- Command: `npx.cmd playwright test tests/add-car.spec.ts --project=chromium`
- Date: `2026-11-27`; точний час у terminal output не зафіксований.
- Actual output:

  ```text
  Running 1 test using 1 worker

  (node:760) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
  (Use `node --trace-warnings ...` to show where the warning was created)
    ok 1 [chromium] › tests\add-car.spec.ts:3:5 › guest can add Audi TT to Garage (7.5s)

    1 passed (9.6s)
  ```

- FACTS: один тест завершився успішно; фактичний output — `1 passed (9.6s)`.
- WARNING: Node вивів попередження про `NO_COLOR` та `FORCE_COLOR`.
- DECISION: `ACCEPT` — підтверджено людиною 2026-11-28.

| Елемент | Джерело |
|---|---|
| Сценарій і тестові дані | Постановка завдання; `specs/add-car.md` |
| Setup і конфігурація | `tests/add-car.spec.ts`; `playwright.config.ts` |
| Locators | CLI snapshot і locator inspection |
| Очікуваний результат | Постановка завдання; перевірений UI після додавання |
| Run result | Фактичний terminal output Playwright Test |

