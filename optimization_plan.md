## План оптимизации

Цель: ускорить работу приложения, снизить количество ошибок/сбоев из-за множества `index-xx.html`, при этом сохранить корректность существующих переводов (LV/EN/LT/ET).

### 1) Свести страницы к одному `index.html`
- Оставить один HTML-шаблон как единую точку входа.
- Удалить дублирующиеся `index-xx.html` после проверки корректности переключения языка.

### 2) Авто-определение языка + сохранение выбора
- На старте определить язык по `navigator.language`.
- Сохранять выбранный язык в `localStorage`.
- Кнопки переключения языка должны обновлять `data-lang` и выполнять перерисовку UI.

### 3) Единый источник разметки
- Все тексты в UI выводить через `i18n` (`t()` и `getLocalizedText()`).
- Исключить жестко зашитые тексты в HTML (перенести в `i18n.js`).

### 4) Генерация страниц (если нужны разные URL)
- Если нужны разные URL, держать один шаблон и генерировать `index-xx.html` скриптом.
- Это исключает рассинхронизацию между языковыми файлами.

### 5) Проверка консистентности переводов
- Добавить скрипт проверки: все ключи `i18n` должны быть заполнены для каждого языка.
- Проверять, что `application` заполнен для каждого газа на всех языках.

### 6) Минимизация перерисовок
- Перерисовывать только изменившийся шаг, а не весь UI.
- При смене языка обновлять только элементы, завязанные на `t()`.

### 7) Безопасность localStorage
- Добавить `try/catch` на чтение/запись.
- При поврежденных данных выполнять fallback на дефолтный язык и дефолтные данные.

---

## Пункты защиты корректности переводов

### A) Язык задается явно
- После перехода на один `index.html`, язык всегда должен задаваться через:
  - `document.body.dataset.lang`, и/или
  - `<html lang="...">`

### B) Нет текста напрямую в HTML
- Все подписи и заголовки должны быть только из `i18n.js`.
- Исключить "забытую" локализацию в статической разметке.

### C) Проверка после изменения
- Открыть интерфейс в LV/EN/LT/ET и проверить:
  - Заголовки шагов
  - Блок "Основное применение"
  - Редактор карточек газов
  - Сравнение газов

Чек-лист проверки (отметить после изменений):
- [ ] EN: заголовки шагов, "Основное применение", редактор, сравнение
- [ ] LV: заголовки шагов, "Основное применение", редактор, сравнение
- [ ] LT: заголовки шагов, "Основное применение", редактор, сравнение
- [ ] ET: заголовки шагов, "Основное применение", редактор, сравнение

### D) Гарантия наличия переводов
- Прогнать проверку наличия `application.{en,lv,et,lt}` для каждого газа.
- При отсутствии — падать на RU как fallback, но записывать в список ошибок.

### E) Сравнение данных в `lang_transl.md` и `js/data.js`
- Для каждого газа убедиться, что тексты в `lang_transl.md` совпадают с `js/data.js`.
- Исправить расхождения перед удалением `index-xx.html`.

---

## Переводы заголовков и пунктов (RU ↔ EN/LV/LT/ET)

| RU | EN | LV | LT | ET |
| --- | --- | --- | --- | --- |
| План оптимизации | Optimization Plan | Optimizācijas plāns | Optimizavimo planas | Optimeerimisplaan |
| Цель | Goal | Mērķis | Tikslas | Eesmärk |
| Свести страницы к одному `index.html` | Consolidate pages into one `index.html` | Apvienot lapas vienā `index.html` | Sujungti puslapius į vieną `index.html` | Koondada lehed üheks `index.html` |
| Авто-определение языка + сохранение выбора | Auto-detect language + save choice | Automātiska valodas noteikšana + izvēles saglabāšana | Automatinis kalbos nustatymas + pasirinkimo išsaugojimas | Keele automaattuvastus + valiku salvestamine |
| Единый источник разметки | Single source of markup | Vienots izkārtojuma avots | Vienas šablono šaltinis | Ühtne märgistuse allikas |
| Генерация страниц (если нужны разные URL) | Page generation (if different URLs are needed) | Lapu ģenerēšana (ja nepieciešami dažādi URL) | Puslapių generavimas (jei reikia skirtingų URL) | Lehtede genereerimine (kui on vaja erinevaid URL‑e) |
| Проверка консистентности переводов | Translation consistency check | Tulkojumu konsekvences pārbaude | Vertimų nuoseklumo patikra | Tõlgete järjepidevuse kontroll |
| Минимизация перерисовок | Minimize re-rendering | Pārzīmēšanas minimizēšana | Perpiešimų minimizavimas | Ümberjoonistuste minimeerimine |
| Безопасность localStorage | localStorage safety | localStorage drošība | localStorage saugumas | localStorage turvalisus |
| Пункты защиты корректности переводов | Measures to preserve translation correctness | Pasākumi tulkojumu korektuma saglabāšanai | Priemonės vertimų tikslumui išsaugoti | Meetmed tõlgete korrektsuse säilitamiseks |
