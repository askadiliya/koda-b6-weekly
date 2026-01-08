function cekTanggal(strTanggal) {
    if (strTanggal.length === 10) {
        if (strTanggal[2] === "-" && strTanggal[5] === "-") {
            const tanggal = new Date(strTanggal);

            const day = String(tanggal.getDate()).padStart(2, "0");
            const month = String(tanggal.getMonth() + 1).padStart(2, "0"); 
            const year = tanggal.getFullYear();

            console.log(`Format Tanggal Awal : ${day}-${month}-${year}`);

            const formattedDate = `${day}/${month}/${year}`;
            return `Hasil Konversi ke DD/MM/YYYY : ${formattedDate}`;
        } else {
            return 'Delimiter harus menggunakan "-"';
        }
    } else {
        return "Format input kurang, tulis dalam bentuk tanggal-bulan-tahun contoh: 04-09-2002";
    }
}

export default cekTanggal;
