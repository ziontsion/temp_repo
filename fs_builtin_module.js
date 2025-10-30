const fs = require('fs');
//const {readFileSync,writeFileSync} =require('fs');

console.log('start');
const test =fs.readFileSync('./content/test.txt', 'utf8');  
const second=fs.readFileSync('./content/general/first.txt','utf8');

//console.log(test,second);
fs.writeFileSync('./content/result-sync.txt' , 
    ` here is the result: ${test} ${second}`,{flag:'a'});

console.log("end of the task");

//fs.writeFile('write.txt','() => {}','write what you want');