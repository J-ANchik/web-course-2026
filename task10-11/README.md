# Лабораторная №10–11. Zen-Money

Приложение для учёта доходов и расходов. Сервер написан на Node.js и Express, данные хранятся в SQLite, клиент сделан на HTML, CSS и JavaScript без фреймворков.

https://<username>.github.io/web-course-2026/task10-11/
Для работы с данными сначала запустите сервер: cd server, npm install, npm start.


## Возможности
- добавление, изменение и удаление операций;
- создание своих категорий доходов и расходов;
- фильтры по типу, категории и датам (выполняются на сервере через `WHERE`);
- сводка: доходы, расходы и баланс по показанным операциям;
- проверка данных на клиенте и на сервере;
- светлая и тёмная тема, запоминание фильтра в `localStorage`.

## Запуск
Нужен Node.js (LTS). Сначала сервер, потом клиент.
1. `cd server`, `npm install`, `npm start` (порт 3001).
2. Во втором терминале из папки `task10-11`: `npx serve client` (обычно http://localhost:3000).

Файл `server/database.sqlite`, таблицы и стартовые категории создаются при первом запуске. Файл базы в Git не добавляется.

## Структура
- `server/server.js` — запуск сервера и подключение роутов;
- `server/db.js` — подключение к базе и создание таблиц;
- `server/routes/` — роуты категорий и операций;
- `client/api.js` — запросы к серверу;
- `client/ui.js` — отрисовка;
- `client/main.js` — точка входа и обработчики событий;
- `client/index.html`, `client/style.css` — разметка и стили.

## API
| Метод | Роут | Назначение |
|---|---|---|
| GET | `/categories` | список категорий |
| POST | `/categories` | создать категорию |
| GET | `/transactions` | список операций; параметры `category_id`, `type`, `from`, `to` |
| POST | `/transactions` | создать операцию |
| PUT | `/transactions/:id` | изменить операцию |
| DELETE | `/transactions/:id` | удалить операцию |

Коды ошибок: 400 — неверные данные, 404 — операция не найдена, 500 — ошибка сервера.

## Лог проверки запросов (curl)
```
GET /categories 
[{"id":1,"name":"Еда","type":"expense"},{"id":3,"name":"Зарплата","type":"income"},{"id":2,"name":"Транспорт","type":"expense"}]  -> 200
POST /categories {"name":"Кафе","type":"expense"}
{"id":4,"name":"Кафе","type":"expense"}  -> 201
POST /transactions {"amount":250,"category_id":1,"date":"2026-12-12","comment":"обед"}
{"id":1,"amount":250,"category_id":1,"date":"2026-12-12","comment":"обед","category":"Еда","type":"expense"}  -> 201
GET /transactions?type=expense&from=2026-01-01 
[{"id":1,"amount":250,"category_id":1,"date":"2026-12-12","comment":"обед","category":"Еда","type":"expense"}]  -> 200
PUT /transactions/1 {"amount":300,"category_id":1,"date":"2026-12-12"}
{"id":1,"amount":300,"category_id":1,"date":"2026-12-12","comment":"","category":"Еда","type":"expense"}  -> 200
DELETE /transactions/1 
{"id":1}  -> 200
DELETE /transactions/999 
{"error":"Операция не найдена"}  -> 404
POST /transactions {"amount":-5,"category_id":1,"date":"2026-12-12"}
{"error":"Сумма должна быть числом больше 0"}  -> 400
```
