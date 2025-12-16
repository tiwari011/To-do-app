document.addEventListener('DOMContentLoaded', () => {


    const todoinput = document.getElementById('todo-input');
    const aadtaskbutton = document.getElementById('add-task-btn');
    const todolist = document.getElementById('todo-list');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => renderTask(task));

    aadtaskbutton.addEventListener('click', () => {
        const taskText = todoinput.value.trim();
        if (taskText === "") return;

        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false,
        };
        tasks.push(newTask);
        saveTask()
        renderTask(newTask);
        todoinput.value = "";

    });
    function renderTask(task) {
        const li =document.createElement('li');
        li.setAttribute('data-id',task.id);
if(task.completed) li.classList.add("completed");
        li.innerHTML=`<span>${task.text}</span>
        <button>delete</button>`;
        li.addEventListener('click',(e)=>{
            if(e.target.tagName ==='BUTTOn')return ;
            task.completed= !task.completed
            li.classList.toggle('completed')
            saveTask()

        });
        li.querySelector('button').addEventListener('click',(e)=>{
            e.stopPropagation()
            tasks = tasks.filter(t=> t.id !==task.id)
            li.remove();
            saveTask();
        })
        todolist.appendChild(li);



    }
    function saveTask() {
        localStorage.setItem('tasks', JSON.stringify(tasks));

    }

})