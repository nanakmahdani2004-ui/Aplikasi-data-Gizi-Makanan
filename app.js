// ======================================
// APLIKASI ANALISIS GIZI MAKANAN
// ======================================

// ==========================
// VARIABEL GLOBAL
// ==========================
const username =
localStorage.getItem("usernameLogin");

let dataMakanan = [];

let daftarPDF =
JSON.parse(localStorage.getItem("daftarPDF")) || [];



// ==========================
// LOAD DATASET JSON
// ==========================

fetch("makanan.json")

.then(response => response.json())

.then(data=>{

    dataMakanan=data;

    console.log("Dataset berhasil dimuat");

    console.log(dataMakanan.length+" Data");

})

.catch(error=>{

    console.log(error);

});



// ==========================
// SEARCH MAKANAN 
// ==========================

document

.getElementById("searchInput")

.addEventListener("input",function(e){

let keyword=

e.target.value

.toLowerCase()

.trim();

if(keyword===""){

document

.getElementById("SangatsehatList")

.innerHTML="";

document

.getElementById("cukupSehatList")

.innerHTML="";

document

.getElementById("tidakSehatList")

.innerHTML="";

return;

}

tampilkanMakanan(keyword);

});




// ======================================
// HITUNG SKOR GIZI
// ======================================

function hitungSkorGizi(m){

let skor=0;

let kalori=

Number(m.Kalori);

let protein=

Number(m.Protein);

let lemak=

Number(m.Lemak);

let lemakJenuh=

Number(m.Lemak_Jenuh);

let gula=

Number(m.Gula);

let serat=

Number(m.Serat);



// =======================
// KALORI
// =======================

if(kalori<=100){

skor+=1;

}

else if(kalori<=250){

skor+=1;

}

else if(kalori<=400){

skor+=0;

}

else{

skor-=1;

}



// =======================
// PROTEIN
// =======================

if(protein>=20){

skor+=1;

}

else if(protein>=10){

skor+=1;

}

else{

skor+=0;

}



// =======================
// LEMAK
// =======================

if(lemak<=10){

skor+=1;

}

else if(lemak<=17){

skor+=1;

}

else{

skor-=1;

}



// =======================
// LEMAK JENUH
// =======================

if(lemakJenuh<=5){

skor+=1;

}

else{

skor-=1;

}



// =======================
// GULA
// =======================

if(gula<=5){

skor+=1;

}

else if(gula<=10){

skor+=1;

}

else{

skor-=1;

}



// =======================
// SERAT
// =======================

if(serat>=5){

skor+=1;

}

else if(serat>=1){

skor+=1;

}

else{

skor+=0;

}

return skor;

}


// ======================================
// MENENTUKAN STATUS MAKANAN
// ======================================

function kategoriMakanan(skor){

    if(skor>=6){

        return "Sangat Sehat";

    }

    else if(skor>=4){

        return "Cukup Sehat";

    }

    else{

        return "Tidak Sehat";

    }

}




// ======================================
// WARNA STATUS
// ======================================

function warnaStatus(status){

    if(status==="Sangat Sehat"){

        return "status sangat-sehat";

    }

    else if(status==="Cukup Sehat"){

        return "status cukup-sehat";

    }

    else{

        return "status tidak-sehat";

    }

}




// ======================================
// REKOMENDASI MAKANAN
// ======================================

function buatRekomendasi(m){

let pesan=[];


// =========================
// PROTEIN
// =========================

if(Number(m.Protein)>=20){

pesan.push("✅ Tinggi protein, baik untuk pertumbuhan dan pembentukan otot.");

}

else if(Number(m.Protein)>=10){

pesan.push("✅ Protein cukup baik untuk kebutuhan tubuh.");

}

else{

pesan.push("⚠️ Kandungan protein rendah.");

}



// =========================
// SERAT
// =========================

if(Number(m.Serat)>=5){

pesan.push("✅ Sangat baik untuk kesehatan pencernaan.");

}

else if(Number(m.Serat)>=2){

pesan.push("✅ Mengandung serat.");

}

else{

pesan.push("⚠️ Serat rendah.");

}



// =========================
// LEMAK
// =========================

if(Number(m.Lemak)>17){

pesan.push("⚠️ Lemak tinggi, konsumsi jangan berlebihan.");

}

else if(Number(m.Lemak)>10){

pesan.push("⚠️ Lemak sedang, konsumsi secukupnya.");

}

else{

pesan.push("✅ Lemak masih dalam batas aman.");

}



// =========================
// GULA
// =========================

if(Number(m.Gula)>10){

pesan.push("⚠️ Kandungan gula tinggi.");

}

else{

pesan.push("✅ Kandungan gula aman.");

}



// =========================
// KALORI
// =========================

if(Number(m.Kalori)>400){

pesan.push("⚠️ Kalori cukup tinggi.");

}

else if(Number(m.Kalori)>250){

pesan.push("⚠️ Kalori sedang.");

}

else{

pesan.push("✅ Kalori relatif rendah.");

}



return pesan.join("<br>");

}




// ======================================
// WAKTU KONSUMSI
// ======================================

function waktuKonsumsi(m){

let kalori=

Number(m.Kalori);

let gula=

Number(m.Gula);

let lemak=

Number(m.Lemak);

let protein=

Number(m.Protein);



// tinggi protein

if(protein>=20){

return "🥩 Sangat baik dikonsumsi saat makan siang atau setelah berolahraga.";

}



// tinggi gula

if(gula>10){

return "🍰 Sebaiknya tidak dikonsumsi terlalu sering dan hindari malam hari.";

}



// tinggi lemak

if(lemak>17){

return "🍗 Sebaiknya dikonsumsi saat siang hari.";

}



// rendah kalori

if(kalori<=100){

return "🥗 Cocok sebagai camilan sehat.";

}



// sedang

if(kalori<=300){

return "🍚 Cocok untuk makan pagi maupun siang.";

}



// tinggi kalori

return "🍛 Cocok dikonsumsi sebelum aktivitas berat.";

}




// ======================================
// MENENTUKAN SKOR DAN STATUS
// ======================================

// ======================================
// MENENTUKAN SKOR DAN STATUS
// ======================================

function analisisMakanan(m){

    let skor = hitungSkorGizi(m);

    let status = kategoriMakanan(skor);

    return{

        skor: skor,

        status: status,

        warna: warnaStatus(status),

        rekomendasi: buatRekomendasi(m),

        waktu: waktuKonsumsi(m)

    };

}

// ======================================
// SIMPAN RIWAYAT
// ======================================

function simpanRiwayat(nama,status){

    let dataRiwayat =
    JSON.parse(localStorage.getItem("riwayat")) || [];

    // Cek apakah makanan sudah pernah masuk riwayat
    let sudahAda = dataRiwayat.find(item => item.nama === nama);

    if(sudahAda){
        return;
    }

    dataRiwayat.unshift({

        nama: nama,

        status: status,

        tanggal: new Date().toLocaleString("id-ID")

    });

    localStorage.setItem(

        "riwayat",

        JSON.stringify(dataRiwayat)

    );

}

// ======================================
// MENAMPILKAN HASIL PENCARIAN
// ======================================

function tampilkanMakanan(keyword){

let sangatsehat=[];

let cukupSehat=[];

let tidakSehat=[];



dataMakanan.forEach(m=>{

const nama = m.Nama_Makanan.toLowerCase().trim();

if (nama !== keyword) {
    return;
}



let hasil = analisisMakanan(m);

// Simpan riwayat HANYA saat makanan berhasil dicari
simpanRiwayat(
    m.Nama_Makanan,
    hasil.status
);

simpanStatistik(hasil.status);



let row=`

<tr>

<td><strong>${m.Nama_Makanan}</strong></td>

<td>${m.Kalori} kcal</td>

<td>${m.Protein} g</td>

<td>${m.Lemak} g</td>

<td>${m.Lemak_Jenuh} g</td>

<td>${m.Gula} g</td>

<td>${m.Serat} g</td>

<td>

<div class="skor">

${hasil.skor}

</div>

</td>

<td>

<span class="${hasil.warna}">

${hasil.status}

</span>

</td>

<td class="rekomendasi">

${hasil.rekomendasi}

<br><br>

🕒 <b>${hasil.waktu}</b>

</td>

<td>

<button

class="btn-simpan"

onclick="simpanKePDF('${m.Nama_Makanan}')"

>

💾 Simpan

</button>

<br><br>

<button

class="btn-favorit"
onclick="tambahFavorit('${m.Nama_Makanan}')">

⭐ Favorit

</button>


</td>

</tr>

`;



if(hasil.status==="Sangat Sehat"){

sangatsehat.push(row);

}

else if(hasil.status==="Cukup Sehat"){

cukupSehat.push(row);

}

else{

tidakSehat.push(row);

}



});



document

.getElementById("sangatsehatList")

.innerHTML=

buatTabel(sangatsehat);



document

.getElementById("cukupSehatList")

.innerHTML=

buatTabel(cukupSehat);



document

.getElementById("tidakSehatList")

.innerHTML=

buatTabel(tidakSehat);



}




// ======================================
// MEMBUAT TABEL
// ======================================

function buatTabel(data){

if(data.length===0){

return `

<div style="padding:20px;text-align:center">

Tidak ada data.

</div>

`;

}



return `

<table class="tabel">

<thead>

<tr>

<th>Nama</th>

<th>Kalori</th>

<th>Protein</th>

<th>Lemak</th>

<th>Lemak Jenuh</th>

<th>Gula</th>

<th>Serat</th>

<th>Skor</th>

<th>Status</th>

<th>Rekomendasi</th>

<th>Aksi</th>

</tr>

</thead>

<tbody>

${data.join("")}

</tbody>

</table>

`;

}

// ======================================
// SIMPAN MAKANAN KE DAFTAR PDF
// ======================================

function simpanKePDF(nama){

let makanan = dataMakanan.find(

item => item.Nama_Makanan === nama

);

if(!makanan){

return;

}



// ===============================
// CEK DUPLIKAT
// ===============================

let sudahAda = daftarPDF.find(

item => item.Nama_Makanan === nama

);

if(sudahAda){

alert("Makanan sudah disimpan.");

return;

}



// ===============================
// HITUNG HASIL ANALISIS
// ===============================

let skor = hitungSkorGizi(makanan);

let hasil = {

    skor: skor,

    status: kategoriMakanan(skor),

    rekomendasi: buatRekomendasi(makanan),

    waktu: waktuKonsumsi(makanan)

};



// ===============================
// SIMPAN KE ARRAY
// ===============================

daftarPDF.push({

Nama_Makanan : makanan.Nama_Makanan,

Kalori : makanan.Kalori,

Protein : makanan.Protein,

Lemak : makanan.Lemak,

Lemak_Jenuh : makanan.Lemak_Jenuh,

Gula : makanan.Gula,

Serat : makanan.Serat,

Skor : hasil.skor,

Status : hasil.status,

Rekomendasi : hasil.rekomendasi,

Waktu : hasil.waktu

});

localStorage.setItem(
    "daftarPDF",
    JSON.stringify(daftarPDF)
);

//=======
//problem
//=======

tampilDaftarPDF();

alert("Makanan berhasil disimpan.");

}




// ======================================
// MENAMPILKAN DAFTAR PDF
// ======================================

function tampilDaftarPDF(){

let html = "";



if(daftarPDF.length===0){

document

.getElementById("listPDF")

.innerHTML=

`

<tr>

<td colspan="5"

style="text-align:center">

Belum ada makanan yang disimpan

</td>

</tr>

`;

return;

}



daftarPDF.forEach((m,index)=>{

html += `

<tr>

<td>${index+1}</td>

<td>${m.Nama_Makanan}</td>

<td>

<span class="${warnaStatus(m.Status)}">

${m.Status}

</span>

</td>

<td>

<div class="skor">

${m.Skor}

</div>

</td>

<td>

<button

class="btn-hapus"

onclick="hapusPDF(${index})"

>

🗑 Hapus

</button>

</td>

</tr>

`;

});



document

.getElementById("listPDF")

.innerHTML = html;

}




// ======================================
// HAPUS MAKANAN
// ======================================

function hapusPDF(index){

if(confirm("Yakin ingin menghapus makanan ini?")){

daftarPDF.splice(index,1);

localStorage.setItem(
    "daftarPDF",
    JSON.stringify(daftarPDF)
);

tampilDaftarPDF();

}

}




// ======================================
// HITUNG TOTAL MAKANAN
// ======================================

function jumlahMakananDisimpan(){

return daftarPDF.length;

}




// ======================================
// RESET DAFTAR
// ======================================

function resetDaftar(){

if(confirm("Hapus seluruh daftar makanan?")){

daftarPDF=[];

localStorage.removeItem("daftarPDF");

tampilDaftarPDF();

}

}


// ======================================
// EXPORT PDF
// ======================================

async function exportPDF(){
    

// =============================
// CEK DATA
// =============================

if(daftarPDF.length===0){

alert("Belum ada makanan yang disimpan.");

return;

}


// =============================
// MEMBUAT PDF
// =============================

const { jsPDF } = window.jspdf;

const doc = new jsPDF("p","mm","a4");


// =============================
// JUDUL
// =============================

doc.setFont("helvetica","bold");

doc.setFontSize(18);

doc.text(

"LAPORAN ANALISIS GIZI MAKANAN",

105,

18,

{align:"center"}

);



// =============================
// TANGGAL
// =============================

doc.setFontSize(10);

doc.setFont("helvetica","normal");

doc.text(

"Tanggal Cetak : "+new Date().toLocaleDateString("id-ID"),

15,

28

);

doc.text(

"Jumlah Makanan : "+daftarPDF.length,

15,

34

);



// =============================
// GARIS
// =============================

doc.line(15,38,195,38);




// =============================
// ISI
// =============================

let y=48;

daftarPDF.forEach((m,index)=>{


doc.setFontSize(12);

doc.setFont("helvetica","bold");

doc.text(

(index+1)+". "+m.Nama_Makanan,

15,

y

);

y+=8;



doc.setFont("helvetica","normal");

doc.setFontSize(10);

doc.text("Kalori        : "+m.Kalori+" kcal",20,y);

y+=6;

doc.text("Protein       : "+m.Protein+" g",20,y);

y+=6;

doc.text("Lemak         : "+m.Lemak+" g",20,y);

y+=6;

doc.text("Lemak Jenuh   : "+m.Lemak_Jenuh+" g",20,y);

y+=6;

doc.text("Gula          : "+m.Gula+" g",20,y);

y+=6;

doc.text("Serat         : "+m.Serat+" g",20,y);

y+=6;

doc.text("Skor          : "+m.Skor,20,y);

y+=6;

doc.text("Status        : "+m.Status,20,y);

y+=6;



let rekom = doc.splitTextToSize(

"Rekomendasi : "+m.Rekomendasi.replace(/<br>/g," "),

160

);

doc.text(rekom,20,y);

y+=rekom.length*6;



doc.text(

"Waktu Konsumsi : "+m.Waktu,

20,

y

);

y+=10;



doc.line(15,y,195,y);

y+=8;



// =============================
// HALAMAN BARU
// =============================

if(y>260){

doc.addPage();

y=20;

}


});




// =============================
// FOOTER
// =============================

let totalHalaman=doc.internal.getNumberOfPages();

for(let i=1;i<=totalHalaman;i++){

doc.setPage(i);

doc.setFontSize(9);

doc.text(

"Halaman "+i+" / "+totalHalaman,

105,

290,

{align:"center"}

);

}




// =============================
// DOWNLOAD
// =============================

doc.save("Laporan_Gizi_Makanan.pdf");

}
// ======================================
// SAAT PERTAMA DIBUKA
// ======================================

window.onload=function(){

daftarPDF =
JSON.parse(localStorage.getItem("daftarPDF")) || [];

tampilDaftarPDF();

};

//==========
//Favorit
//===========

// ======================================
// TAMBAH KE FAVORIT
// ======================================

function tambahFavorit(namaMakanan){

    // Cari makanan
    let makanan = dataMakanan.find(
        m => m.Nama_Makanan === namaMakanan
    );

    if(!makanan){
        alert("Makanan tidak ditemukan.");
        return;
    }

    // Hitung hasil analisis
    let hasil = {

    skor:hitungSkorGizi(makanan),

    status:kategoriMakanan(
        hitungSkorGizi(makanan)
    ),

    rekomendasi:buatRekomendasi(makanan),

    waktu:waktuKonsumsi(makanan)

};
    // Ambil data favorit lama
    let favorit = JSON.parse(localStorage.getItem("favorit")) || [];

    // Cek apakah sudah ada
    let sudahAda = favorit.find(
        item => item.Nama_Makanan === namaMakanan
    );

    if(sudahAda){
        alert("Makanan sudah ada di favorit.");
        return;
    }

    // Simpan
    favorit.push({

        Nama_Makanan : makanan.Nama_Makanan,
        Status : hasil.status,
        Skor : hasil.skor,
        Kalori : makanan.Kalori,
        Protein : makanan.Protein,
        Lemak : makanan.Lemak,
        Lemak_Jenuh : makanan.Lemak_Jenuh,
        Gula : makanan.Gula,
        Serat : makanan.Serat

    });

    localStorage.setItem(
        "favorit",
        JSON.stringify(favorit)
    );

    alert("Berhasil ditambahkan ke favorit.");

}




function simpanStatistik(status){

    let statistik =
        JSON.parse(localStorage.getItem("statistik")) || [];

    statistik.push({

        status: status,

        tanggal: new Date().toLocaleString("id-ID")

    });

    localStorage.setItem(
        "statistik",
        JSON.stringify(statistik)
    );

}




//==== notif//
function toggleNotif(){

    let box=document.getElementById("notifBox");

    if(box.style.display==="block"){

        box.style.display="none";

    }else{

        loadNotif();

        box.style.display="block";

    }

}

function tambahNotif(pesan){

    let data=JSON.parse(localStorage.getItem("notifikasi"))||[];

    data.unshift({

        pesan:pesan,

        waktu:new Date().toLocaleString("id-ID")

    });

    localStorage.setItem(

        "notifikasi",

        JSON.stringify(data)

    );

}

function loadNotif(){

    let list=document.getElementById("notifList");

    let data=JSON.parse(localStorage.getItem("notifikasi"))||[];

    list.innerHTML="";

    data.forEach(item=>{

        list.innerHTML+=`

        <li>

        ${item.pesan}

        <br>

        <small>${item.waktu}</small>

        </li>

        `;

    });

}
