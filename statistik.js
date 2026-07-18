// =========================================
// STATISTIK ANALISIS GIZI
// Mengambil data dari FAVORIT
// =========================================

// Ambil data favorit
let favorit = JSON.parse(localStorage.getItem("favorit")) || [];

// Hitung statistik
let sehat = 0;
let cukup = 0;
let tidak = 0;

favorit.forEach(item => {

    if (item.Status === "Sangat Sehat") {
        sehat++;
    }

    if (item.Status === "Cukup Sehat") {
        cukup++;
    }

    if (item.Status === "Tidak Sehat") {
        tidak++;
    }

    // merubah statistik menjadi persen langkah berikutnya

});

// Tampilkan ringkasan
let total = favorit.length;

let persenSehat = 0;
let persenCukup = 0;
let persenTidak = 0;

if(total > 0){

    persenSehat = ((sehat / total) * 100).toFixed(1);

    persenCukup = ((cukup / total) * 100).toFixed(1);

    persenTidak = ((tidak / total) * 100).toFixed(1);

}

document.getElementById("totalData").innerText = "100%";

document.getElementById("totalSehat").innerText =
persenSehat + "%";

document.getElementById("totalCukup").innerText =
persenCukup + "%";

document.getElementById("totalTidak").innerText =
persenTidak + "%";

// =========================================
// GRAFIK BATANG
// =========================================

const barCanvas = document.getElementById("barChart");

if (barCanvas) {

    new Chart(barCanvas, {

        type: "bar",

        data: {

            labels: [
                "Sangat Sehat",
                "Cukup Sehat",
                "Tidak Sehat"
            ],

            datasets: [{

                label: "Jumlah Makanan",

                data: [
                    sehat,
                    cukup,
                    tidak
                ],

                backgroundColor: [
                    "#28a745",
                    "#ffc107",
                    "#dc3545"
                ],

                borderRadius: 8

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    display: false
                }

            },

            scales: {

                x: {

                    ticks: {

                        color: "#222",

                        font: {

                            size: 16,

                            weight: "bold"

                        }

                    }

                },

                y: {

                    beginAtZero: true,

                    ticks: {

                        stepSize: 1,

                        precision: 0,

                        color: "#222",

                        font: {

                            size: 16,

                            weight: "bold"

                        }

                    }

                }

            }

        }

    });

}


// =========================================
// GRAFIK PIE
// =========================================

const pieCanvas = document.getElementById("pieChart");

if (pieCanvas) {

    new Chart(pieCanvas, {

        type: "pie",

        data: {

            labels: [

                "Sangat Sehat",

                "Cukup Sehat",

                "Tidak Sehat"

            ],

            datasets: [{

                data: [

                    sehat,

                    cukup,

                    tidak

                ],

                backgroundColor: [

                    "#28a745",

                    "#ffc107",

                    "#dc3545"

                ],

                borderWidth: 2,

                borderColor: "#ffffff"

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    position: "top",

                    labels: {

                        font: {

                            size: 16,

                            weight: "bold"

                        },

                        padding: 20,

                        boxWidth: 20

                    }

                }

            }

        }

    });

}