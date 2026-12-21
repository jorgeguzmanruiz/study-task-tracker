// Obtain table
const taskTable = document.getElementById("taskTable");

// Obtain counters
const completedCounter = document.querySelector("#completeCounter");
const incompleteCounter = document.querySelector("#incompleteCounter");

// Load tasks array with localStorage string || Create array
let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

// Add a task by clicking the Add task button
document.getElementById("addButton").addEventListener("click", addTask);

function addTask() {
    // Obtain inputs
    const nameInput = document.getElementById("nameInput");
    const subjectInput = document.getElementById("subjectInput");

    // Obtain content of inputs
    const taskName = nameInput.value.trim();
    const taskSubject = subjectInput.value.trim();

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

    // Add task to the tasks array
    tasks.push(task);

    saveTasks();

    displayTasks();

    // Reset content of inputs 
    nameInput.value = "";
    subjectInput.value = "";
}

// Show list of tasks
function displayTasks() {
    taskTable.innerHTML = "";

    // Create number variables for counters
    let completed = 0;
    let incomplete = 0;

    tasks.forEach((task, index) =>{
        const taskRow = createTaskRow(task, index);
        taskTable.appendChild(taskRow);
        if(task.isComplete) {
            completed++;
        } else {
            incomplete++;
        }
    })

    setCounters(completed, incomplete);
}

function setCounters(completed, incomplete){
    completedCounter.textContent = completed;
    incompleteCounter.textContent = incomplete;
}

function createTaskRow(task, index){
    // Create task row
    const taskRow = document.createElement("tr");

    // Create task data elements
    const status = document.createElement("td");
    const name = document.createElement("td");
    const subject = document.createElement("td");
    const actions = document.createElement("td");

    // Create buttons
    const completeBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");

    // Define content of task data elements
    status.textContent = task.isComplete
        ? "Completed"
        : "Incomplete";
    name.textContent = task.name;
    subject.textContent = task.subject;
    completeBtn.textContent = "Complete Task";
    deleteBtn.textContent = "Delete";

    // Apply styles for completed or incompleted tasks
    if(task.isComplete) {
        name.style.textDecoration = subject.style.textDecoration = "line-through";
        name.style.color = subject.style.color = "gray";
        status.style.color = "green";
    } else {
        status.style.color = "orange";
        completeBtn.addEventListener('click', function() {
            tasks[index].isComplete = true;
            saveTasks();
            displayTasks();
        });
        actions.append(completeBtn);
    }

    // Delete a Task
    deleteBtn.addEventListener('click', function() {
        tasks.splice(index, 1);
        saveTasks();
        displayTasks();
    });

    actions.append(deleteBtn);

    // Add elements to the task row
    taskRow.append(status, name, subject, actions);

    return taskRow;
}

// Save tasks array as localStorage string
function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

displayTasks();
