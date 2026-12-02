
// 1:-Using using sir method
var n=2;

function Code(n){
    const result = n*n
    return result;
}

var Code2 = Code(n);

var Code4 = Code(n);

console.log(Code2,Code4);

// 2:- Using normal function method

function Squer(number){
    return number*number
}

console.log(Squer(25));
console.log(Squer(50));

// 3:-Arrow Function

const Calculate = (number)=>{
    return number*number
}

console.log(Calculate(2));
console.log(Calculate(3));

