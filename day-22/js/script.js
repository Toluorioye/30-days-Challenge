const hobbies = ['cooking', 'designing', 'coding', 'reading', 'singing']
console.log(hobbies[0])
console.log(hobbies.length)

hobbies.push('skiing')
hobbies.pop();

//for loop

for (let i=0; i<=10; i++){
        console.log(i)
}

//timestable loop

let num = 12
 
for (let i=0; i<=12; i++){      
        console.log(
              `${num} * ${i} = ${num * i} `  
        )
}

//for of loop
for(hobby of hobbies){
        console.log(hobby)
}



//while loop
let countDown = 5;
while (countDown >= 1){
console.log(countDown);
countDown--;
if (countDown === 1){
        console.log(`${countDown} Go!`)
}
}

//looping through an array of numbers
let numbers = [2, 10, 24, 3, 8];
let total = 0;
for (number of numbers){
        total +=number
}
console.log(total)