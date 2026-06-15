import { MdDelete } from "react-icons/md";
import './styles/ToDo.css'
export default function ToDo ({task, onComplete, handleDelete}) {
    function onDelete(event){
        handleDelete(task.id);
        event.stopPropagation();
    }
    return (
        <li onClick={()=>onComplete(task.id)} className={task.complete ? 'complete' : ''}>
            {task.text} 
            <MdDelete onClick={onDelete}></MdDelete>
        </li>
    )



}