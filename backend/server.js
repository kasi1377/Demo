const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3");

const app = express();
const PORT = 5000;
const db = new sqlite3.Database('UsersDB.db');


app.use(cors());
app.use(bodyParser.json());

// Log-In
app.post('/login', (req, res) => {
    const {email, password} = req.body;

    console.log(email.toString());
    console.log(password.toString());

    db.get('SELECT * FROM users WHERE email = ? AND password = ?', [email.toString(), password.toString()], (err, row) => {

        if(err) {
            return res.json("Error")
        }

        if(!row){
            return res.json("Error")
        }

        return res.json("Success");
    })

        
})


// Sign-Up
app.post('/signup', (req, res) => {
    const {name, email, password} = req.body;

    console.log(name.toString());
    console.log(email.toString());
    console.log(password.toString());

    db.run('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name.toString(), email.toString(), password.toString()], (err) =>{

        if(err) {
            return res.json("Error")
        }

        return res.json("Success");
    })
})


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})