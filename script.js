document.addEventListener('DOMContentLoaded', () => {
    const addTaskButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Função para criar a nova tarefa
    function createTask(taskContent) {
        const li = document.createElement('li');
        li.classList.add('task');

        const span = document.createElement('span');
        span.textContent = taskContent;
        li.appendChild(span);

        // Botão para marcar como concluída
        const completeButton = document.createElement('button');
        completeButton.textContent = 'Concluir';
        completeButton.classList.add('complete-btn');
        li.appendChild(completeButton);

        // Botão para excluir tarefa
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Excluir';
        deleteButton.classList.add('delete-btn');
        li.appendChild(deleteButton);

        taskList.appendChild(li);

        // Adicionar evento para marcar como concluída
        completeButton.addEventListener('click', () => {
            li.classList.toggle('completed');
        });

        // Adicionar evento para excluir tarefa
        deleteButton.addEventListener('click', () => {
            taskList.removeChild(li);
        });
    }

    // Evento para adicionar uma tarefa
    addTaskButton.addEventListener('click', () => {
        const taskContent = taskInput.value.trim();

        if (taskContent) {
            createTask(taskContent);
            taskInput.value = ''; // Limpar o campo de input
        }
    });

    // Permitir adicionar tarefa pressionando a tecla Enter
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTaskButton.click();
        }
    });
});
