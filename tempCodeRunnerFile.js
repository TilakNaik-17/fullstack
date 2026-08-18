let number=number(prompt("enter a number"));

const  factorial =(number)=>{

    let result=1;

    for(let i=0;i<number;i++){
        result= result*i
    }
return  result;

}

console.log(reduce(factorial))