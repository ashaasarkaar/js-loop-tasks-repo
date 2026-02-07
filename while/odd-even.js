
// Subtask-1:

// Find all the odd numbers from 61 to 100.

let oddNumbers = 60;
while(oddNumbers <= 99){
     oddNumbers++;
    if(oddNumbers % 2 === 0){
        continue;
    }
    // console.log(oddNumbers);
}

let i = 61;
while(i <= 100){
    // console.log(i);
    i+=2;
}


/*programming hero*/
// Subtask-2:

// Find all the even numbers from 78 to 98.

let s = 77;
while(s <= 98){
    s++;
    if(s % 2 === 1){
        continue;
    }
    // console.log(s);
}

let a = 78;
while(a <= 98){
    if(a % 2 === 0){
        console.log(a);
    }
    a++;
}