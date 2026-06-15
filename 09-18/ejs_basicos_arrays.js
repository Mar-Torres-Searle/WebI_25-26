//Clonar un array con spread
const array1 = [1, 2, 3];
const array2 = [...array1];
console.log(array2);

//combinar arrays con spread

const array3 = [4, 5, 6];
const array4 = [...array1, ...array3];
console.log(array4);

//añadir elementos al array con spread
const array5 = [10, 20, 30 ];
const array6 = [5, ...array5, 40];
console.log(array6);

//rest en desestructuracion
const array7 = [1, 2, 3, 4, 5];
const [primero, ...resto] = array7;
console.log(primero);
console.log(resto);

//funcion con parametros variables
const suma = (...nums) => {
    //suma todos los parametros usando el metodo reduce
    const sumaTotal = nums.reduce((acc, num) => acc + num, 0);
    return sumaTotal;
};