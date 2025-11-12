const STORAGE_KEY = 'simple_todo_tasks_v1';
input.style.borderRadius = '8px';
input.style.marginRight = '6px';


titleDiv.replaceWith(input);
input.focus();
input.setSelectionRange(0, input.value.length);


function commit(){
const v = input.value.trim();
if(v){
tasks = tasks.map(t => t.id === id ? {...t, text: v} : t);
}
render();
}
function cancel(){ render(); }


input.addEventListener('keydown', (e)=>{
if(e.key === 'Enter') commit();
else if(e.key === 'Escape') cancel();
});
input.addEventListener('blur', commit);
}


todoForm.addEventListener('submit', (e)=>{
e.preventDefault();
addTask(taskInput.value);
taskInput.value = '';
taskInput.focus();
});


filterBtns.forEach(btn=>{
const f = btn.dataset.filter;
if(!f) return;
btn.addEventListener('click', ()=>{
filterBtns.forEach(b => b.classList.remove('active'));
btn.classList.add('active');
currentFilter = f;
render();
});
});


clearCompletedBtn.addEventListener('click', ()=>{
clearCompleted();
});
clearAllBtn.addEventListener('click', ()=>{
clearAll();
});


document.addEventListener('keydown', (e)=>{
if((e.ctrlKey || e.metaKey) && e.key === 'Enter'){
if(document.activeElement === taskInput) return;
taskInput.focus();
}
});


render();
