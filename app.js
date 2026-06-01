const express = require('express');
const path = require('path');

require('./app_api/models/db').connect();

const routes = require('./app_server/routes/index');
const apiRouter = require('./app_api/routes/index');

const app = express();

app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.use('/api', apiRouter);
app.use('/', routes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});