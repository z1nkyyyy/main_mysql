const mysql = require('mysql2');
const express = require('express');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'chatbottests'
});

const app = express();

app.get('/', (req, res) => {
    res.send('<h1>Привет, Октагон!</h1>');
});

app.get('/static', (req, res) => {
    res.json({
        header: 'Hello',
        body: 'Octagon NodeJS Test'
    });
});

app.get('/dynamic', (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    const c = Number(req.query.c);

    if (
        req.query.a === undefined ||
        req.query.b === undefined ||
        req.query.c === undefined ||
        isNaN(a) ||
        isNaN(b) ||
        isNaN(c)
    ) {
        return res.json({
            header: 'Error'
        });
    }

    const result = (a * b * c) / 3;

    res.json({
        header: 'Calculated',
        body: String(result)
    });
});

app.get('/getAllItems', (req, res) => {
    connection.query('SELECT * FROM items', (err, results) => {
        if (err) {
            return res.json({
                error: true
            });
        }

        res.json(results);
    });
});

app.get('/addItem', (req, res) => {
    const name = req.query.name;
    const desc = req.query.desc;

    if (!name || !desc) {
        return res.json({
            added: false
        });
    }

    connection.query(
        'INSERT INTO items (name, `desc`) VALUES (?, ?)',
        [name, desc],
        (err, result) => {
            if (err) {
                return res.json({
                    added: false
                });
            }

            res.json({
                added: result.affectedRows > 0
            });
        }
    );
});

app.get('/updateItem', (req, res) => {
    const id = req.query.id;
    const name = req.query.name;
    const desc = req.query.desc;

    if (!id || !name || !desc) {
        return res.json({
            updated: false
        });
    }

    connection.query(
        'UPDATE items SET name = ?, `desc` = ? WHERE id = ?',
        [name, desc, id],
        (err, result) => {
            if (err) {
                return res.json({
                    updated: false
                });
            }

            res.json({
                updated: result.affectedRows > 0
            });
        }
    );
});

app.get('/deleteItem', (req, res) => {
    const id = req.query.id;

    if (!id) {
        return res.json({
            deleted: false
        });
    }

    connection.query(
        'DELETE FROM items WHERE id = ?',
        [id],
        (err, result) => {
            if (err) {
                return res.json({
                    deleted: false
                });
            }

            res.json({
                deleted: result.affectedRows > 0
            });
        }
    );
});

app.listen(3000, () => {
    console.log('Сервер запущен на порту 3000');
});

connection.connect((err) => {
    if (err) {
        console.log('Ошибка подключения');
        return;
    }

    console.log('MySQL подключен');
});