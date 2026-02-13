// Validasi lapangan dan durasi
function periksaLists(jenisLapangan, durasiSewa) {
    const listLapangan = ["lapangan-futsal", "lapangan-badminton"];

    // cek durasi harus angka
    if (typeof durasiSewa !== "number") {
        console.log("Durasi bukan angka");
        return false;
    }

    // cek lapangan harus ada di list
    if (!listLapangan.includes(jenisLapangan)) {
        console.log("Lapangan tidak valid");
        return false;
    }

    return true; // valid
}

// Hitung biaya sewa
function billingList(jenisLapangan, durasiSewa) {
    if (!periksaLists(jenisLapangan, durasiSewa)) {
        throw new Error("Input tidak valid: lapangan atau durasi salah");
    }

    if (jenisLapangan === "lapangan-futsal") {
        return durasiSewa <= 1
            ? 80000
            : 80000 + (durasiSewa - 1) * 50000;
    } else {
        return durasiSewa <= 1
            ? 40000
            : 40000 + (durasiSewa - 1) * 250000;
    }
}

// Data pesanan
const listPesanan1 = [
    { lapangan: "lapangan-futsal", durasi: 3 },
    { lapangan: "lapangan-futsal", durasi: 1 },
    { lapangan: "lapangan-badminton", durasi: 2 },
    { lapangan: "lapangan-badminton", durasi: 4 },
    { lapangan: "lapangan-badminton", durasi: 1 },
];
const listPesanan2 = [
    { lapangan: "lapangan-futsal", durasi: 3 },
    { lapangan: "lapangan-futsal", durasi: 1 },
    { lapangan: "lapangan-badminton", durasi: "m" },
    { lapangan: "lapangan-badminton", durasi: 4 },
    { lapangan: "lapangan-badminton", durasi: 1 },
];

// Hitung total semua pesanan
function hasil(listPesanan) {
    let total = 0;
    for (let i = 0; i < listPesanan.length; i++) {
        const biaya = billingList(listPesanan[i].lapangan, listPesanan[i].durasi);
        console.log(`Untuk ${listPesanan[i].lapangan} biaya berjumlah ${biaya}`);
        total += biaya;
    }
    return "Total semuanya " + total;
}

// Tes
console.log(hasil(listPesanan1));
console.log(hasil(listPesanan2));