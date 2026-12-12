# Лабораторная №10–11. Zen-Money
Учёт доходов и расходов: сервер Express + SQLite, клиент на HTML/CSS/JS (ES-модули).

## Запуск (сначала сервер, потом клиент)
1. `cd server`, `npm install`, `npm start` — порт 3001.
2. В другом терминале из `task10-11`: `npx serve client` и открыть адрес из терминала.

Файл `server/database.sqlite`, таблицы и стартовые категории создаются при первом запуске.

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
