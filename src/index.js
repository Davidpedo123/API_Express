

const express = require('express');
const app = express();
const apiRouter = require('./app/api');

app.use(express.json()); 
app.use('/api', apiRouter);

app.get('/', (req, res) => {
    res.send('API principal');
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
