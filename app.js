const express = require('express');
const path = require('path');
const cors = require('cors');
const passport = require('passport');

require('./app_api/models/db').connect();
require('./app_api/models/user');
require('./app_api/config/passport');

const routes = require('./app_server/routes/index');
const apiRouter = require('./app_api/routes/index');

const app = express();

app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

app.use(cors({
    origin: ['http://localhost:4200', 'http://localhost:3000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(passport.initialize());

app.use('/api', apiRouter);
app.use('/', routes);
app.use(express.static(path.join(__dirname)));

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
