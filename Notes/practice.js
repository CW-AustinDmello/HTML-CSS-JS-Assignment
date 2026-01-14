'use strict'
let a = 60;

function abc() {
    console.log(a);
}

let exp = function() {
    console.log("this is a function expression")
}

//first class (citizens) functions are typically returning functions from functions,
//passing functions as arguments to functions

//arrow functions
const g = () => 1
console.log(g())

//function passed to another function is known as callback function

function attachEventListeners(){
    let count = 0;
    document.getElementById("clickMe").addEventListener("click", function xyz(){
        console.log("Button clicked", ++count);
    });
}
//attachEventListeners();

//async functions always return a promise
//async + await = promise
const p = new Promise((resolve, reject) => {
    reject("Promise resolved!")
})

async function handlePromise(){
    const value = await p;
    console.log(value);
}

handlePromise();

//event loop
//browser contains js engine + timer + local storage
console.log("Start");
setTimeout(function cbT() {
    console.log("CB SetTimeout");
}, 5000);

fetch("https://api/netflix.com")
.then(function cbF() {
    console.log("CB Netflix");
})
.catch(err => console.error(err));

console.log("End");

//order of printing to the console:
//Start
//End
//CB Netflix
//CB SetTimeout

//Promises and mutation observer goes into the microtask queue
//all else in callback (task) queue
//microtask has higher priority than macrotask

const p1 = new Promise((resolve, reject) => {
    setTimeout(() => resolve("P1 success"), 3000)
})

const p2 = new Promise((resolve, reject) => {
    setTimeout(() => resolve("P2 success"), 1000)
})

const p3 = new Promise((resolve, reject) => {
    setTimeout(() => reject("P3 failed"), 2000)
})

Promise.all([p1, p2, p3])
.then(result => console.log(result))
.catch(err => console.error(err))

Promise.allSettled([p1, p2, p3])
.then(result => console.log(result))
.catch(err => console.error(err))

Promise.race([p1, p2, p3])
.then(result => console.log(result))
.catch(err => console.error(err))

Promise.any([p1, p2, p3])
.then(result => console.log(result))
.catch(err => {
    console.error(err)
    console.log(err.errors) //array of errors
})

//currying
let multiply = function(x, y){
    console.log(x * y)
}

let multiplyByTwo = multiply.bind(this, 2);
multiplyByTwo(5);

let multiplying = function(x){
    return function(y){
        console.log(x * y)
    }
}

let twoMultiplier = multiplying(2)
twoMultiplier(5);

let name = {
    firstname: "Austin",
    lastname: "Dmello",
    printFullName: function() {
        console.log(this.firstname + " " + this.lastname)
    }
}

let name2 = {
    firstname: "xyz",
    lastname: "abc",
}

name.printFullName.call(name2); //can pass other args after this and handle that in the function

/*
let printFullName = function(){
    console.log(this.firstname + " " + this.lastname);
}

printFullName.call(name)
printFullName.call(name2)
*/

let printfullname = function(hometown, state){
    console.log(this.firstname + " " + this.lastname + " from " + hometown + " , " + state);
}

printfullname.apply(name2, ["Mumbai", "Maharashtra"]);

let printMyName = printfullname.bind(name, "Mumbai", "Maharashtra")
printMyName();

function x(){
    console.log(this)
}
//this keyword
//strict mode and non strict mode globally => window object in browser
// inside a function in strict mode => undefined
// for non strict mode inside a function => window (this substitution)
window.x() //window
x() //undefined

const obj = {
    a: 20,
    x: () => {
        console.log(this);
    }
}
obj.x(); //window

const obj2 = {
    a: 20,
    x: function() {
        const y = () => {
            console.log(this);
        }
        y();
    }
}
obj2.x(); // {a : 20, x : f}

const obj3 = {
    a: 20,
    x: function(){
        console.log(this);
    }
}
obj3.x();
//{a: 20, x: ƒ}

// const modification = document.querySelector(".modify")
// const change = document.querySelector(".changed")

// function run() {
//     if(modification.value.trim() == ""){
//         change.innerText = "This is empty"
//     }
// }

// const perform = document.querySelector(".run")
// perform.addEventListener("click", run)

const c = {
    fname: null,
    first: undefined
}

const { fname = "Austin", first = "second" } = c

// fname -> null
// first -> "second"

//spread operator make copy of object => object ke andar wale primitives copy ho jate hai and non-primitives reference se copy ho jate hai

newobject = structuredClone(object) //deep copy
newobject = JSON.parse(JSON.stringify(object)) //deep copy

someobj = { ... object } //shallow copy (spread operator)
someobj = Object.assign({}, object) //shallow copy

//throttling
const expensive = () => {
    console.log("Expensive")
}
const betterExpensive = throttle(expensive, limit)

const throttle = (func, limit) => {
    let flag = true
    let args = arguments, context = this
    return function(){
        if(flag){
            func.apply(context, args);
            flag = false
            setTimeout(() => {
                flag = true
            }, limit)
        }
    }
}

//debouncing
let counter = 0
const getData = () => {
    console.log("fetching data...", counter++)
}

const debouncing = function(fn, d){
    let timer;
    return function(){
        let context = this, args = arguments
        clearTimeout(timer);
        timer = setTimeout(() => {
            getData.apply(context, args)
        }, d)
    }
}

const betterFunction = debouncing(getData, 1000)

// debouncing vs throttling
// debouncing means make a function call only after a particular period of time from last event
// throttling means make a function call every this much time