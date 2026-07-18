document.addEventListener("DOMContentLoaded", async ()=>{

try{

const response=await fetch("makanan.json");

const data=await response.json();

let sehat=0;
let cukup=0;
let tidak=0;

let totalSkor=0;

data.forEach(item=>{

    totalSkor+=item.skor;

    if(item.status==="sangat Sehat"){

        sehat++;

    }

    else if(item.status==="Cukup Sehat"){

        cukup++;

    }

    else{

        tidak++;

    }

});

document.getElementById("totalData").innerText=data.length;

document.getElementById("sehat").innerText=sehat;

document.getElementById("tidakSehat").innerText=tidak;

document.getElementById("rataSkor").innerText=

Math.round(totalSkor/data.length);

buatPie(sehat,cukup,tidak);

buatBar(data);

}

catch(e){

console.log(e);

}

});

function buatPie(sehat,cukup,tidak){

new Chart(

document.getElementById("pieChart"),

{

type:"pie",

data:{

labels:[

"Sehat",

"Cukup",

"Tidak"

],

datasets:[{

data:[

sehat,

cukup,

tidak

],

backgroundColor:[

"#22c55e",

"#eab308",

"#ef4444"

]

}]

}

});

}

function buatBar(data){

let protein=0;

let lemak=0;

let karbo=0;

data.forEach(m=>{

protein+=m.protein;

lemak+=m.lemak;

karbo+=m.karbohidrat;

});

new Chart(

document.getElementById("barChart"),

{

type:"bar",

data:{

labels:[

"Protein",

"Lemak",

"Karbo"

],

datasets:[{

data:[

protein,

lemak,

karbo

]

}]

}

});

}




// =====================================
// DASHBOARD
// =====================================

let makanan=[];

fetch("makanan.json")

.then(res=>res.json())

.then(data=>{

makanan=data;

loadDashboard();

});

function loadDashboard(){

document.getElementById("totalDataset").innerHTML=makanan.length;

let sehat=0;

let cukup=0;

let tidak=0;

makanan.forEach(m=>{

let skor=hitungSkor(m);

if(skor>=7){

sehat++;

}

else if(skor>=4){

cukup++;

}

else{

tidak++;

}

});

document.getElementById("jumlahSehat").innerHTML=sehat;

document.getElementById("jumlahCukup").innerHTML=cukup;

document.getElementById("jumlahTidak").innerHTML=tidak;

let favorit=

JSON.parse(localStorage.getItem("favorit"))||[];

document.getElementById("jumlahFavorit").innerHTML=

favorit.length;

let riwayat=

JSON.parse(localStorage.getItem("riwayat"))||[];

document.getElementById("jumlahRiwayat").innerHTML=

riwayat.length;

}


