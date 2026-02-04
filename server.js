const express = require('express')
const morgan = require("morgan")
const dotenv = require("dotenv");
const mysqlpool = require('./config/db');
//rest object
const app = express()

//configure dotenv

dotenv.config();

//middelwares
app.use(express.json());
app.use(morgan("dev"));
//routes
app.use('/api/v1/student', require('./routes/StudentsRoutes'));
app.get('/test', (req, res) => {
    res.status(200).send('<h1>Welcome</h1>')
})
 
//port

const port = process.env.port || 8000

//condtionally listen
mysqlpool.query('SELECT 1').then(() => {

    // MY SQL
    console.log('My SQL DB Connected')
    //listen
    app.listen(port, () => {
    
    console.log(`server is running on port ${process.env.port}`);
})
})
    .catch((error) => {
    console.log(error)
})


