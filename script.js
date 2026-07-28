let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

render();

function addTask(){

let input=document.getElementById("taskInput");

if(input.value==="") return;

tasks.push({

text:input.value,

done:false

});

input.value="";

save();

}

function render(){

let ul=document.getElementById("tasks");

ul.innerHTML="";

let completed=0;

tasks.forEach((task,index)=>{

let li=document.createElement("li");

if(task.done){

li.classList.add("done");

completed++;

}

li.innerHTML=`

<span>${task.text}</span>

<div class="action">

<span class="icon" onclick="toggle(${index})">✅</span>

<span class="icon" onclick="removeTask(${index})">🗑</span>

</div>

`;

ul.appendChild(li);

});

let percent=tasks.length==0?0:(completed/tasks.length)*100;

document.getElementById("bar").style.width=percent+"%";

document.getElementById("count").innerHTML=`${completed} / ${tasks.length} Completed`;

}

function toggle(index){

tasks[index].done=!tasks[index].done;

save();

}

function removeTask(index){

tasks.splice(index,1);

save();

}

function save(){

localStorage.setItem("tasks",JSON.stringify(tasks));

render();

}