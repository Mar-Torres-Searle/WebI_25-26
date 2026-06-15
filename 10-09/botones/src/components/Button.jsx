import {useState} from 'react';

export default function Button(){
   

    const [count, setCount] = useState(5);
    let otroContador = 0;

    const handleClick = () => {
        console.log("Contador: ", count);
        setCount(prev => prev + 1);
        setCount(prev => prev + 1);
    }

    console.log("Mi boton: ", count);

    return(<button onClick={handleClick}>Mi boton: {count}</button>);
}