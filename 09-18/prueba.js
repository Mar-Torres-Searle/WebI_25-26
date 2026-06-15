console.log("Hello world");

//Arrow functions

const suma = (a, b) =>{
    const resultado = a + b;
    console.log(resultado);
    return resultado;

}

const res = suma(5, 7);

const cuadrado =a =>a*a;
const cuadrado2 =a =>(a*a);

const res1 = cuadrado(2);
console.log(res1);
const res2 = cuadrado2(2);
console.log(res2);

//Closures

function getUserID(country){
    let count = 0;

    return function(){
        count +=1;
        return country+count;
    }
}

const userID_ES = getUserID("ES");
const userID_FR = getUserID("FR");

console.log(userID_ES());
console.log(userID_ES());
console.log(userID_FR());
console.log(userID_FR());

//json objects


const myJSONObject = '{"Name": "Jhon", "age": 47}';
console.log('JSONobject: ', myJSONObject);

//Convertir string JSON a objeto JS
const myObject = JSON.parse(myJSONObject);
console.log('JS object: ', myObject);
console.log('myObject.age: ', myObject.age);

myObject.age++;
//convertir objeto a string JSON
const myNewJSONObject = JSON.stringify(myJSONObject);
console.log('new JSON object: ', myNewJSONObject);


