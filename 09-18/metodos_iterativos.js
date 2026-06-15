//map
const students = ["Marc", "John", "Peter", "Mary"];

const studentsINSO = students.map(students =>{
    return{
        name:students,
        group: "INSOA"
    }
})
console.log(studentsINSO);

const array = [0, 7, 3, 2, 8];

const duplicateValue = array.map( array =>
    array*2
    /*{
    return array*2;
    }*/
);

console.log(duplicateValue);

//filter

const students1 = [{name: 'Marc', group:'INSOA'},{name: 'Rachel', group:'INSG'},{name: 'John', group:'INSG'}, {name: 'Mary', group:'INSOB'}];

const filterINSG = students1.filter(array => array.group === 'INSG');

console.log(filterINSG);

//forEach

students1.forEach(
    (item, index) => console.log(`${index}: ${item.name}`)
);

//spread operator

const array1 = [1, 2, 4, 6,8, 10];
const array2 =[...array1];

//modificar el array 1
array1[0] = 100;
console.log(array1);
console.log(array2);
//modificar el array 2
array2[0] = 200;
console.log(array1);
console.log(array2);



const arrayObj = [{name:'Carlos', age: 20}, {name:'Maria', age: 21}, {name:'Juan', age: 22}];
const arrayObj2 = [...arrayObj];
console.log(arrayObj);
console.log(arrayObj2);
arrayObj[0] = {name:"Patrick", age: 23};
console.log(arrayObj);
console.log(arrayObj2);
arrayObj[1].name = "Alejandro";
console.log(arrayObj);
console.log(arrayObj2);