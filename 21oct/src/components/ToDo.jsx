import './styles/ToDo.css'
export default function ToDo ({task, onComplete}) {
  return (<li onClick={()=>onComplete(task.id)} className={task.complete ? 'complete' : ''}>{task.text}</li>)
}