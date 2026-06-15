import { useState } from 'react'
import './App.css'
import FormToDo from './components/FormToDo.jsx'
import {v4} from 'uuid'
import ToDoList from './components/ToDoList.jsx'
import Logo from './components/Logo.jsx'

function App() {

  const[tasks, setTasks]= useState([])
  const[list, setList]= useState([])

  function handleNewTask(task){
    console.log(task);
    const newTask ={
      text: task,
      id: v4(),
      complete: false
    }

    setTasks([...tasks, newTask]);
  }

  function handleComplete(id){
    const modified = tasks.map(item=>{
      if(item.id === id){
        item.complete = !item.complete;
      }
      return item;
    })
    setTasks(modified);
    //console.log("Completado", id)
  }

  function handleDelete(id){
    const modified = tasks.filter(item => 
      (item.id !== id)
    )
    setTasks(modified);
  }

  return(
  <>
    <Logo></Logo>
    <FormToDo onSubmit={handleNewTask}></FormToDo>
    <ul>
      <ToDoList tasks={tasks} onComplete={handleComplete} handleDelete={handleDelete}></ToDoList>
    </ul>
  </>
  )
}

export default App
