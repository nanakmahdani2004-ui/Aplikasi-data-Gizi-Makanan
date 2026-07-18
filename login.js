document.getElementById("loginForm").addEventListener("submit",function(e){

e.preventDefault();

const username=document.getElementById("username").value.trim();

const password=document.getElementById("password").value;

const error=document.getElementById("errorMsg");

error.style.display="none";

if(

username==="ilhammahdani" &&

password==="2222105091"

){

localStorage.setItem("loggedIn","true");

window.location="index.html";

return;

}

let akun=

JSON.parse(localStorage.getItem("akun"))||[];

let login=

akun.find(

a=>

a.username===username &&

a.password===password

);

if(login){

localStorage.setItem("loggedIn","true");

localStorage.setItem("namaLogin",login.nama);

localStorage.setItem("usernameLogin", login.username);

window.location="index.html";

return;

}

error.style.display="block";

});