import db from '../database/connection.js';
import { Router } from 'express';

const router = Router();


/* 
.prepare gives us:
    1. get (returns an object, the row)
    2. all (returns an array, all rows that match)
    3. iterate (returns an iterator that we can call .next() on) 

.exec
    Eksikverer
*/


router.get('/players', async (req, res) => {
    const result = await db.prepare('SELECT * FROM players;').all();

    console.log(result);

    res.send({ data: result });
});


router.post('/players', async (req, res) => {
    const { name, role } = req.body || {};

    if (!name) {
        return res.status(400).send({ errorMessage: "They key `name` must be defined in the body" });
    };

    try {
        // role, name
        const result = await db.prepare(`INSERT INTO players (name, role) VALUES (?, ?)`).get(name, role || 'player');

        res.send({ data: result });
    } catch (error) {
        console.log(error);

        res.status(500).send({ errorMessage: "Error in creating a new player" });
    };

});



export default router;