const express = require("express");
const app = express();

let port =3000;

app.listen(port, ()=>{
    console.log(`app is listening on port  ${port}`);
});



app.get("/:username/:id", (req,res) => {
    let {username, id} = req.params;
    console.log(req.params);
    let htmlStr = `<h1> welcome to the page of @${username}!</h1>`
    res.send(htmlStr);
})

app.get("/search", (req,res) => {
    console.log(req.query);
    res.send("no results");
});