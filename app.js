const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('taskList');
const clearAll = document.getElementById('clearAll');
const STORAGE_KEY = 'todo_tasks';

function loadTasks(){
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}
function saveTasks(tasks){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
function render(){
  const tasks = loadTasks();
  list.innerHTML = '';
  tasks.forEach((t, i)=>{
    const li = document.createElement('li');
    li.textContent = t;
    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.onclick = ()=>{ tasks.splice(i,1); saveTasks(tasks); render(); };
    li.appendChild(del);
    list.appendChild(li);
  });
}

addBtn.onclick = ()=>{
  const v = input.value.trim();
  if(!v) return;
  const tasks = loadTasks();
  tasks.push(v);
  saveTasks(tasks);
  input.value = '';
  render();
};

clearAll.onclick = ()=>{
  localStorage.removeItem(STORAGE_KEY);
  render();
};

render();
