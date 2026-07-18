let daftarPDF = [];
function simpanKePDF(){

}
function tampilDaftarPDF(){

}
function hapusPDF(){

}
function exportPDF(){

}

function simpanKePDF(nama){

    const makanan = dataMakanan.find(
        x=>x.Nama_Makanan===nama
    );

    if(!makanan) return;

    const cek = daftarPDF.find(
        x=>x.Nama_Makanan===nama
    );

    if(cek){

        alert("Makanan sudah disimpan.");

        return;

    }

    daftarPDF.push({

        ...makanan,

        skor:hitungSkorGizi(makanan),

        status:kategoriMakanan(
            hitungSkorGizi(makanan)
        )

    });

    tampilDaftarPDF();

}