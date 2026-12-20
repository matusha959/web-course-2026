const express = require('express');
const cors = require('cors');
const routes = require('./routes/index');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());
app.use('/', routes);

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});