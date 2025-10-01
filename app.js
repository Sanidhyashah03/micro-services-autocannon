const express= require('express');
const app = express();
const morgan =require('morgan');

app.use(morgan('dev'));
app.get('/',function(req,res){

    for(let i=0;i<1000000;i++){
        
    }
      
    res.send("Welcome");
})

app.get('/stress-test',function(req,res){

    for(let i=0;i<1000000;i++){
        
    }
      
    res.send("Welcome");
})

app.listen(3000,()=>{
    console.log("server is running");
})