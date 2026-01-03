let m = require('moment')

function toSlashFormat(tanggal){
    if(m(tanggal, "DD-MM-YYYY", true).isValid()){
        console.log(`Format Tanggal Awal : ${tanggal}`)
        let slash = m(tanggal ,"DD-MM-YYYY", true)
        slash = slash.format("DD/MM/YYYY")
        return `Hasil Konversi ke DD/MM/YYYY : ${slash}`
    }else{
        return "Input Tanggal Tidak Valid Format Tanggal Harus Tanggal-Bulan-Tahun dan di rentang yang valid"
    }
}

console.log(toSlashFormat("01-01-2026"))
console.log(toSlashFormat("99-01-2026"))
console.log(toSlashFormat("09-99-2026"))
console.log(toSlashFormat("2026"))
console.log(toSlashFormat("2026-01-01"))
console.log(toSlashFormat("1"))
console.log(toSlashFormat(1))
console.log(toSlashFormat(true))