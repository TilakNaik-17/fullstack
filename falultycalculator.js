let a=prompt("enter ur 1st number:")
let b=prompt("enter ur 2nd number:")
let operator =prompt("enter ur operator(like +,-,*,/)")

let random =Math.random();

if(random<0.25){
    if(operator=='+'){
        console.log(a-b);
    }
    else if(operator=='*'){
        console.log(a/b);

    }
    else if(operator=='-'){
        console.log(a+b)
    }
    else{
        console.log(a*b)
    }
}