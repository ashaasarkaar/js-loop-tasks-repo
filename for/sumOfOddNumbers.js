




// Subtask-1:

// Display sum of all the odd numbers from 91 to 129.

let oddSum = 0;
for(let i = 91; i <= 129; i++)
{
    if(i % 2 === 0)
    {
        continue;
    }
    oddSum+=i;
}
// console.log(oddSum)


// Subtask-2:

// Display sum of all the even numbers from 51 to 85.

let evenSum = 0;
for(let i = 51; i <= 85; i++){
    if(i % 2 === 1){
        continue;
    }
    console.log(i);
    evenSum=evenSum + i;
}
console.log(evenSum)