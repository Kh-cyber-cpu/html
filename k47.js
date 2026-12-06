const fs = require("fs");
let text = fs.readFileSync("C:\\Users\\Prashanth\\Desktop\\k_programming\\html\\prashant.txt", "utf-8" );
text = text.replace("prashant", "kuku");


 

console.log("The content of the file is ");
console.log(text);




console.log("Creating a new file.....");
fs.writeFileSync("C:\\Users\\Prashanth\\Desktop\\k_programming\\html\\prashant.txt", text);

    








 


