const express = require('express');

const app = express();

app.new((req,res) => {
    res.send("Welcome to my server"); 
});

app.listen(3000, () => {
    console.log("Welcome aboard on port 3000");
} );
