const express=require('express');
const app=express();

app.get('/',(req,res)=>{
    res.send("Welcome to our home page");
}); 

app.listen(2001,()=>{
    console.log("Server is listening on port 2001");
});

