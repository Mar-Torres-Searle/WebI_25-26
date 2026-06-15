let taskNumber = 0;
let tasks = [];


window.addEventListener('load', () => {
  //cargar datos si existen JSON.parse
  //crear una tarea por cada elemento del array
  const saved = localStorage.getItem('tasks');
  if (saved) {
    tasks = JSON.parse(saved);
    taskNumber = tasks.length; // mantener numeración
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.setAttribute('id', `id${index}`);
      li.textContent = task.text;
      if (task.done) li.classList.add('done');
      li.onclick = () => onTask(index);
      document.querySelector('ul').appendChild(li);
    });
  }
  
})

  
function addTask (text) { 

  const li = document.createElement('li'); 
  li.setAttribute('id', `id${taskNumber}`); 
  li.textContent = text;                    
  li.onclick = () => onTask(taskNumber); 
  document.querySelector('ul').appendChild(li);
  
  tasks.push({ text: text, done: false });
  localStorage.setItem('tasks', JSON.stringify(tasks));

  document.querySelector('#newtask').value = '';
  taskNumber++; 
  //actualizar lista y salvar datos JSON.stringify 

}


function addNewTask () {
  const task = document.querySelector('#newtask').value;
  addTask(task);
  //actualizar localStorage y la lista
}

function onTask (taskId){
  //buscar la tarea (el li)
  const task = document.querySelector(`#${taskId}`);
  task.classList.toggle('done');
  
}

