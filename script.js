// Obtain list
const taskList = document.getElementById("taskList");
// Obtain counters
const completedCounter = document.querySelector("#completeCounter");
const incompleteCounter = document.querySelector("#incompleteCounter");

// Create array of tasks with localStorage
let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

// Add a task by clicking the Add task button
document.getElementById("addButton").addEventListener("click", addTask);

// Create number variables for counters
let completed = 0;
let incomplete = 0;

function addTask() {
    // Obtain inputs
    const nameInput = document.getElementById("nameInput");
    const subjectInput = document.getElementById("subjectInput");

    // Obtain content of inputs
    const taskName = nameInput.value;
    const taskSubject = subjectInput.value;

    // Avoid creating tasks without name or subject
    if (taskName === "" || taskSubject === "") {
        return;
    }

    // Create new task
    const task = {
        name: taskName,
        subject: taskSubject,
        isComplete: false
    }

    // Add task to the localStorage Array
    tasks.push(task);

    saveTasks();

    displayTasks();

    // Reset content of inputs 
    nameInput.value = "";
    subjectInput.value = "";
}

// Show list of tasks
function displayTasks() {
    taskList.innerHTML = "";

    completed = 0;
    incomplete = 0;

    tasks.forEach(createTaskItem)

    completedCounter.textContent = completed;
    incompleteCounter.textContent = incomplete;
}

function createTaskItem(task, index){
    // Create task item
    const item = document.createElement("li");

    // Create task item elements
    const name = document.createElement("span");
    const subject = document.createElement("span");
    const status = document.createElement("span");
    const completeBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");

    // Define content of task item elements
    name.textContent = "Name: " + task.name;
    subject.textContent = "Subject: " + task.subject;
    status.textContent = task.isComplete
        ? "Status: Completed"
        : "Status: Incomplete";
    completeBtn.textContent = "Complete Task";
    deleteBtn.textContent = "Delete";

    // Apply styles for completed or incompleted tasks and increase respective counter
    if(task.isComplete) {
        name.style.textDecoration = subject.style.textDecoration = "line-through";
        name.style.color = subject.style.color = "gray";
        status.style.color = "green";
        completed++;
    } else {
        status.style.color = "orange";
        incomplete++;
        
    }

    // Delete a Task
    deleteBtn.addEventListener('click', function() {
        tasks.splice(index, 1);
        saveTasks();
        displayTasks();
    });

    // Add elements to the task item
    item.appendChild(name);
    item.appendChild(subject);
    item.appendChild(status);
    if(!task.isComplete){
        completeBtn.addEventListener('click', function() {
            tasks[index].isComplete = true;
            saveTasks();
            displayTasks();
        });
        item.appendChild(completeBtn);
    }
    item.appendChild(deleteBtn);

    taskList.appendChild(item);

}

// Save LocalStorage Array changes
function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

displayTasks();
