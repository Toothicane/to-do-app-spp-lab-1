const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');
const tasksRouter = require('./routes/tasks');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');

app.use(expressLayouts);
app.set('layout', 'layout');

app.use(express.static('public'));
app.use('/', tasksRouter);

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});