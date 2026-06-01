const mongoose = require('mongoose');

const dbURI = 'mongodb://localhost:27017/travlr';

const connect = () => {
    setTimeout(() => mongoose.connect(dbURI), 1000);
};

mongoose.connection.on('connected', () => {
    console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', (err) => {
    console.log('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected');
});

process.on('SIGINT', () => {
    mongoose.connection.close().then(() => {
        console.log('Mongoose disconnected through app termination');
        process.exit(0);
    });
});

module.exports = { connect };
