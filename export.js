let daftarPDF = [];

window.onload = function(){

    daftarPDF = JSON.parse(
        localStorage.getItem("daftarPDF")
    ) || [];

    tampilkanData();

};

function tampilkanData(){

    const tbody =
        document.getElementById("listPDF");

    tbody.innerHTML = "";

    if(daftarPDF.length==0){

        tbody.innerHTML=`
        <tr>
            <td colspan="5">
                Belum ada data.
            </td>
        </tr>
        `;

        return;
    }

    daftarPDF.forEach((m,index)=>{

        tbody.innerHTML+=`

        <tr>

            <td>${index+1}</td>

            <td>${m.Nama_Makanan}</td>

           <td>

<span class="${
m.Status==="Sangat Sehat"
?"status sangat-sehat":
m.Status==="Cukup Sehat"
?"status cukup-sehat":
"status tidak-sehat"
}">

${m.Status}

</span>

</td>

            <td>${m.Skor}</td>

           <td>

    <button
        class="btn-primary"
        onclick="downloadPDF(${index})">

        PDF

    </button>

    <br><br>

    <button
        class="btn-danger"
        onclick="hapusData(${index})">

        Hapus

    </button>

</td>

        </tr>

        `;

    });

}



function downloadPDF(index){

    const m = daftarPDF[index];

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    // ==========================
    // TANGGAL & WAKTU
    // ==========================

    const sekarang = new Date();

    const tanggal = sekarang.toLocaleDateString("id-ID");

    const waktu = sekarang.toLocaleTimeString("id-ID");

    // ==========================
    // JUDUL
    // ==========================

    pdf.setFont("helvetica","bold");
    pdf.setFontSize(18);

    pdf.text("LAPORAN ANALISIS DATA GIZI MAKANAN",105,30,{align:"center"});

    pdf.setLineWidth(0.5);
    pdf.line(20,36,190,36);

    // ==========================
    // INFORMASI CETAK
    // ==========================

    pdf.setFont("helvetica","normal");
    pdf.setFontSize(11);

    pdf.text("Tanggal Cetak : " + tanggal,20,46);
    pdf.text("Waktu Cetak   : " + waktu,20,54);

    pdf.line(20,60,190,60);

    // ==========================
    // DATA MAKANAN
    // ==========================

    let y = 72;

    pdf.setFont("helvetica","bold");
    pdf.setFontSize(14);
    pdf.text("Informasi Makanan",20,y);

    y += 10;

    pdf.setFont("helvetica","normal");
    pdf.setFontSize(12);

    pdf.text("Nama Makanan : " + m.Nama_Makanan,20,y);
    y += 10;

    pdf.text("Status : " + m.Status,20,y);
    y += 10;

    pdf.text("Skor : " + m.Skor,20,y);
    y += 10;

    pdf.text("Kalori : " + m.Kalori + " kkal",20,y);
    y += 10;

    pdf.text("Protein : " + m.Protein + " g",20,y);
    y += 10;

    pdf.text("Lemak : " + m.Lemak + " g",20,y);
    y += 10;

    pdf.text("Lemak Jenuh : " + m.Lemak_Jenuh + " g",20,y);
    y += 10;

    pdf.text("Gula : " + m.Gula + " g",20,y);
    y += 10;

    pdf.text("Serat : " + m.Serat + " g",20,y);

    y += 15;

    pdf.line(20,y,190,y);

    // ==========================
    // FOOTER
    // ==========================

    pdf.setFontSize(10);

    pdf.text(
        "LAPORAN ANALISIS DATA GIZI MAKANAN",
        105,
        285,
        {align:"center"}
    );

    // ==========================
    // SIMPAN
    // ==========================

    pdf.save("Laporan_" + m.Nama_Makanan + ".pdf");

}



function exportSemua(){

    if(daftarPDF.length==0){

        alert("Belum ada data.");

        return;

    }

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    // ==========================
    // TANGGAL & WAKTU
    // ==========================

    const sekarang = new Date();

    const tanggal = sekarang.toLocaleDateString("id-ID");

    const waktu = sekarang.toLocaleTimeString("id-ID");

    let y = 20;

    // ==========================
    // JUDUL
    // ==========================

    pdf.setFont("helvetica","bold");
    pdf.setFontSize(18);
    pdf.text("LAPORAN ANALISIS DATA GIZI MAKANAN",105,20,{align:"center"});

    pdf.setFont("helvetica","normal");
    pdf.setFontSize(11);

    pdf.text("Tanggal Cetak : " + tanggal,20,32);
    pdf.text("Waktu Cetak   : " + waktu,20,40);
    pdf.text("Jumlah Data   : " + daftarPDF.length,20,48);

    pdf.line(20,55,190,55);

    y = 65;

    // ==========================
    // DATA MAKANAN
    // ==========================

    daftarPDF.forEach((m,index)=>{

        pdf.setFont("helvetica","bold");
        pdf.text(`${index+1}. ${m.Nama_Makanan}`,20,y);

        y+=8;

        pdf.setFont("helvetica","normal");

        pdf.text(`Status : ${m.Status}`,30,y);

        y+=8;

        pdf.text(`Skor : ${m.Skor}`,30,y);

        y+=8;

        pdf.text(`Kalori : ${m.Kalori} kkal`,30,y);

        y+=8;

        pdf.text(`Protein : ${m.Protein} g`,30,y);

        y+=8;

        pdf.text(`Lemak : ${m.Lemak} g`,30,y);

        y+=15;

        pdf.line(20,y-5,190,y-5);

        if(y>270){

            pdf.addPage();

            y=20;

        }

    });

    pdf.save("Laporan_Analisis_Gizi.pdf");

}

// ==========================================
// HAPUS SEMUA DATA PDF
// ==========================================

function hapusSemua(){

    if(daftarPDF.length === 0){

        alert("Belum ada data yang dapat dihapus.");

        return;

    }

    if(confirm("Apakah Anda yakin ingin menghapus semua data?")){

        daftarPDF = [];

        // Jika menggunakan storage.js (multi user)
        if(typeof saveData === "function"){

            saveData("daftarPDF", daftarPDF);

        }else{

            // Jika belum menggunakan storage.js
            localStorage.removeItem("daftarPDF");

        }

        tampilkanData();

        alert("Semua data berhasil dihapus.");

    }

}

// ======================================
// HAPUS SATU DATA PDF
// ======================================

function hapusData(index){

    if(!confirm("Yakin ingin menghapus makanan ini?")){
        return;
    }

    daftarPDF.splice(index,1);

    localStorage.setItem(
        "daftarPDF",
        JSON.stringify(daftarPDF)
    );

    tampilkanData();

    alert("Data berhasil dihapus.");

}