
// 1:-using Reduce method

// const number = [10,20,30,40,50];

// const Total = number.reduce((sum,number)=> sum + number,0);

// console.log(Total);


// 2:-Using Do-While loop

const numbers = [10,20,30,40,50]

let totalSum=0;
let index=0;

do{
    totalSum+=numbers[index]
    index++;
}while(index < numbers.length);

console.log(totalSum);
