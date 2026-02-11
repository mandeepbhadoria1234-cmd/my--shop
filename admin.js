if(localStorage.getItem("user")!=="admin")location.href="index.html";

let tasks=getTasks();

function addTask(){
tasks.push({
title:title.value,
subject:subject.value,
deadline:deadline.value,
student:student.value,
text:"",
file:"",
status:"Pending"
});
saveTasks(tasks);
sendWhatsApp(`New assignment: ${title.value}`);
render();
}

function render(){
let out="";
let stats={Pending:0,Submitted:0,Approved:0,Rejected:0};
tasks.forEach((t,i)=>{
stats[t.status]++;
out+=`
<div class="task">
<b>${t.title}</b> (${t.subject})<br>
Student: ${t.student}<br>
Deadline: ${t.deadline}<br>
Status: ${t.status}<br>
<button onclick="approve(${i})">Approve</button>
<button onclick="reject(${i})">Reject</button>
</div>`;
});
tasksDiv.innerHTML=out;
drawChart(stats);
}

function approve(i){tasks[i].status="Approved";saveTasks(tasks);render();}
function reject(i){tasks[i].status="Rejected";saveTasks(tasks);render();}
function logout(){localStorage.clear();location.href="index.html"}

render();