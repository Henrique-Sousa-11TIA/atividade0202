const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

app.post('/api/message', (req, res) => {
    const userMessage = req.body.message;
    console.log(`Received message: ${userMessage}`);
    
    const response = {
        message: `Você disse: "${userMessage}"`,
        timestamp: new Date().toISOString()
    };
    
    res.json(response);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
