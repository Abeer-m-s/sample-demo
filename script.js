console.log("hello")
console.error("warn")
console.warn("warning")
alert("alert")

// to print to the page through js
document.writeln("welcome to java script")
// for multi line comment /* content*/
// 3 ways to declare variables let,var and const(cannot be allowed to reassign value)
// functions are defined using arrow function

const pi=3.14

// to check datatype
console.log(typeof(pi))
// in js all int,float or anything is just number

// to print just value
console.log(pi)


// debuggging
// pi=3.14

// variable declaration
var name

// assignment
name="abs"

let profession="trainer"
console.log(profession)

var name="adms"
console.log(name)

// let cannot be re declared but var can be and can be changed too,let can be changed
// let profession="name"

console.log(100/5)
// modulus
console.log(100%5)
// exponent
console.log(2**5)
// assignmeent operator
let a=2
a+=3
console.log(a)
let b=5
b*=10
console.log(b)

// boolean value is given using small letter
let flag1=true
let flag2=false

// logical operators
// or ||
  console.log(flag1|| flag2) 
//   and &&
  console.log(flag1 && flag2)
//   not !
console.log(!flag1)

// comparison
// compare if flag1=flag2
console.log(flag1==flag2)
let c=10
let d="10"
// c sshows equal to d,because we are only checking the value
console.log(c==d)
// value and type comparison
console.log(c===d)
console.log(c>=d)
console.log(c>d)
console.log((flag1!=flag2)||(2==3))

// conditional statements
let x=30
let y=20
if(x>y)
{
    console.log(`${x} is greater`)
}
else if(y<x)
{
    console.log(`${y} is greater`)
}
else
{
    console.log("both are equal")
}

// time of the day
// function new Date with get option gives date,time,seconds etc
let date=new Date().getDate()
if (date==2)
{
    console.log("today is second day of month")
}

let time=new Date().getHours()

if(time>6 && time<12)
{
    console.log("good morning")
}
else if(time>12 && time<18)
{
    console.log("good evening")
}
else
{
    console.log("good night")
}

// for loops
let sum=0
let sumeven=0
for(let i=0;i<=10;i++)
{
    sum+=i
    if(i%2==0)
    {
        sumeven+=i
    }
}
console.log(sum)
console.log(sumeven)

// object can be declared without class (objects{})
let student={
    name:"HARI",
    age:"22",
    hobby:"playing"

}
console.log(student)
console.log(student.name)

// array[]
let seasons=["winter","summer"]
console.log(seasons)
console.log(seasons.length)
console.log(seasons[1])

for(i=0;i<seasons.length;i++)
{
    console.log(seasons[i])
}
// if we give i<=season.length we get undefined,which is also a datatype in js

// functions in js
// declaration
function sum1()
{
   sum=0
 sumeven=0
for( i=0;i<=10;i++)
{
    sum+=i
    if(i%2==0)
    {
        sumeven+=i
    }
}
console.log(sum)
console.log(sumeven)  
}
sum1()

// or


function sum2(n)
{
   sum=0
 sumeven=0
for( i=0;i<=n;i++)
{
    sum+=i
    if(i%2==0)
    {
        sumeven+=i
    }
}
return sum
 
}
const nap= sum2(5)
console.log(nap)

// age of vote problem

function vote(age){
if(age>=18)
{
    return "eligible"
}
else
{
    return "not eligible"
}
}
const result=vote(16)
console.log(result)
// array of objects

const employee=[{name:"john",class:2},{name:"sunil",class:3},{name:"sana",class:10}]
// for each operation works on array

employee.forEach(display)
function display(val)
{
    console.log(val)
}
// problem
let num=[10,20,30,40,50]
function s(n)
{
    n+=5
    console.log(n)
}
num.forEach(s)

// arrow function

function add(a,b)
{
    return a+b
}

// here we remove functiona and make it const/any type,fn =parameter arrow body
let addn=(a,b)=> {
    return a+b
} 

console.log(addn(5,5))
// retyping function to arrow function
let sum3=(n)=>
{
   sum=0
 sumeven=0
for( i=0;i<=n;i++)
{
    sum+=i
    if(i%2==0)
    {
        sumeven+=i
    }
}
return sum
 
}
console.log(sum3(10))


// retyping for each using arrow function
const display1=(val)=>
{
    console.log(val)
}

employee.forEach(display1)




// document.getElementById("demo").innerText="hello world";
const m =document.getElementsByClassName("intro");
document.getElementById("demo").innerHTML="the first para (index 0) with class m is"+ m[0].innerHTML;

const output=document.querySelector("#output")
output.textContent="Hello RIT"

function displayDate(){
    document.getElementById("demo").innerHTML= Date()
}

