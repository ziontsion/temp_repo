const http=require('http');

const server = http.createServer(( req,res) =>{
    
    if(req.url === '/'){
     res.end('welcome to our home page');
    }
    if(req.url === '/about'){

     res.end("here is about our work");
    }
    else{
    res.end(
        `<h1>Ooops<h1/>
        <p>"we can't seem to find the page"<p/>
     } <a href="/"> back home </a>`
    )}
    //console.log(req);
    //res.write('welcome to our home page');
    //res.end();
});

server.listen(4500,console.log('start on 4500'));
