document.getElementById("registerForm").addEventListener("submit",function(e){

e.preventDefault();

const nama=document.getElementById("nama").value.trim();

const username=document.getElementById("username").value.trim();

const password=document.getElementById("password").value;

const konfirmasi=document.getElementById("konfirmasi").value;

const error=document.getElementById("error");

const success=document.getElementById("success");

error.style.display="none";

success.style.display="none";

if(password!==konfirmasi){

error.innerHTML="Password tidak sama.";

error.style.display="block";

return;

}

let akun=

JSON.parse(localStorage.getItem("akun"))||[];

let cek=

akun.find(

a=>a.username===username

);

if(cek){

error.innerHTML="Username sudah digunakan.";

error.style.display="block";

return;

}

akun.push({

nama:nama,

username:username,

password:password

});

localStorage.setItem(

"akun",

JSON.stringify(akun)

);

success.innerHTML="Pendaftaran berhasil.";

success.style.display="block";

setTimeout(()=>{

window.location="login.html";

},1500);

});