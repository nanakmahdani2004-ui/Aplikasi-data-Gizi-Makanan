let daftarFavorit =
JSON.parse(localStorage.getItem("favorit")) || [];

tampilkanFavorit();

function tampilkanFavorit(){

    let tbody =
    document.getElementById("favoritBody");

    if(daftarFavorit.length===0){

        tbody.innerHTML=`

        <tr>

        <td colspan="5">

        Belum ada makanan favorit.

        </td>

        </tr>

        `;

        return;

    }

    let html="";

    daftarFavorit.forEach((m,index)=>{

        html+=`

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

        class="btn-hapus"

        onclick="hapusFavorit(${index})">

        Hapus

        </button>

        </td>

        </tr>

        `;

    });

    tbody.innerHTML=html;

}

function hapusFavorit(index){

    if(confirm("Hapus makanan favorit ini?")){

        daftarFavorit.splice(index,1);

        localStorage.setItem(

            "favorit",

            JSON.stringify(daftarFavorit)

        );

        tampilkanFavorit();

    }

}

function hapusSemuaFavorit(){

    if(confirm("Hapus semua favorit?")){

        daftarFavorit=[];

        localStorage.removeItem("favorit");

        tampilkanFavorit();

    }

}

