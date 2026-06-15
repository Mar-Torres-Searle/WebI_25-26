import { useEffect } from 'react'
import './pokemon.css'
import { useState } from 'react'

export default function Pokemon () {

    const[list, setList] = useState([])

    useEffect(()=>{
        
    },[])

    return(
        <ul>
            {list.map(item => <li key={item.name}>{item.name}</li>)}
        </ul>
    )
}