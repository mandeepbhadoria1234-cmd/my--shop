function login(){
let u=username.value;
let p=password.value;

if(u==="admin" && p==="admin123"){
localStorage.setItem("user","admin");
location.href="admin.html";
}
else if(u.startsWith("student") && p==="123"){
localStorage.setItem("user",u);
location.href="student.html";
}
else alert("Invalid login");
}