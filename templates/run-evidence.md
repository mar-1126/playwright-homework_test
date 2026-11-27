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

### Specification received

- Source: завдання користувача в цій розмові та `specs/add-car.md`.
- Goal: перевірити, що гість може додати Audi TT із mileage 12000 і побачити автомобіль у своєму Garage.
- Scenario: `Guest log in → Garage → Add car → Brand: Audi → Model: TT → Mileage: 12000 → Save`.
- Expected result: URL Garage і видимий запис `Audi TT`.
- Scope: один UI-тест у Chromium через наявний `baseURL`; без registration, API-викликів, credentials у тесті, Fuel Expenses чи інших сценаріїв.
- Referenced source `cases/qauto/requirements/add-car.md`: NOT PRESENT in the starter project; не створювався.
- Timestamp отримання специфікації: NOT RECORDED.

### Approval gates and progress

- Evidence edit approval: RECEIVED (`APPROVE EVIDENCE EDIT`).
- Add car spec approval: RECEIVED (`APPROVE SPEC`); recorded at `2026-11-26T20:39:19Z` (UTC).
- CLI inspection approval: RECEIVED (`APPROVE CLI INSPECTION`).
- UI observations and locators:
  - Home page showed button `Guest log in`; locator: `getByRole('button', { name: 'Guest log in' })`.
  - Clicking it opened Garage at `/panel/garage`; Garage heading locator: `getByRole('heading', { name: 'Garage' })`.
  - Garage showed `You don’t have any cars in your garage`; Add car button locator: `getByRole('button', { name: 'Add car' })`.
  - Clicking Add car opened dialog heading `Add a car`; locator: `getByRole('heading', { name: 'Add a car' })`.
  - Brand combobox locator: `getByLabel('Brand')`; snapshot listed Audi as selected.
  - Model combobox locator: `getByLabel('Model')`; snapshot listed TT as selected.
  - Mileage field locator: `getByRole('spinbutton', { name: 'Mileage' })`; unit shown as `km`.
  - The form button is named `Add`, not `Save`; locator: `getByRole('button', { name: 'Add' })`; it was disabled in the inspected state.
  - The `Add` button was not clicked and no car was added. Post-save display of Audi TT: NOT VERIFIED.
  - CLI open output showed `0 errors, 2 warnings`.
- Proposed test path: `tests/guest-add-car.spec.ts` — PENDING approval.
- Test implementation and diff review: PENDING.
- Run approval: PENDING.
- Run command and actual output/blocker: PENDING.
- Final human decision: PENDING (`ACCEPT` / `STOP`).
### Blocker � ASSUMPTION + STOP

- Status: STOP before test creation and execution.
- FACT: CLI inspection confirmed the UI through the `Add` button. The Garage was empty; the post-save Audi TT card and its locator were not verified.
- FACT: The `Add` button was not clicked, no car was added, `tests/guest-add-car.spec.ts` was not created, and the Playwright test was not run. There is no Add car test execution result to report.
- ASSUMPTION: The card locator and its identifying UI structure cannot be established from the available evidence.
- Decision: STOP pending author clarification or a permitted source that shows the saved Garage card.
