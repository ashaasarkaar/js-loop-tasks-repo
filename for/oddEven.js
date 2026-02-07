/***

Subtask-1:

Find all the odd numbers from 61 to 100.

 */


/***


Subtask-2:

Find all the even numbers from 78 to 98.

 */

/*programming hero*/

// subtask -1

for(let i = 61; i <= 100; i++)
{
    if(i % 2 === 0){
        continue;
    }
    // console.log(i)
}
for(let i = 61; i <= 100; i+=2){
    // console.log(i);
}

// subtask-2

for(let i = 78; i <= 98; i+=2){
    // console.log(i);
}

for(let i = 78; i <= 98; i++)
{
    if(i % 2 === 1){
        continue;
    }
    console.log(i)
}
