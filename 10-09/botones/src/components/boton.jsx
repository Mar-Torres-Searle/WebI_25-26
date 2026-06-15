
export default function Boton({ nombre, mensaje }){
    console.log("Mi boton");
    return(<button onClick={() => alert(mensaje)}>{nombre}</button>) //mensaje va entre llaves pq es una variable no html
}