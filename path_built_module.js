const path =require('path');

console.log(path.sep);

const filePath = path.join('/content', 'general', 'test.txt')
console.log(filePath);
const base = path.basename(filePath);
const ext = path.extname(filePath);
const upsolute= path.isAbsolute(filePath);
const absolute =path.resolve(__dirname,'content', 'general', 'test.txt');
//console.log(upsolute);
//console.log(ext);
//console.log(base);
console.log(absolute);