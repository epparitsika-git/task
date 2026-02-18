
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
const taskList = document.getElementById('task-list');


function addTask(){
  const taskInput = document.getElementById('task');
  const taskText = taskInput.value.trim();
  if(taskText !== ""){
    // Store as an object {name: "...", done: false}
    tasks.push({ name: taskText, done: false });
    localStorage.setItem('tasks', JSON.stringify(tasks));
    taskInput.value = "";
    renderTasks();
  }
}


function deleteTask(index){
  tasks.splice(index, 1);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

function toggleDone(index){
  tasks[index].done = !tasks[index].done;
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

function renderTasks(){
  taskList.innerHTML = "";
  tasks.forEach((task, index)=>{
    const li = document.createElement('li');
    li.innerHTML = `
      <span style="text-decoration:${task.done ? 'line-through' : 'none'}">
        ${task.name}
      </span>
      <div>
        <button onclick="toggleDone(${index})">${task.done ? 'Undo' : 'Done'}</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}


renderTasks();
