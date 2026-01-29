# План перевода блока «Основное применение»

## Цель
Перевести для каждого газа текст «Основное применение» на **EN/LV/ET/LT** и внести в `js/data.js` в структуру `application`.

## Этапы работ

### Этап 1 — Подготовка базы
1. Открыть `gases_transl.md` и зафиксировать список газов и RU‑тексты.
2. Проверить, что в `js/data.js` у каждого газа есть поле `application` с ключами `ru/en/lv/et/lt` (или подготовить для добавления).
3. ✅ Этап 1 выполнен: список газов зафиксирован, структура `application` подтверждена для всех газов.

### Этап 2 — Перевод (по языкам)

#### Этап 2.1 — Перевод на английский
##### Этап 2.1.1 — Перевод первых 3 газов
- Ferroline C6X1
- Ferroline C8
- Ferroline C12X2

##### Этап 2.1.2 — Перевод следующих 3 газов
- Ferroline C18
- Ferroline C25
- Inoxline C2

##### Этап 2.1.3 — Перевод следующих 3 газов
- Inoxline X2
- Inoxline C3H1
- Inoxline He15C2

##### Этап 2.1.4 — Перевод следующих 3 газов
- Inoxline He3H1
- Inoxline H5
- Aluline He30

##### Этап 2.1.5 — Перевод последних 3 газов
- Aluline He50
- Aluline He70
- Сварочный Ar

#### Этап 2.2 — Перевод на латышский
##### Этап 2.2.1 — Перевод первых 3 газов
- Ferroline C6X1
- Ferroline C8
- Ferroline C12X2

##### Этап 2.2.2 — Перевод следующих 3 газов
- Ferroline C18
- Ferroline C25
- Inoxline C2

##### Этап 2.2.3 — Перевод следующих 3 газов
- Inoxline X2
- Inoxline C3H1
- Inoxline He15C2

##### Этап 2.2.4 — Перевод следующих 3 газов
- Inoxline He3H1
- Inoxline H5
- Aluline He30

##### Этап 2.2.5 — Перевод последних 3 газов
- Aluline He50
- Aluline He70
- Сварочный Ar

#### Этап 2.3 — Перевод на эстонский
##### Этап 2.3.1 — Перевод первых 3 газов
- Ferroline C6X1
- Ferroline C8
- Ferroline C12X2

##### Этап 2.3.2 — Перевод следующих 3 газов
- Ferroline C18
- Ferroline C25
- Inoxline C2

##### Этап 2.3.3 — Перевод следующих 3 газов
- Inoxline X2
- Inoxline C3H1
- Inoxline He15C2

##### Этап 2.3.4 — Перевод следующих 3 газов
- Inoxline He3H1
- Inoxline H5
- Aluline He30

##### Этап 2.3.5 — Перевод последних 3 газов
- Aluline He50
- Aluline He70
- Сварочный Ar

#### Этап 2.4 — Перевод на литовский
##### Этап 2.4.1 — Перевод первых 3 газов
- Ferroline C6X1
- Ferroline C8
- Ferroline C12X2

##### Этап 2.4.2 — Перевод следующих 3 газов
- Ferroline C18
- Ferroline C25
- Inoxline C2

##### Этап 2.4.3 — Перевод следующих 3 газов
- Inoxline X2
- Inoxline C3H1
- Inoxline He15C2

##### Этап 2.4.4 — Перевод следующих 3 газов
- Inoxline He3H1
- Inoxline H5
- Aluline He30

##### Этап 2.4.5 — Перевод последних 3 газов
- Aluline He50
- Aluline He70
- Сварочный Ar

### Этап 3 — Внесение в `js/data.js`
1. Для каждого газа вставить переводы в `application.{en,lv,et,lt}`.

#### Этап 3.1.1 — Вставить переводы для первых 3 газов
- Ferroline C6X1
- Ferroline C8
- Ferroline C12X2

#### Этап 3.1.2 — Вставить переводы для следующих 3 газов
- Ferroline C18
- Ferroline C25
- Inoxline C2

#### Этап 3.1.3 — Вставить переводы для следующих 3 газов
- Inoxline X2
- Inoxline C3H1
- Inoxline He15C2

#### Этап 3.1.4 — Вставить переводы для следующих 3 газов
- Inoxline He3H1
- Inoxline H5
- Aluline He30

#### Этап 3.1.5 — Вставить переводы для последних 3 газов
- Aluline He50
- Aluline He70
- Сварочный Ar

3.2. Убедиться, что формат единый:
   ```js
   application: {
     ru: '...',
     en: '...',
     lv: '...',
     et: '...',
     lt: '...'
   }
   ```


### Этап 4 — Проверка отображения
1. Открыть языковые страницы:
   - `index-en.html`
   - `index-lv.html`
   - `index-et.html`
   - `index-lt.html`
2. Проверить, что блок **«Основное применение»** отображает переводы на нужном языке.

### Этап 5 — Контроль качества
1. Проверить смысловое соответствие и терминологию:
   - сварка, дуга, проплавление, разбрызгивание, пористость
2. Исправить стилистику (краткость/понятность).

## Перечень газов для перевода
- Ferroline C6X1
- Ferroline C8
- Ferroline C12X2
- Ferroline C18
- Ferroline C25
- Inoxline C2
- Inoxline X2
- Inoxline C3H1
- Inoxline He15C2
- Inoxline He3H1
- Inoxline H5
- Aluline He30
- Aluline He50
- Aluline He70
- Сварочный Ar
