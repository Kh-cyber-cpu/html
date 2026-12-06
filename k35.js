console.log("this is k35");
function greet(name , greetText = "greeting from javascript"){
    console.log(greetText + " " + name );
    console.log(name + " is a good girl");
}
function sum(a,b,c){
    let d = a + b + c;
    return d;
    // this line will never execute (unrechable code)
    // console.log ("function is returned")

}



let name = "khushi";
let name1 = "prachi";
let name2 = "indu";
let greetText = "good morning";

greet(name , greetText);
greet(name1 , greetText);
greet(name2 );
let returnVal = sum(1,2,3);
console.log(returnVal);




//console.log (name + " is a good girl");
//console.log (name1 + " is a good girl");
//console.log (name2 + " is a good girl");
