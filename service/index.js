const express = require('express');
require('dotenv').config();
const cors = require('cors');

const port = 3000;
const app = express();
app.use(cors());
app.use(express.json());



const secretkey = process.env.KEY_CAPTCHA;



app.post('/api', async (req, res) => {



    const ft = await fetch(`https://www.google.com/recaptcha/api/siteverify?secret=${secretkey}&response=${req.body.token}`,
        {
            method: 'POST'
        }
    );
    const data = await ft.json();
    const {success, score} = data;
    if(success && score > 0.5)
    res.json({ message: `Datos enviados y con puntacion ${score}` });
})


app.listen(port, () => { console.log(`Port: ${port}`) });