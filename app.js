const express = require('express');
const app = express();
app.use(express.static('public'));
app.get('/api/hello', (req,res) => res.json({message: "Hello depuis Docker !"}));
app.listen(3000, () => console.log('App sur http://localhost:3000'));