// function periksaLists(jenisLapangan, durasiSewa){
//     const listLapangan = ["lapangan-futsal", "lapangan-badminton"];
    
//         for (i = 0; i < listLapangan.length; i++){
//         if(jenisLapangan !== listLapangan[i] && durasiSewa !== Number){
//             console.log("tidak valid")
//             return true
//         }else{
//             return false
//         }
//         };

    
// };


function billingList(jenisLapangan, durasiSewa){
// if(periksaLists(jenisLapangan,durasiSewa)){
//     return 0

// if({
    if(jenisLapangan === "lapangan-futsal"){
        if(durasiSewa <= 1){
            return 80000
        }else{
            return 80000 + (durasiSewa-1) * 50000
        }

    }else{
        if(durasiSewa <= 1){
            return 40000
        }else{
            return 40000 + (durasiSewa-1) * 250000
        }
    }
};


const listPesanan1 = [
    {lapangan : "lapangan-futsal", durasi : 3},
    {lapangan : "lapangan-futsal", durasi : 1},
    {lapangan : "lapangan-badminton", durasi : 2},
    {lapangan : "lapangan-badminton", durasi : 4},
    {lapangan : "lapangan-badminton", durasi : 1},
];

console.log(billingList(listPesanan1[0].lapangan, listPesanan1[0].durasi));

function hasil(listPesanan){
    let total = 0;
    
    for (i = 0; i < listPesanan.length; i++){
        const penyingkat = billingList(listPesanan[i].lapangan, listPesanan[i].durasi);
        console.log(`Untuk ${listPesanan[i].lapangan} biaya berjumlah ${penyingkat}`);
        total += penyingkat;
        
    };
    return "Total semuanya " + total
}

console.log(hasil(listPesanan1));

// untuk hasil ai saya menanyakan kenapa saya salah membuat validasi errornya saja, jadi saya penasaran pakai ai. yang index jawaban saya, yang ai penasaran hasil lain

