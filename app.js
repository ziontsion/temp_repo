//Globals

//__dirname -path to current directory
//__filename -file name
//require -function to use modules (commonJs)
//module -info about env where the program is being executed 
//process -info about env where the program is being executed 
const fun= require('./modules');
console.log(__dirname);
/*setInterval(() =>{
    console.log("setINTERVAL")
},1000);*/
setTimeout(() => {
   console.log("check time out"); 
}, 1000);
fun("kiddy");