const express = require("express");
const app = express();

const port = 8080;


app.use(express.static("public"));

app.set("view engine", "ejs");

app.get("/" ,(req,res)=>{
    res.render("home.ejs")
});

app.get("/rolldice", (req,res)=>{
    res.render("rolldice.ejs");
});

app.get("/ig/:username" , (req,res)=>{
    const instaData = require("./ data.json")
    console.log(instaData);
    
    res.render("instagram.ejs");
});

app.listen(port, ()=>{
   console.log(`app is listening on port ${port}`);
});
