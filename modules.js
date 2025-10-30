//modules
//commonJs , every file is module 
const name=require('./3_modules');
const data=require('./alt_module')
const checkone= (name) =>{
    console.log("hey"+name+ "welcome")
}

checkone(name.john);

module.exports =checkone;
console.log(data);