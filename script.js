let result = "hasilnya adalah" + " " + (faktorial(5));
console.log(result);

// study kasus 1 penerapan function 
// Kamu diminta membuat fungsi untuk menghitung total harga belanja setelah diskon. Diskonnya berlaku begini:
// | Total Belanja | Diskon |
// | ------------- | ------ |
// | > 500.000     | 20%    |
// | > 300.000     | 10%    |
// | ≤ 300.000     | 0%     |

function afterDiskon(totalBelanja) {
  let diskon = 0;
  if (totalBelanja > 500000) {
    diskon = 0.2;
  } else if (totalBelanja > 300000) {
    diskon = 0.1;
  } else {
    diskon = 0;
  }
  let totalAkhir= totalBelanja - (totalBelanja *= diskon);
  return totalAkhir;
}

console.log(afterDiskon(700000));

// studi kasus 2 
// Sebuah toko online menentukan ongkir berdasarkan berat barang (dalam kilogram):
// | Berat Barang (kg) | Ongkir per kg | Keterangan              |
// | ----------------- | ------------- | ----------------------- |
// | ≤ 1 kg            | Rp 10.000     | Flat untuk 1 kg pertama |
// | > 1 kg dan ≤ 5 kg | Rp 9.000      | Per kg                  |
// | > 5 kg            | Rp 8.000      | Per kg                  |

function operasiHitung(berat) {
  let ongkir;
  if (berat <= 1) {
    ongkir = 8000;
  } else if (berat <= 5) {
    ongkir = 9000;
  } else {
    ongkir = 10000;
  }
  let totalOngkir = berat*ongkir;
  return totalOngkir;
}

console.log("ongkir: Rp " + operasiHitung(2));

// study kasus 3
// Buat sebuah fungsi yang menerima nilai angka (0–100), lalu mengembalikan nilai huruf:
// | Nilai Angka | Nilai Huruf |
// | ----------- | ----------- |
// | 80–100      | A           |
// | 70–79       | B           |
// | 60–69       | C           |
// | 50–59       | D           |
// | 0–49        | E           |

function nilaiAkhir(skor) {
  let huruf;
  let konfirmasi;

  if (skor < 0 || skor > 100) {
    huruf = "-";
    konfirmasi = "Nilai tidak valid";
  } else {
    if (skor <= 49) {
      huruf = "E";
    } else if (skor <= 59) {
      huruf = "D";
    } else if (skor <= 69) {
      huruf = "C";
    } else if (skor <= 79) {
      huruf = "B";
    } else {
      huruf = "A";
    }

    konfirmasi = "Nilai valid";
  }

  return `Nilai huruf: ${huruf}, Status: ${konfirmasi}`;
}

// array
// const arr = [2, 7, 5, 1, 3, 9];
// let max = arr[1];
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] < max) {
//     max = arr[i];
//   }
// }
// console.log(max);

// [1] = 7 > 2 
// [0] = 2 > 7
// [2] = 5 > 7
// [3] = 8 > 7
// max = 8

const hargaBarang = [1000, 2000, 4000,5000];

let total = 0;
let max = hargaBarang[0];
let min = hargaBarang[0];
let jumlah = 0;

for (let i = 0; i < hargaBarang.length; i++) {
  let harga = hargaBarang[i];
  total += harga;

  if (harga > max) {
    max = harga;
  }

  if (harga < min) {
    min = harga;
  }
}

  for (let i = 0; i < hargaBarang.length; i++) {
    if (hargaBarang[i] > 2000) {
      jumlah++;
    }
  }

console.log("daftar harga:", hargaBarang);
console.log("total belanja: Rp" + total);
console.log("Barang termahal: Rp" + max);
console.log("Barang termurah: Rp" + min);
console.log("jumlah barang: " + jumlah);

// input: 5
// *1*3*
// 0*2*4
// *1*3*
// 0*2*4

function dinamicCode(n) {
  for (let i = 0; i < n; i++) {
    let number = "";
    for (let j= 0; j < n; j++) {
      if (i % 2 === 0) {
        number += j % 2 === 0 ? '*' : (j + 0) + "";
      } else {
        number += j % 2 === 0 ? j + 0 + "" : "*";
      }
    }
    console.log(number)
  }
}
dinamicCode(5);
dinamicCode(4);

// Studi Kasus: Program Cek Daftar Pesanan Makanan
// Kita punya daftar pesanan makanan di sebuah kafe.
// Program akan:
// Mengecek pesanan pelanggan.
// Menentukan apakah makanan tersedia atau tidak.
// Menghitung jumlah total pesanan yang tersedia.
const menuKafe = ["teh manis", "mie ayam", "siomay", "es jeruk"];

function cekPesanan (pesananPelanggan) {
  let jumlahTersedia = 0;

  for (let i = 0; i < pesananPelanggan.length; i++) {
    let item = pesananPelanggan[i];

   if (menuKafe.includes(item)) {
    console.log(`${item} tersedia`);
    jumlahTersedia++;
   } else {
    console.log(`${item} tidak tersedia`);
   }
  }

  console.log(`Total menu tersedia: ${jumlahTersedia}`);
}

const pesananHariIni = ["teh manis", "nasi goreng"];
cekPesanan(pesananHariIni);