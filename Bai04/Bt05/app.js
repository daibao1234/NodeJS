
const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(logger);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.redirect('/books');
});

app.use('/books', bookRoutes);

app.use(errorHandler.notFoundHandler);
app.use(errorHandler.errorHandler);

app.listen(PORT, () => {
    console.log(`Website quản lý thư viện đang chạy tại http://localhost:${PORT}`);
});
