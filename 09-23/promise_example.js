function sinParametros (){
    console.log("Functions");

}

function conParametros(key){
    console.log(`Hello ${key}`)
}

//Incorrecto
function numero1 (callback, key){
    setTimeout(callback(key), 3000);

}

numero1(conParametros, "Maria");

//correcto
function numero2 (callback, key){
    setTimeout(()=> callback(key), 3000);
}

numero2(conParametros, "Maria");

function numero3 (callback, key){
    setTimeout(callback, 3000);
}

numero3(conParametros, "Maria");