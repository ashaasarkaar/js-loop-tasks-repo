/***

Generate a multiplication table for number 9

 */


/*programming hero*/

var num = 9;
for(let i = 1; i <= 10; i++)
{

    var multiplicationTable = num*i;
    console.log('|----------------------------------|')
    console.log(i, 'X' , num, '=' , multiplicationTable)  
}
console.log('|----------------------------------|')
