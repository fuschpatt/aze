const express = require('express');
const { getCryptoData } = require('./index.js');
const app = express();
const port = 3000;

app.get('/api/crypto', async (req, res) => {
    try {
        const data = await getCryptoData();
        res.json(data);
    } catch (e) {
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

app.listen(port, () => {
    console.log(`Serveur Node.js sur http://localhost:${port}`);
});
