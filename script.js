// Obtain list
    const taskList = document.getElementById("taskList");
// Obtain counters
const completedCounter = document.querySelector("#completeCounter");
const incompleteCounter = document.querySelector("#incompleteCounter");

// Add a task by clicking the Add task button
document.getElementById("addButton").addEventListener("click", addTask);

function addTask() {
    // Obtain inputs
    const nameInput = document.getElementById("nameInput");
    const subjectInput = document.getElementById("subjectInput");

    // Obtain input values
    const taskName = nameInput.value;
    const taskSubject = subjectInput.value;

    // Avoid creating tasks without name or subject
    if (taskName === "" || taskSubject === "") {
        return;
    }

    // Create new task
    const task = createTask(taskName,taskSubject);

    // Add task to the list
    taskList.appendChild(task);

    // Increase incomplete task counter by 1
    updateCounter(incompleteCounter, 1);
}

function createTask(taskName, taskSubject){
    // Create task element
    const task = document.createElement("li");

    // Create task child elements
    const name = document.createElement("span");
    const subject = document.createElement("span");
    const status = document.createElement("span");
    const completeBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");
    let isComplete = false;

    // Define content of task child elements
    name.textContent = "Name: " + taskName;
    subject.textContent = "Subject: " + taskSubject;
    status.textContent = "Status: Incomplete";
    completeBtn.textContent = "Complete Task";
    deleteBtn.textContent = "Delete";

    // Style task child elements
    status.style.color = "orange";

    // Add task child elements to the task element
    task.append(name, subject, status, completeBtn, deleteBtn);

    completeBtn.addEventListener('click', function() {
        if (isComplete) {
            return;
        }

        isComplete = true;

        completeTask(name, subject, status);
        
        // Decrease incomplete counter and increase completed counter
        updateCounter(incompleteCounter, -1);
        updateCounter(completedCounter, 1);
        
        completeBtn.remove();
    });

    deleteBtn.addEventListener('click', function() {
        // Decrease the corresponding counter before removing the task
        if (isComplete){
            updateCounter(completedCounter, -1);
        } else {
            updateCounter(incompleteCounter, -1);
        }
        task.remove();
    });

    return task;
}

// Set task as completed
function completeTask(name, subject, status){
    // Update content of status element
    status.textContent = "Status: Completed";

    // Update style of task child elements
    name.style.textDecoration = subject.style.textDecoration = "line-through";
    name.style.color = subject.style.color = "gray";
    status.style.color = "green";
}

// Increase or decrease a counter
function updateCounter(counter, change){
    let num = parseInt(counter.textContent, 10);
    num += change;
    counter.textContent = num;
}

