
(https://j-anchik.github.io/web-course-2026/task9/build/)
# Задание 9 — Todo-list на React (с оптимизацией)

Список задач на React + Vite: добавление, отметка, удаление, фильтры, сортировка, сохранение в localStorage, загрузка задач с jsonplaceholder. Лишние ререндеры убраны через `memo`, `useCallback` и `useMemo` (видно по `console.log('render ...')` в консоли).

**Запуск:** `npm install`, затем `npm run dev`. Сборка: `npm run build` (результат в `build/`, пути относительные, поэтому открывается на GitHub Pages).

**Структура:** состояние (`todos`, `filter`, `sort`) хранится в `App`, остальные компоненты получают данные и функции через props. Фильтры и сортировки лежат в `src/config.js` — новый добавляется одной строкой. Работа с localStorage — `src/storage.js`, запрос к API — `src/api.js`.
