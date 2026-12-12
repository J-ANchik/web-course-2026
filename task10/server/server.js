const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/categories', require('./routes/categories'));
app.use('/transactions', require('./routes/transactions'));

// сюда попадает, например, сломанный JSON в теле запроса
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message });
});

app.listen(3001, () => console.log('Сервер: http://localhost:3001'));
