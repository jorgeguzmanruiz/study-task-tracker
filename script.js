document.getElementById("addButton").addEventListener("click", function(){
    var nameElement = document.getElementById("nameInput");
    var subjectElement = document.getElementById("subjectInput");

    var nameValue = nameElement.value;
    var subjectValue = subjectElement.value;
    
    const list = document.getElementById("taskList");
    const newListItem = document.createElement("li");

    newListItem.textContent = "Name: " + nameValue + "\n Subject: " + subjectValue;
    newListItem.style.whiteSpace = "pre-line"; 
    list.appendChild(newListItem);
});