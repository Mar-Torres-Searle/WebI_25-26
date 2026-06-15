import { useRef, useEffect} from "react";

export default function Winner ({player, onOk}) {
    const text = (player!== 'Empate')?`El ganador es ${player}`: 'Empate';
    const ref = useRef(null);

    useEffect(() =>{
        if(player !== null){
            ref.current.showModal();
        }else{
            ref.current.close();
        }
    },[player]);

    return (
        <dialog  ref={ref} >
            <div id ="winner">
                <h1>{text}</h1>
                <button onClick={onOk}> Start</button>
            </div>
        </dialog>
    )
  }


  // en vez de un div tiene que devolver un dialog con el h1 dentro