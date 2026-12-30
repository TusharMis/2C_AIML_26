
const express = require('express');
const fs = require('fs');

const app = express();

// Welcome Page
app.get('/', (req, res) => {
    fs.readFile('home.html', (err, data) => {
        res.send(data);
    });
});

// Services Page
app.get('/services', (req, res) => {
    fs.readFile('services.html', (err, data) => {
        res.send(data);
    });
});

// Gallery Page
app.get('/gallery', (req, res) => {
    fs.readFile('gallery.html', (err, data) => {
        res.send(data);
    });
});

app.listen(3000, () => {
    console.log('Server started----');
});
