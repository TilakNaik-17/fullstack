let random=Math.random();
let first, second,third

if (random<0.33){
    first="crazy"
}

else if(random<0.66 && random>=0.33){
    first="Amazing"
}

else{
    first="fire"
}

if (random<0.33){
    second="bros"
}

else if(random<0.66 && random>=0.33){
    second="emitted"
}

else{
    second="hub"
}

if (random<0.33){
    third="engine"
}

else if(random<0.66 && random>=0.33){
    third="foods"
}

else{
    third="garments"
}

console.log(`${first} ${second} ${third}`)