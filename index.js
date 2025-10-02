import mysql from 'mysql2/promise';
import express from 'express';

const app = express();
const port = 3000;

app.use(express.json());

const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'energy_drinks',
});

app.post("/energy-drinks" , async (req,res)=>{
    const { name, brand, caffeine, sugar_free } = req.body;

    const errors = [];
    if (!name) errors.push({name: 'A név megadása kötelező'});
    if (!brand) errors.push({brand: 'A márka megadása kötelező'});
    if (caffeine === undefined || caffeine === null || isNaN(caffeine)) errors.push({caffeine: 'A koffein mennyisége megadása kötelező és számnak kell lennie'});
    if (sugar_free === undefined || sugar_free === null || typeof sugar_free !== 'boolean') errors.push({sugar_free: 'A cukrosság mezőnek logikai értéknek kell lennie'});

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }
    try {
        const [results, fields] = await connection.query(
            'INSERT INTO energy_drinks (name, brand, caffeine, sugar_free) VALUES (?, ?, ?, ?)',
            [name, brand, caffeine, sugar_free]
        );
        res.status(201).json({ message: 'Az energiaitalod sikeresen létrehoztad', drinkId: results.insertId });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Feltöltési hiba' });
    }

});

app.get('/energy-drinks', async (req, res) => {
    try {
        const [results, fields] = await connection.query(
            'SELECT `id`, `name`, `brand`, `caffeine`, `sugar_free`, `created_at`, `updated_at` FROM `energy_drinks`'
        );
        
        res.json(results);
    } catch (err) {
        console.log(err);
        res.status(500).send({error: 'Lekérési hiba'});
    }
});



app.delete('/energy-drinks/:id', async (req, res) => {
    const drinkId = req.params.id;
    try {
        const [results, fields] = await connection.query(
            'DELETE FROM energy_drinks WHERE id = ?',
            [drinkId]
        );
        if (results.affectedRows > 0) {
            res.json({ message: 'Energiaital sikeresen törölve' });
        } else {
            res.status(404).json({ error: 'Energiaital nem található' });
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Törlési hiba' });
    }
});

app.put('/energy-drinks/:id', async (req, res) => {
    try {
        const drinkId = req.params.id;
        const { name, brand, caffeine, sugar_free } = req.body;

        const [result] = await connection.query(
            'UPDATE energy_drinks SET name = ?, brand = ?, caffeine = ?, sugar_free = ?, updated_at = NOW() WHERE id = ?',
            [name, brand, caffeine, sugar_free, drinkId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Nincs ilyen energiaital' });
        }

        res.status(201).json({
            message: `A(z) ${drinkId} ID-jű energiaital sikeresen frissítve`
        });
    } catch (err) {
        console.log(err);
        res.status(500).send({ error: 'Frissítési hiba' });
    }
});


app.listen(port, () => {
    console.log(`jo minden a ${port}-es porton`);
});

/*----Adattábla generálására, feltöltésére, COPILOT----*/