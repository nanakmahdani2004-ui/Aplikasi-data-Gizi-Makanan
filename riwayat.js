let riwayat = JSON.parse(localStorage.getItem("riwayat")) || [];

tampilkanRiwayat();

function tampilkanRiwayat(){

let html="";

if(riwayat.length==0){

html=`

<tr>

<td colspan="5">

Belum ada riwayat.

</td>

</tr>

`;

}
else{

riwayat.forEach((item,index)=>{

html+=`

<tr>

<td>${index+1}</td>

<td>${item.nama}</td>

<td>

<span class="${
item.status==="Sangat Sehat"
?"status sangat-sehat":
item.status==="Cukup Sehat"
?"status cukup-sehat":
"status tidak-sehat"
}">

${item.status}

</span>

</td>
<td>${item.tanggal}</td>

<td>

<button
class="btn-hapus"
onclick="hapusRiwayat(${index})">

Hapus

</button>

</td>

</tr>

`;

});

}

document
.getElementById("riwayatBody")
.innerHTML=html;

}

function hapusRiwayat(index){

if(confirm("Hapus riwayat ini?")){

riwayat.splice(index,1);

localStorage.setItem(

"riwayat",

JSON.stringify(riwayat)

);

tampilkanRiwayat();

}

}

function hapusSemuaRiwayat(){

if(confirm("Yakin ingin menghapus semua riwayat?")){

localStorage.removeItem("riwayat");

riwayat=[];

tampilkanRiwayat();

}

}