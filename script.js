document.getElementById("addButton").addEventListener("click", function(){
    var nameInput = document.getElementById("nameInput");
    var subjectInput = document.getElementById("subjectInput");
    const ol = document.getElementById("taskList");

    var name = nameInput.value;
    var subject = subjectInput.value;

    const li = document.createElement("li");
    const span = document.createElement("span");
    const statusSpan = document.createElement("span");
    const completeButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    span.textContent = "Name: " + name + "\n Subject: " + subject;
    statusSpan.textContent = "Status: Incomplete"
    statusSpan.style.color = "orange"
    deleteButton.textContent = "Delete"
    completeButton.textContent = "Complete Task"
    
     completeButton.addEventListener('click', function() {
        statusSpan.textContent = "Status: Complete";
        statusSpan.style.color = "green";
        
        span.style.textDecoration = "line-through";
        span.style.color = "gray";
        
        completeButton.remove();
    });

    deleteButton.addEventListener('click', function() {
        li.remove();
    });

    ol.appendChild(li);
    li.appendChild(span);
    li.appendChild(statusSpan);
    li.appendChild(completeButton);
    li.appendChild(deleteButton);
    
});


