const inputBox=document.querySelector("input");
const submitBtn=document.querySelector("button");
const taskList=document.getElementById("task-list");


submitBtn.addEventListener("click",()=>{
const taskText=inputBox.value.trim();

if (taskText==="") {
    alert("please enter a task !")
    return
}
const li =document.createElement("li");
li.textContent=taskText;

li.addEventListener("click", () => {
        li.style.textDecoration = li.style.textDecoration === "line-through" ? "none" : "line-through";
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.style.marginLeft = "10px";

    deleteBtn.addEventListener("click", () => {
        taskList.removeChild(li);
    });

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    inputBox.value = "";
});

