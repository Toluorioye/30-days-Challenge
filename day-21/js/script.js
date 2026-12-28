// Voting checker

const age = Number(prompt("Please enter your age:"));
console.log(age);
if(age >=18){
        console.log(`You are ${age} hence you are eligible to vote`)
}else{
        console.log(`You are ${age} hence you are not eligible to vote`)
}


//Grade program
const score = Number(prompt("Please enter your score:"));
if (score >=70){
        console.log(`You scored ${score} hence you got an A`)
}else if(score >=60){
        console.log(`You scored ${score} hence you got a B`)
}else if(score >=50){
        console.log(`You scored ${score} hence you got a C`)
}else if(score >=40){
        console.log(`You scored ${score} hence you got a D`)
}else{
        console.log(`You scored ${score} hence you got an F`)
}

//logical operators

//&& operator
const username = "Tolulope";
const password = "tolu123";

if (username === "Tolulope" && password === "tolu123"){
        console.log("You have entered the correct login details")
}

//|| operator
const day ="sunday";
if( day === "sunday" || day === "saturday"){
        console.log(day)
}

// NOT operator
const admin = "true";

if (!admin){
        console.log("user")
}


