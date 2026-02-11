let user=localStorage.getItem("user");
let tasks=getTasks();

function render(){
let out="";
tasks.forEach((t,i)=>{
if(t.student===user){
let late=new Date()>new Date(t.deadline)?"late":"";
out+=`
<div class="task">
<b>${t.title}</b> (${t.subject})<br>
Deadline: ${t.deadline}<br>
<textarea id="text${i}" placeholder="Your answer"></textarea>
<input type="file" onchange="validate(this)">
<button onclick="submit(${i})">Submit</button>
<span class="${late}">${late?"Late":""}</span>
</div>`;
}
});
myTasks.innerHTML=out;
}

function submit(i){
tasks[i].text=document.getElementById("text"+i).value;
tasks[i].status="Submitted";
saveTasks(tasks);
alert("Submitted");
render();
}

function validate(input){
let f=input.files[0];
if(f.size>2*1024*1024) alert("Max 2MB");
}

function logout(){localStorage.clear();location.href="index.html"}

render();