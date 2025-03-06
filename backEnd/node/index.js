const http=require("http");

const server=http.createServer((req,res)=>{
    if(req.url == '/'){
        res.write("Welcome to our home page");
    }
    res.end("Hello World");
});

server.listen(2001);
console.log("Server is listening on port 2001");
