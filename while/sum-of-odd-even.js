
/*programming hero*/

// Subtask-1:

// Display sum of all the odd numbers from 81 to 131.

let i = 81;
let sum = 0;
while(i <= 131){
    if(i % 2 === 1){
        sum = sum + i;
    } 
    i++;
}
//  console.log(sum)
 
// Subtask-2:

// Display sum of all the even numbers from 206 to 311.

let a = 206;
var evenSum = 0;
while( a <= 311){
    if(a % 2 === 0){
        evenSum +=a;
    }
    a++;
}
// console.log(evenSum)