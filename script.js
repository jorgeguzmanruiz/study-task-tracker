document.getElementById("addButton").addEventListener("click", function(){
    var nameInput = document.getElementById("nameInput");
    var subjectInput = document.getElementById("subjectInput");
    const ol = document.getElementById("taskList");

    var name = nameInput.value;
    var subject = subjectInput.value;

    const li = document.createElement("li");
    const span = document.createElement("span");
    const deleteButton = document.createElement("button");

    deleteButton.classList.add("deleteButton");

    span.textContent = "Name: " + name + "\n Subject: " + subject;
    deleteButton.textContent = "Delete"
    
    ol.appendChild(li);
    li.appendChild(span);
    li.appendChild(deleteButton);
});

document.addEventListener('click', function(e) {
  const btn = e.target.closest('.deleteButton');
  
  if (btn) {
    btn.parentElement.remove();
  }
});