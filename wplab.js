function welcome(){
    console.log("welcome to javascript");
}
welcome();
function sum(num1 =5,num2=2){
    var result=num1+num2;
    console.log("the sum is "+result)
}
sum(10,20);
function multiply(num1,num2){
    var result=num1*num2
    // console.log("the multiply "+result)

}
var x=multiply(2,6)
console.log(x)
var z=function(){
    console.log("this is num 2")
}
z()
function call_another_function(anotherfun){
    console.log("this is the function that call another function")
    anotherfun()
}
call_another_function(z)

call_another_function( function(){
    console.log("this is anonymous function")
})

var m = (number) => {
    console.log(number)
}

m(4)
for(let i=0;i<5;i++){
    let c = 1234;
}

// console.log(c)

for (let  i=0; i<5; i++){
    console.log(i)
}

var day = 1
switch(day){
    case 1: 
    console.log("saturday")
    break;
    default:
    console.log("unkownday")
}

var arr = [1,2,"name"]
console.log(arr)
arr[2] = 3
console.log(arr)
console.log(arr.length)
arr.push(5,7)
arr.pop()
console.log(arr)
arr.slice(1)
arr=[10,20,30,40,20]
console.log(arr)
console.log(arr.indexOf(300))
console.log(arr.lastIndexOf(200))

var ar1=[1,2,3]
var ar2=[7,8,9]
let newArr=ar1.concat(ar2)
console.log(newArr)

let arr =["welcome","salman"]
let str = arr.join("+")
console.log(str)

let ar=["a","c","v","f"]
let sorted=ar.sort()
console.log(sorted)

let ar3=[5,10,20]
console.log(ar3.sort())

let sortedNum=ar3.sort((a,b)=>a-b)
console.log(sortedNum)

let sortedNum2=ar3.sort((a,b)=>b-a)
console.log(sortedNum2)


var arrayIt=[1,2,3,"salman","waleed"]
for(var i=0;i<arrayIt.length;i++)
    console.log(arrayIt[i])

arrayIt.forEach(function(number){
    console.log(number)
})

for(var element of arrayIt){
    console.log(element)
}

let obj1 =document.getElementById("first")
console.log(obj1)

let obj2 =document.getElementsByClassName()
console.log(obj2)

let obj3 = document.getElementsByTagName("h2")
console.log(obj3)

let obj4 = document.querySelector("#skills")
console.log(obj4)

obj1.innerHTML = "first h2 <img src='background.jpg' width = 50>"

obj4.style.background = "white"

obj5 = set