const express = require ("express")

const app = express() // server instance create krna

app.get('/', (req , res) =>{ 
    res.send("Hello World")      //agr user kuch request karega to response me Hello world jana chahia
})
app.get("/about", function(req,res){
    res.send("This is about page")
})
app.listen(3000) // server start krna



