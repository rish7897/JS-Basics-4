let num = 10;
console.log(num);
console.log("kya haal")

//hoisting 
run();
// function declaration
function run(){
    console.log("running");
}
run();

// not hoisting
//named function assignment
let movement = function walk(){
    console.log("walking");
}
movement();

// anonymous function assignment
let movement2 = function(){
    console.log("walking");
}
movement2();

// special arguments operator
function sum(a, b){
    console.log(arguments);
    return a+b;
}
console.log(sum(1,2,3));

function sum2(){
    let total = 0;
    for(let value of arguments){
        total += value;
    }
    return total;
}
console.log(sum2(1,2,3,4,5,6,7));

// rest operator
function sum3(num, value, ...args){
    console.log(args);
}
sum3(1,2,3,4,5,6,7);

// default operator
function interest(principle, rate = 6, time = 20){
    return (principle * rate * time ) / 100;
}
console.log(interest(1000, 5, 10));
console.log(interest(1000, 5));
console.log(interest(1000));
console.log(interest(1000, undefined, 10));//bad practice

// getter setter
let person = {
    firstName : 'Rishabh',
    lastName : 'Chaturvedi',
    get fullName(){
        console.log(`${person.firstName} ${person.lastName}`);
    },
    set fullName(name){
        if(typeof(name) !== "string"){
            throw new Error ("type of input is not string.");
        }
        let splitedName = name.split(' ');
        this.firstName = splitedName[0];
        this.lastName = splitedName[1];
    }
};

function printFullName(){
    console.log(`${person.firstName}      ${person.lastName}`);
}
printFullName();
person.fullName;
person.fullName = 'Narendra Modi';
person.fullName;


// try{
//     person.fullName = true;
// }
// catch(e){
//     alert("this is a error.")
// }

// try{
//     person.fullName = 1;
// }
// catch(e){
//     alert(e);
// }

let variable1 = 10;
// let variable1 = 5;
var variable2 = 10;
var variable2 = 5;
const variable3 = 15;
// const variable3 = 19;
{
    let variable1 = 10;
    let variable4 = 20;
}
// console.log(variable4);
let variable4 = 12;
{
    var variable2 = 18;
}
{
    const variable5 = 45;
}
// console.log(variable5);

// reducing the array
let arr = [1,2,3,4,5];
let total = 0;
for(let value of arr){
    total += value;
}
console.log(total);

console.log(arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0));
console.log(arr.reduce((total,value) => total + value, 0));