const array1 =[1, 2, 3];

//hacen lo mismo
const duplicar = (item) => item*2;
function duplicarTipica (item){
    return (item*2)
}

//hacen lo mismo
const array2 = array1.map(item =>item*2);
const array3 = array1.map(function (item) {return (item*2)});

array1.map(duplicar);
array1.map(duplicarTipica);