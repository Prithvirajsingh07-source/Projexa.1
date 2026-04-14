async function login(){

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

const res = await fetch("/login",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({email,password})
});

const data = await res.json();

if(data.status==="success"){
window.location="dashboard.html";
}else{
alert("Invalid login");
}

}

async function signup(){

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

await fetch("/signup",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({email,password})
});

alert("Account created");

}