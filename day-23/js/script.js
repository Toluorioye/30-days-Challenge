// greeting function

function greeting(name){
        console.log(`Hello ${name}`)
}
greeting('Tolu');
greeting("Ope")


// sum function
function add(a,b){
        return a + b;
}
let sum = add(12, 3)
console.log(sum)

//discount calculator
function calculateDiscount(price, percent){
 if (typeof price !== "number" ||
        typeof percent !== "number" ||
        price < 0 ||
        percent < 0 ||
        percent > 100
 ){
        throw new error("Invalid price or percent.")
 }
 return price - (price * (percent/100))
}
let discount = calculateDiscount(1200, 20)
console.log(discount)

//age function
function isAdult(age){
        if (age >= 18){
                return true
        }
        return false
}
console.log(isAdult(12))

//arrow function
const addition = (a, b) => a + b;
console.log(addition(3, 70))

//default value parameter
function greeting(name = "Friend"){
        console.log(`Hello ${name}`)
}
greeting();