window.BANK_SOAL_MASTER = window.BANK_SOAL_MASTER || {};

(function() {
  const M = (list) => list.map(([q, p, b, bahas]) => ({ q, p, b, bahas }));

  // =========================================================================
  // BAB 1: Bilangan Cacah sampai 10.000 (60 Soal)
  // =========================================================================
  window.BANK_SOAL_MASTER["kls4_mtk_bab1_sesi1"] = M([
    ["Tanda perbandingan yang tepat untuk 4.785 ... 4.875 adalah...", [">", "≥", "=", "<"], 3, "Ribuan sama (4), bandingkan ratusan: 7 ratus lebih kecil dari 8 ratus (<)."],
    ["Faktor dari bilangan 18 adalah...", ["1, 3, 5, 6, 18", "2, 3, 6, 9", "1, 2, 3, 6, 9, 18", "1, 2, 4, 6, 9, 18"], 2, "18 habis dibagi oleh 1, 2, 3, 6, 9, dan 18."],
    ["Lambang bilangan dari 'tujuh ribu empat ratus dua puluh sembilan' adalah...", ["7.249", "7.942", "7.492", "7.429"], 3, "Tujuh ribu (7.000) + empat ratus (400) + dua puluh (20) + sembilan (9) = 7.429."],
    ["Paman memanen 1.450 buah mangga pada hari Senin dan 1.825 buah mangga pada hari Selasa. Jumlah mangga yang dipanen Paman seluruhnya adalah...", ["3.265 buah", "3.275 buah", "3.175 buah", "3.375 buah"], 1, "1.450 + 1.825 = 3.275 buah mangga."],
    ["Hasil penjumlahan dari 2.456 + 1.328 adalah...", ["3.884", "3.774", "3.784", "3.684"], 2, "Satuan: 6+8=14 (tulis 4 simpan 1), puluhan: 1+5+2=8, ratusan: 4+3=7, ribuan: 2+1=3 -> 3.784."],
    ["Nilai angka 9 pada bilangan 9.512 adalah...", ["900", "9.000", "9", "90"], 1, "Angka 9 berada di posisi ribuan sehingga nilainya 9.000."],
    ["Sebuah pabrik roti membuat 3.500 bungkus roti. Sebanyak 1.750 bungkus dikirim ke toko. Sisa roti di pabrik sekarang adalah...", ["1.750 bungkus", "1.650 bungkus", "2.250 bungkus", "1.850 bungkus"], 0, "3.500 - 1.750 = 1.750 bungkus."],
    ["Dekomposisi (uraian) yang tepat untuk bilangan 5.608 adalah...", ["500 + 60 + 8", "5.000 + 600 + 80", "5.000 + 600 + 8", "5.000 + 60 + 8"], 2, "5.608 terdiri dari 5 ribuan, 6 ratusan, 0 puluhan, dan 8 satuan (5.000 + 600 + 8)."],
    ["Urutan bilangan berikut dari yang terkecil ke terbesar yang benar adalah...", ["3.142, 3.241, 3.412, 3.421", "3.421, 3.412, 3.241, 3.142", "3.241, 3.142, 3.412, 3.421", "3.412, 3.241, 3.142, 3.421"], 0, "Bandingkan ratusan dan puluhan: 142 < 241 < 412 < 421."],
    ["Ibu memiliki 84 kue donat yang akan dimasukkan ke dalam 7 kotak sama banyak. Isi setiap kotak adalah...", ["12 kue", "13 kue", "14 kue", "11 kue"], 0, "84 : 7 = 12 kue per kotak."],
    ["Komposisi bilangan dari 3 ribuan + 0 ratusan + 7 puluhan + 4 satuan adalah...", ["3.074", "3.470", "3.740", "3.704"], 0, "3.000 + 0 + 70 + 4 = 3.074."],
    ["Nama bilangan dari 8.065 adalah...", ["Delapan ribu lima puluh enam", "Delapan ratus enam puluh lima", "Delapan ribu enam ratus lima", "Delapan ribu enam puluh lima"], 3, "8 menempati ribuan, 0 ratusan, 6 puluhan, 5 satuan sehingga dibaca delapan ribu enam puluh lima."],
    ["Kelipatan bilangan 7 yang kurang dari 30 adalah...", ["7, 15, 21, 28", "1, 7, 14, 21, 28", "7, 14, 21, 28", "7, 14, 21, 27"], 2, "7×1=7, 7×2=14, 7×3=21, 7×4=28."],
    ["Pada bilangan 6.384, angka 3 menempati nilai tempat...", ["Ribuan", "Puluhan", "Satuan", "Ratusan"], 3, "Dari kiri: 6 ribuan, 3 ratusan, 8 puluhan, 4 satuan."],
    ["Hasil pembagian dari 96 : 4 adalah...", ["22", "24", "26", "28"], 1, "96 : 4 = (80 : 4) + (16 : 4) = 20 + 4 = 24."],
    ["Hasil pengurangan dari 5.430 - 2.185 adalah...", ["3.245", "3.345", "3.355", "3.255"], 0, "5.430 - 2.185 = 3.245 (pinjam 1 puluhan untuk satuan, dan pinjam 1 ratusan untuk puluhan)."],
    ["Hasil perkalian dari 24 × 6 adalah...", ["134", "144", "154", "124"], 1, "20 × 6 = 120 dan 4 × 6 = 24, maka 120 + 24 = 144."],
    ["Di perpustakaan terdapat 6 rak buku. Setiap rak berisi 45 buku cerita. Total buku cerita di perpustakaan tersebut adalah...", ["250 buku", "260 buku", "270 buku", "280 buku"], 2, "6 × 45 = (6 × 40) + (6 × 5) = 240 + 30 = 270 buku."],
    ["Bilangan yang terletak tepat di antara 6.899 dan 6.901 adalah...", ["6.898", "6.902", "6.890", "6.900"], 3, "Setelah 6.899 adalah 6.900, sebelum 6.901."],
    ["Selisih nilai angka 5 pada bilangan 5.450 adalah...", ["4.500", "4.950", "5.050", "4.900"], 1, "Angka 5 pertama bernilai 5.000, angka 5 kedua bernilai 50. Selisihnya: 5.000 - 50 = 4.950."]
  ]);

  window.BANK_SOAL_MASTER["kls4_mtk_bab1_sesi2"] = M([
    ["Faktor persekutuan dari bilangan 12 dan 16 adalah...", ["1, 2, 4", "1, 2, 4, 8", "1, 2, 3, 4", "2, 4, 6"], 0, "Faktor 12: {1,2,3,4,6,12}, Faktor 16: {1,2,4,8,16}. Yang sama adalah 1, 2, dan 4."],
    ["Jika 125 : 5 = n, maka nilai n adalah...", ["35", "25", "30", "20"], 1, "125 : 5 = (100 : 5) + (25 : 5) = 20 + 5 = 25."],
    ["Bilangan prima yang terletak antara 10 dan 20 adalah...", ["11, 13, 15, 17, 19", "11, 15, 17, 19", "12, 14, 16, 18", "11, 13, 17, 19"], 3, "Bilangan prima hanya memiliki 2 faktor (1 dan dirinya sendiri): 11, 13, 17, dan 19."],
    ["Manakah pernyataan perbandingan bilangan cacah berikut yang BENAR?", ["7.432 > 7.423", "6.509 > 6.590", "5.001 = 5.010", "8.120 < 8.102"], 0, "7.432 lebih besar daripada 7.423 karena puluhan 3 > puluhan 2."],
    ["Sebuah bus pariwisata menempuh jarak 2.340 km pada bulan Januari dan 1.895 km pada bulan Februari. Selisih jarak tempuh kedua bulan tersebut adalah...", ["545 km", "435 km", "445 km", "455 km"], 2, "2.340 - 1.895 = 445 km."],
    ["Sebuah bilangan memiliki angka 7 pada ribuan, angka 0 pada ratusan, angka 4 pada puluhan, dan angka 9 pada satuan. Bilangan tersebut adalah...", ["7.049", "7.940", "7.409", "7.094"], 0, "7 ribuan + 0 ratusan + 4 puluhan + 9 satuan = 7.049."],
    ["Hasil dari 37 × 8 adalah...", ["286", "276", "306", "296"], 3, "(30 × 8) + (7 × 8) = 240 + 56 = 296."],
    ["Sebuah toko alat tulis memiliki 144 batang pensil yang dikemas ke dalam 12 pak sama banyak. Isi setiap pak adalah...", ["14 batang", "12 batang", "10 batang", "11 batang"], 1, "144 : 12 = 12 batang pensil."],
    ["Bilangan berikut yang merupakan kelipatan 9 adalah...", ["74", "65", "54", "42"], 2, "9 × 6 = 54, sehingga 54 merupakan kelipatan 9."],
    ["Bilangan empat angka terbesar yang dapat disusun dari angka 3, 8, 1, dan 6 tanpa pengulangan adalah...", ["8.361", "8.163", "8.631", "8.613"], 2, "Urutkan angka dari yang terbesar ke terkecil: 8, 6, 3, 1 menjadi 8.631."],
    ["Aku adalah sebuah bilangan. Jika aku ditambah 1.250, hasilnya menjadi 4.000. Aku adalah bilangan...", ["3.250", "2.750", "2.850", "2.650"], 1, "4.000 - 1.250 = 2.750."],
    ["Jumlah dari 4.000 + 800 + 90 + 3 adalah...", ["4.389", "4.983", "4.893", "4.839"], 2, "Komposisi bilangan: 4.893."],
    ["Siti memiliki 96 butir manik-manik. Ia ingin membuat 8 buah gelang dengan jumlah manik-manik sama banyak. Banyak manik-manik tiap gelang adalah...", ["14 butir", "11 butir", "13 butir", "12 butir"], 3, "96 : 8 = 12 butir manik-manik."],
    ["Bilangan empat angka terkecil yang dapat disusun dari angka 5, 0, 9, dan 2 tanpa pengulangan adalah...", ["0.259", "2.059", "2.509", "2.095"], 1, "Angka 0 tidak boleh di depan, maka urutan terkecil dimulai dari 2 diikuti 0, 5, 9 -> 2.059."],
    ["Hasil dari 16 × 12 adalah...", ["202", "172", "182", "192"], 3, "16 × 10 = 160 dan 16 × 2 = 32 -> 160 + 32 = 192."],
    ["Hasil dari 3.675 + 2.489 - 1.500 adalah...", ["4.464", "4.664", "4.564", "4.764"], 1, "3.675 + 2.489 = 6.164; kemudian 6.164 - 1.500 = 4.664."],
    ["Perhatikan garis bilangan loncat berikut: 4.250, 4.500, 4.750, ..., 5.250. Bilangan yang tepat untuk mengisi titik-titik adalah...", ["4.950", "5.050", "4.850", "5.000"], 3, "Pola bertambah 250 setiap langkah: 4.750 + 250 = 5.000."],
    ["Dalam sebuah gedung pertunjukan terdapat 1.250 kursi penonton. Jika sudah terisi 875 penonton, banyak kursi yang masih kosong adalah...", ["385 kursi", "425 kursi", "375 kursi", "365 kursi"], 2, "1.250 - 875 = 375 kursi kosong."],
    ["Pak Rudi membeli 8 dus air mineral. Setiap dus berisi 24 gelas. Banyak air mineral yang dibeli Pak Rudi adalah...", ["192 gelas", "182 gelas", "202 gelas", "172 gelas"], 0, "8 × 24 = (8 × 20) + (8 × 4) = 160 + 32 = 192 gelas."],
    ["Kelipatan persekutuan pertama (terkecil) dari 4 dan 6 adalah...", ["12", "18", "24", "8"], 0, "Kelipatan 4: 4, 8, 12, 16... Kelipatan 6: 6, 12, 18... Kelipatan persekutuan terkecil adalah 12."]
  ]);

  window.BANK_SOAL_MASTER["kls4_mtk_bab1_sesi3"] = M([
    ["Hasil taksiran terbaik ke ribuan terdekat dari 4.780 + 2.190 adalah...", ["9.000", "6.000", "7.000", "8.000"], 2, "4.780 dibulatkan menjadi 5.000, dan 2.190 menjadi 2.000. Maka 5.000 + 2.000 = 7.000."],
    ["Hasil pembagian dari 225 : 9 adalah...", ["24", "25", "26", "23"], 1, "225 : 9 = (180 : 9) + (45 : 9) = 20 + 5 = 25."],
    ["Selisih antara bilangan terbesar 4 angka dan bilangan terkecil 4 angka adalah...", ["9.999", "9.000", "8.888", "8.999"], 3, "Bilangan terbesar 4 angka = 9.999, terkecil 4 angka = 1.000. Selisihnya 9.999 - 1.000 = 8.999."],
    ["Sebuah bilangan dikalikan 7 menghasilkan 91. Bilangan tersebut adalah...", ["11", "12", "13", "14"], 2, "91 : 7 = 13."],
    ["Angka yang tepat untuk melengkapi operasi 5.420 + ... = 7.900 adalah...", ["2.480", "2.380", "2.420", "2.580"], 0, "7.900 - 5.420 = 2.480."],
    ["Banyak bilangan kelipatan 5 di antara 12 dan 43 adalah...", ["7 bilangan", "8 bilangan", "6 bilangan", "5 bilangan"], 2, "Kelipatan 5 antara 12 dan 43: 15, 20, 25, 30, 35, 40 (ada 6 bilangan)."],
    ["Uang tabungan Rina sebesar Rp6.500,00. Uang tabungan Dani sebesar Rp5.600,00. Uang tabungan Mira sebesar Rp6.050,00. Urutan anak dari yang tabungannya paling banyak adalah...", ["Mira, Rina, Dani", "Rina, Mira, Dani", "Rina, Dani, Mira", "Dani, Mira, Rina"], 1, "6.500 (Rina) > 6.050 (Mira) > 5.600 (Dani)."],
    ["Pada lomba lari maraton, nomor dada peserta adalah 9.376. Angka 7 pada nomor dada tersebut memiliki nilai tempat...", ["Ratusan", "Satuan", "Ribuan", "Puluhan"], 3, "Urutan tempat: 9 ribuan, 3 ratusan, 7 puluhan, 6 satuan."],
    ["Angka yang tepat untuk melengkapi operasi ... - 1.650 = 3.200 adalah...", ["1.550", "4.950", "4.850", "4.750"], 2, "3.200 + 1.650 = 4.850."],
    ["Bilangan 36 merupakan kelipatan dari bilangan-bilangan berikut, KECUALI...", ["8", "4", "9", "6"], 0, "36 habis dibagi 4 (9), 6 (6), dan 9 (4), tetapi tidak habis dibagi 8."],
    ["Sebuah perusahaan air minum memproduksi 4.250 botol pada pagi hari dan 3.875 botol pada siang hari. Total produksi hari itu adalah...", ["7.125 botol", "8.125 botol", "8.225 botol", "8.025 botol"], 1, "4.250 + 3.875 = 8.125 botol."],
    ["Pak Tani memiliki 4.000 kg gabah kering. Sebanyak 2.345 kg dijual ke koperasi. Sisa gabah Pak Tani adalah...", ["1.755 kg", "1.645 kg", "2.655 kg", "1.655 kg"], 3, "4.000 - 2.345 = 1.655 kg."],
    ["Hasil dari 8.500 - (2.400 + 1.850) adalah...", ["4.250", "4.150", "4.350", "4.750"], 0, "Kerjakan dalam kurung dulu: 2.400 + 1.850 = 4.250. Lalu 8.500 - 4.250 = 4.250."],
    ["Budi membeli 3 buku tulis seharga Rp3.250,00 per buku. Total uang yang harus dibayar Budi adalah...", ["Rp9.550,00", "Rp9.750,00", "Rp9.650,00", "Rp9.850,00"], 1, "3 × 3.250 = 9.750."],
    ["Jika A = 18 × 4 dan B = 144 : 2, maka hubungan yang tepat antara A dan B adalah...", ["A > B", "A = B", "A + B = 100", "A < B"], 1, "A = 18 × 4 = 72 dan B = 144 : 2 = 72, jadi A = B."],
    ["Sebuah stadion bola dapat menampung 9.500 penonton. Pada pertandingan semifinal hadir 7.845 penonton. Banyak kursi yang tidak terisi adalah...", ["1.655", "2.655", "1.645", "1.755"], 0, "9.500 - 7.845 = 1.655 kursi."],
    ["Ibu membuat 108 kue pastel untuk acara arisan. Kue tersebut ditata ke dalam 9 piring sama rata. Setiap piring berisi...", ["13 kue", "14 kue", "11 kue", "12 kue"], 3, "108 : 9 = 12 kue."],
    ["Hasil dari 48 × 15 adalah...", ["720", "740", "700", "620"], 0, "48 × 10 = 480, 48 × 5 = 240. Jumlahnya 480 + 240 = 720."],
    ["Lampu merah menyala setiap 6 detik sekali, sedangkan lampu kuning menyala setiap 8 detik sekali. Jika awalnya menyala bersamaan, kedua lampu akan menyala bersamaan lagi pada detik ke-...", ["14", "48", "18", "24"], 3, "Kelipatan 6: 6, 12, 18, 24... Kelipatan 8: 8, 16, 24... Bersamaan pada detik ke-24."],
    ["Semua faktor dari bilangan 24 adalah...", ["1, 2, 3, 6, 8, 12, 24", "1, 2, 4, 6, 8, 24", "1, 2, 3, 4, 6, 8, 12, 24", "2, 3, 4, 6, 8, 12"], 2, "Pasangan perkalian 24: 1×24, 2×12, 3×8, 4×6."]
  ]);

  // =========================================================================
  // BAB 2: Pecahan - Senilai, Membandingkan, Desimal, & Persen (60 Soal)
  // =========================================================================
  window.BANK_SOAL_MASTER["kls4_mtk_bab2_sesi1"] = M([
    ["Sebuah toko memberikan diskon 20% untuk pembelian tas. Bentuk pecahan paling sederhana dari 20% adalah...", ["1/5", "1/2", "1/4", "2/5"], 0, "20% = 20/100, dibagi 20 menjadi 1/5."],
    ["Bentuk pecahan biasa dari 0,09 adalah...", ["9/100", "90/100", "1/9", "9/10"], 0, "Dua angka di belakang koma berarti perseratusan: 9/100."],
    ["Bentuk persen dari 0,65 adalah...", ["6,5%", "0,65%", "650%", "65%"], 3, "0,65 = 65/100 = 65%."],
    ["Dari 100 siswa kelas 4, sebanyak 45 siswa menyukai olahraga renang. Persentase siswa yang menyukai renang adalah...", ["45%", "55%", "0,45%", "4,5%"], 0, "45 dari 100 = 45/100 = 45%."],
    ["Bentuk desimal dari 8% adalah...", ["0,8", "0,80", "0,08", "8,0"], 2, "8% = 8/100 = 0,08."],
    ["Manakah di antara pecahan berikut yang TIDAK senilai dengan 2/3?", ["8/12", "4/6", "9/15", "6/9"], 2, "9/15 disederhanakan (dibagi 3) menjadi 3/5, bukan 2/3."],
    ["Bentuk pecahan biasa dari 0,4 adalah...", ["1/4", "40/10", "4/10", "4/100"], 2, "0,4 memiliki 1 angka di belakang koma, sehingga bernilai 4/10 (atau 2/5)."],
    ["Nilai n yang tepat agar pecahan 3/5 = n/20 menjadi senilai adalah...", ["16", "9", "12", "15"], 2, "Penyebut 5 menjadi 20 dikali 4, maka pembilang 3 × 4 = 12."],
    ["Tanda perbandingan yang tepat untuk 1/4 ... 1/7 adalah...", ["≤", ">", "=", "<"], 1, "Untuk pembilang sama (1), penyebut lebih kecil memiliki nilai lebih besar: 1/4 > 1/7."],
    ["Andi menghabiskan 2/6 bagian kue, sedangkan Bima menghabiskan 1/3 bagian kue yang sama. Siapakah yang memakan kue lebih banyak?", ["Tidak dapat ditentukan", "Andi", "Bima", "Sama banyak"], 3, "2/6 disederhanakan menjadi 1/3, sehingga porsi Andi dan Bima sama banyak."],
    ["Ibu memotong sebuah semangka menjadi 8 bagian sama besar. Rani memakan 3 bagian. Bagian semangka yang dimakan Rani adalah...", ["3/8", "3/5", "5/8", "8/3"], 0, "3 bagian dari keseluruhan 8 bagian ditulis 3/8."],
    ["Pecahan 3/4 jika diubah ke bentuk persen menjadi...", ["80%", "25%", "50%", "75%"], 3, "3/4 = (3×25)/(4×25) = 75/100 = 75%."],
    ["Tanda perbandingan yang tepat untuk 3/8 ... 5/8 adalah...", ["≥", ">", "=", "<"], 3, "Untuk penyebut sama (8), bandingkan pembilang: 3 < 5, maka 3/8 < 5/8."],
    ["Bentuk desimal dari pecahan 25/100 adalah...", ["2,5", "0,25", "25,0", "0,025"], 1, "Perseratusan memiliki 2 angka di belakang koma: 25/100 = 0,25."],
    ["Bentuk desimal dari pecahan 7/10 adalah...", ["0,71", "7,0", "0,07", "0,7"], 3, "Persepuluhan memiliki 1 angka di belakang koma: 7/10 = 0,7."],
    ["Urutan pecahan berikut dari yang terkecil ke terbesar adalah...", ["1/3, 1/5, 1/2", "1/5, 1/3, 1/2", "1/5, 1/2, 1/3", "1/2, 1/3, 1/5"], 1, "Semakin besar penyebut (dengan pembilang 1), nilainya semakin kecil: 1/5 < 1/3 < 1/2."],
    ["Pecahan yang senilai dengan 1/2 adalah...", ["4/6", "3/6", "2/5", "2/3"], 1, "Pembilang dan penyebut 1/2 dikali 3 menghasilkan 3/6."],
    ["Bentuk paling sederhana dari pecahan 12/18 adalah...", ["2/3", "4/6", "3/4", "6/9"], 0, "Bagi pembilang dan penyebut dengan 6: (12:6)/(18:6) = 2/3."],
    ["Bentuk persen dari pecahan 3/10 adalah...", ["3%", "30%", "0,3%", "300%"], 1, "3/10 = 30/100 = 30%."],
    ["Pada bilangan desimal 3,48, angka 8 menempati nilai tempat...", ["Persepuluhan", "Satuan", "Perseratusan", "Puluhan"], 2, "Angka pertama di belakang koma (4) persepuluhan, angka kedua (8) perseratusan."]
  ]);

  window.BANK_SOAL_MASTER["kls4_mtk_bab2_sesi2"] = M([
    ["Bentuk pecahan biasa paling sederhana dari 0,75 adalah...", ["4/5", "7/5", "3/4", "3/5"], 2, "0,75 = 75/100, dibagi 25 menjadi 3/4."],
    ["Manakah bilangan desimal berikut yang nilainya paling besar?", ["0,6", "0,59", "0,45", "0,09"], 0, "Bandingkan angka persepuluhan: 0,6 = 0,60 lebih besar dari 0,59; 0,45; dan 0,09."],
    ["Sebuah kebun ditanami jagung seluas 0,35 bagian dan singkong seluas 45% bagian. Tanaman yang menempati lahan lebih luas adalah...", ["Tidak ada", "Jagung", "Singkong", "Sama luas"], 2, "0,35 = 35%, sedangkan singkong 45%. Karena 45% > 35%, lahan singkong lebih luas."],
    ["Jika 75% siswa kelas 4 sudah mengumpulkan tugas, maka siswa yang BELUM mengumpulkan tugas adalah...", ["15%", "20%", "25%", "35%"], 2, "Total keseluruhan = 100%. Belum mengumpulkan = 100% - 75% = 25%."],
    ["Jika 16/24 = 2/k, maka nilai k adalah...", ["3", "8", "4", "6"], 0, "16 dibagi 8 menjadi 2, maka 24 dibagi 8 menjadi 3 (k = 3)."],
    ["Pecahan yang terletak di antara 2/7 dan 4/7 adalah...", ["1/7", "6/7", "5/7", "3/7"], 3, "Di antara pembilang 2 dan 4 pada penyebut 7 adalah 3/7."],
    ["Bilangan 40% jika diubah menjadi pecahan desimal adalah...", ["0,44", "0,4", "4,0", "0,04"], 1, "40% = 40/100 = 4/10 = 0,4."],
    ["Bentuk pecahan desimal dari 1/5 adalah...", ["0,2", "0,15", "0,5", "0,1"], 0, "1/5 = 2/10 = 0,2."],
    ["Pecahan 4/100 jika ditulis dalam bentuk desimal menjadi...", ["0,004", "0,4", "4,00", "0,04"], 3, "Perseratusan berarti 2 angka di belakang koma: 0,04."],
    ["Pecahan yang senilai dengan 5/6 adalah...", ["10/15", "15/18", "20/30", "10/18"], 1, "Pembilang dan penyebut dikali 3: (5×3)/(6×3) = 15/18."],
    ["Sebuah pizza dipotong menjadi 10 bagian sama besar. Ayah memakan 0,3 bagian pizza tersebut. Banyak potongan pizza yang dimakan Ayah adalah...", ["5 potong", "2 potong", "4 potong", "3 potong"], 3, "0,3 = 3/10, artinya 3 potong dari 10 bagian."],
    ["Pecahan 2/5 senilai dengan pecahan desimal...", ["0,5", "0,4", "0,25", "0,2"], 1, "2/5 = 4/10 = 0,4."],
    ["Urutan pecahan 3/4, 1/2, 5/8 dari yang terbesar ke terkecil adalah...", ["3/4, 1/2, 5/8", "3/4, 5/8, 1/2", "1/2, 5/8, 3/4", "5/8, 3/4, 1/2"], 1, "Ubah ke perdelapan: 3/4 = 6/8, 5/8 = 5/8, 1/2 = 4/8. Urutan terbesar: 3/4, 5/8, 1/2."],
    ["Bentuk paling sederhana dari 18/30 adalah...", ["6/10", "9/15", "3/5", "2/5"], 2, "Bagi pembilang dan penyebut dengan FPB-nya yaitu 6: 18:6 = 3, 30:6 = 5 -> 3/5."],
    ["Bilangan 1,5 jika diubah menjadi bentuk persen adalah...", ["150%", "15%", "1,5%", "1500%"], 0, "1,5 = 15/10 = 150/100 = 150%."],
    ["Bandingkan pecahan berikut: 2/3 ... 3/4. Tanda yang tepat adalah...", [">", "≥", "=", "<"], 3, "Samakan penyebut ke 12: 2/3 = 8/12 dan 3/4 = 9/12. Karena 8/12 < 9/12, maka 2/3 < 3/4."],
    ["Nilai dari 50% dari 80 adalah...", ["40", "20", "30", "50"], 0, "50% = 1/2, maka 1/2 × 80 = 40."],
    ["Siti membaca 3/5 bagian buku cerita, sedangkan Dayu membaca 4/5 bagian buku cerita yang sama. Pernyataan yang benar adalah...", ["Keduanya membaca sama banyak", "Siti membaca lebih banyak dari Dayu", "Siti sudah selesai membaca", "Dayu membaca lebih banyak dari Siti"], 3, "4/5 > 3/5, sehingga Dayu membaca lebih banyak."],
    ["Bentuk persen dari 1/4 adalah...", ["14%", "20%", "25%", "40%"], 2, "1/4 = 25/100 = 25%."],
    ["Dalam sebuah kotak terdapat 20 bola. Sebanyak 5 bola berwarna merah. Persentase bola merah dalam kotak tersebut adalah...", ["20%", "25%", "50%", "5%"], 1, "5/20 = 1/4 = 25/100 = 25%."]
  ]);

  window.BANK_SOAL_MASTER["kls4_mtk_bab2_sesi3"] = M([
    ["Bentuk persen dari 4/5 adalah...", ["60%", "80%", "75%", "45%"], 1, "4/5 = (4×20)/(5×20) = 80/100 = 80%."],
    ["Tanda yang tepat untuk membandingkan 0,8 ... 80% adalah...", ["<", "=", ">", "≠"], 1, "0,8 = 8/10 = 80/100 = 80%, jadi nilainya sama (=)."],
    ["Sebuah pita panjangnya 1 meter. Digunakan untuk menghias kado sepanjang 0,6 meter. Sisa pita yang belum digunakan adalah...", ["0,5 meter", "0,4 meter", "0,6 meter", "0,3 meter"], 1, "1,0 - 0,6 = 0,4 meter."],
    ["Pecahan biasa dari 2% adalah...", ["20/100", "2/10", "2/100", "1/20"], 2, "Persen artinya perseratus, jadi 2% = 2/100 (atau 1/50)."],
    ["Di antara bilangan berikut: 0,3 ; 0,25 ; 0,4 ; 0,18. Yang nilainya paling kecil adalah...", ["0,25", "0,4", "0,3", "0,18"], 3, "Bandingkan angka pertama setelah koma: 1 < 2 < 3 < 4, maka 0,18 terkecil."],
    ["Manakah yang nilainya paling besar?", ["20%", "2/10", "1/4", "0,3"], 3, "Ubah ke desimal: 1/4 = 0,25 ; 0,3 = 0,30 ; 20% = 0,20 ; 2/10 = 0,20. Terbesar adalah 0,3."],
    ["Bentuk desimal dari 3/20 adalah...", ["0,03", "0,32", "0,15", "0,30"], 2, "3/20 = 15/100 = 0,15."],
    ["Sebuah botol berisi 0,5 liter air. Jika ditulis dalam bentuk pecahan paling sederhana, volume air tersebut adalah...", ["5/100 liter", "1/5 liter", "1/2 liter", "1/4 liter"], 2, "0,5 = 5/10 = 1/2 liter."],
    ["Ibu membeli 3/4 kg gula pasir, sedangkan Bibi membeli 5/8 kg gula pasir. Siapakah yang membeli gula pasir lebih berat?", ["Ibu", "Bibi", "Tidak bisa dibandingkan", "Sama berat"], 0, "3/4 = 6/8. Karena 6/8 > 5/8, gula pasir Ibu lebih berat."],
    ["Pecahan 15/25 senilai dengan...", ["3/4", "3/5", "2/5", "4/5"], 1, "15/25 dibagi 5/5 = 3/5."],
    ["Jika sebuah persegi dibagi menjadi 100 petak kecil yang sama besar, dan 38 petak diarsir, bagian yang TIDAK diarsir adalah...", ["38%", "52%", "72%", "62%"], 3, "100 - 38 = 62 petak, atau 62%."],
    ["Rina memiliki 12 permen. Sebanyak 1/3 bagian diberikan kepada adiknya. Banyak permen yang diberikan kepada adiknya adalah...", ["4 permen", "6 permen", "3 permen", "8 permen"], 0, "1/3 × 12 = 12 : 3 = 4 permen."],
    ["Manakah pasangan pecahan senilai yang BENAR?", ["4/7 dan 8/21", "2/4 dan 3/9", "3/5 dan 9/15", "1/6 dan 3/12"], 2, "3/5 dikali 3/3 menghasilkan 9/15."],
    ["Pada garis bilangan, pecahan 3/6 berada tepat di titik yang sama dengan pecahan...", ["1/2", "3/4", "2/3", "1/3"], 0, "3/6 disederhanakan menjadi 1/2."],
    ["Bilangan desimal 0,12 jika diubah ke persen menjadi...", ["12%", "120%", "0,12%", "1,2%"], 0, "0,12 = 12/100 = 12%."],
    ["Harga sebuah buku tulis adalah Rp10.000,00. Toko memberikan potongan harga 10%. Besar potongan harganya adalah...", ["Rp2.000,00", "Rp1.000,00", "Rp100,00", "Rp500,00"], 1, "10% = 10/100 = 1/10. Maka 1/10 × 10.000 = Rp1.000,00."],
    ["Bentuk pecahan biasa paling sederhana dari 35% adalah...", ["3/5", "35/10", "7/20", "7/10"], 2, "35% = 35/100, dibagi 5 menjadi 7/20."],
    ["Bentuk persen dari 9/20 adalah...", ["18%", "36%", "9%", "45%"], 3, "9/20 = (9×5)/(20×5) = 45/100 = 45%."],
    ["Perhatikan pecahan berikut: 1/2, 0,75, 25%. Urutan dari yang terkecil ke terbesar adalah...", ["1/2, 25%, 0,75", "0,75, 1/2, 25%", "25%, 0,75, 1/2", "25%, 1/2, 0,75"], 3, "Ubah ke persen: 25% = 25%, 1/2 = 50%, 0,75 = 75%. Urutan terkecil: 25%, 1/2, 0,75."],
    ["Bentuk desimal dari 12/10 adalah...", ["1,2", "12,0", "0,12", "0,012"], 0, "12 dibagi 10 = 1,2."]
  ]);

  // =========================================================================
  // BAB 3: Pola Gambar dan Pola Bilangan (60 Soal)
  // =========================================================================
  window.BANK_SOAL_MASTER["kls4_mtk_bab3_sesi1"] = M([
    ["Bilangan yang hilang pada pola: 15, 25, ..., 45, 55, 65 adalah...", ["20", "40", "30", "35"], 3, "Pola bertambah 10 (+10): 25 + 10 = 35."],
    ["Susunan noktah (titik) membentuk pola: pola ke-1 ada 2 titik, pola ke-2 ada 5 titik, pola ke-3 ada 8 titik. Banyak titik pada pola ke-4 adalah...", ["10 titik", "11 titik", "13 titik", "12 titik"], 1, "Pola bertambah 3 titik (+3): 2, 5, 8, 11."],
    ["Perhatikan pola bilangan berikut: 4, 9, 14, 19, ..., 29. Bilangan yang tepat untuk mengisi titik-titik adalah...", ["22", "25", "24", "23"], 2, "Pola bilangan bertambah 5 setiap suku (+5): 19 + 5 = 24."],
    ["Pola bilangan: 100, 92, 84, 76, ..., 60. Bilangan yang tepat mengisi titik-titik adalah...", ["68", "66", "70", "64"], 0, "Pola berkurang 8 (-8): 76 - 8 = 68."],
    ["Manakah barisan bilangan berikut yang memiliki aturan 'ditambah 7'?", ["5, 12, 19, 26", "3, 10, 18, 25", "7, 14, 20, 27", "10, 17, 25, 32"], 0, "5 + 7 = 12, 12 + 7 = 19, 19 + 7 = 26."],
    ["Susunan kelereng membentuk pola: 1, 3, 6, 10, .... Banyak kelereng pada susunan ke-5 adalah...", ["13", "15", "14", "16"], 1, "Pola segitiga: +2, +3, +4, lalu +5 -> 10 + 5 = 15."],
    ["Suku ke-6 dari pola bilangan genap: 2, 4, 6, 8, ... adalah...", ["16", "12", "10", "14"], 1, "Pola bilangan genap: 2, 4, 6, 8, 10, 12 (suku ke-6 adalah 12)."],
    ["Perhatikan pola huruf: A, C, E, G, .... Huruf berikutnya adalah...", ["K", "H", "I", "J"], 2, "Melompati 1 huruf (A, [B], C, [D], E, [F], G, [H], I)."],
    ["Perhatikan pola bilangan persegi: 1, 4, 9, 16, .... Bilangan ke-5 pada pola tersebut adalah...", ["25", "36", "24", "20"], 0, "Pola bilangan kuadrat: 1×1=1, 2×2=4, 3×3=9, 4×4=16, 5×5=25."],
    ["Perhatikan susunan pola gambar: ▲, ●, ■, ▲, ●, ■, ▲, .... Gambar selanjutnya adalah...", ["■", "▲", "◆", "●"], 3, "Pola berulang setiap 3 bangun (segitiga, lingkaran, persegi). Setelah segitiga adalah lingkaran (●)."],
    ["Rina menabung setiap minggu. Minggu ke-1 sebesar Rp5.000,00, minggu ke-2 Rp7.000,00, minggu ke-3 Rp9.000,00. Besar tabungan Rina pada minggu ke-4 adalah...", ["Rp11.000,00", "Rp10.000,00", "Rp12.000,00", "Rp13.000,00"], 0, "Tabungan bertambah Rp2.000,00 tiap minggu: 9.000 + 2.000 = Rp11.000,00."],
    ["Perhatikan pola bilangan menurun berikut: 50, 44, 38, 32, .... Bilangan berikutnya adalah...", ["26", "30", "24", "28"], 0, "Pola berkurang 6 setiap suku (-6): 32 - 6 = 26."],
    ["Sebuah lampu hias menyala dengan urutan warna: Merah, Kuning, Hijau, Biru, Merah, Kuning, Hijau, Biru, .... Warna lampu pada urutan ke-10 adalah...", ["Biru", "Kuning", "Hijau", "Merah"], 1, "Pola berulang setiap 4 warna. Urutan ke-8 adalah Biru, ke-9 Merah, ke-10 Kuning."],
    ["Dalam sebuah gedung bioskop, baris pertama ada 10 kursi, baris kedua 13 kursi, baris ketiga 16 kursi. Banyak kursi pada baris kelima adalah...", ["28 kursi", "25 kursi", "22 kursi", "19 kursi"], 2, "Baris 1=10, Baris 2=13, Baris 3=16, Baris 4=19, Baris 5=22 (+3 tiap baris)."],
    ["Susunan batang korek api membentuk segitiga terpisah: 1 segitiga butuh 3 batang, 2 segitiga butuh 6 batang, 3 segitiga butuh 9 batang. Untuk membuat 6 segitiga terpisah dibutuhkan...", ["15 batang", "24 batang", "21 batang", "18 batang"], 3, "Setiap segitiga butuh 3 batang: 6 × 3 = 18 batang."],
    ["Perhatikan pola: (2, 6), (3, 9), (4, 12), (5, ...). Bilangan yang tepat untuk melengkapi pasangan tersebut adalah...", ["10", "20", "15", "14"], 2, "Bilangan kedua adalah 3 kali bilangan pertama: 5 × 3 = 15."],
    ["Perhatikan pola bilangan: 3, 6, 12, 24, .... Bilangan selanjutnya adalah...", ["36", "42", "30", "48"], 3, "Pola dikali 2 setiap langkah (×2): 24 × 2 = 48."],
    ["Perhatikan pola bilangan: 80, 40, 20, .... Bilangan selanjutnya adalah...", ["0", "15", "10", "5"], 2, "Pola dibagi 2 setiap suku (:2): 20 : 2 = 10."],
    ["Aturan pembentukan pola bilangan: 120, 105, 90, 75, 60 adalah...", ["Dikurang 10", "Dibagi 2", "Ditambah 15", "Dikurang 15"], 3, "120 - 105 = 15, 105 - 90 = 15. Jadi aturannya dikurang 15."],
    ["Dua suku berikutnya dari pola bilangan: 7, 11, 15, 19, ..., ... adalah...", ["22 dan 26", "23 dan 27", "24 dan 28", "23 dan 28"], 1, "Aturan pola +4: 19 + 4 = 23, dan 23 + 4 = 27."]
  ]);

  window.BANK_SOAL_MASTER["kls4_mtk_bab3_sesi2"] = M([
    ["Perhatikan pola gambar bintang: pola 1 ada 1 bintang, pola 2 ada 4 bintang, pola 3 ada 7 bintang, pola 4 ada 10 bintang. Banyak bintang pada pola ke-6 adalah...", ["19 bintang", "13 bintang", "15 bintang", "16 bintang"], 3, "Bertambah 3 tiap pola: Pola 4 = 10, Pola 5 = 13, Pola 6 = 16."],
    ["Sebuah bakteri membelah diri menjadi 2 setiap 10 menit. Jika mula-mula ada 3 bakteri, banyak bakteri setelah 30 menit adalah...", ["18 bakteri", "24 bakteri", "12 bakteri", "48 bakteri"], 1, "Awal=3; 10 menit=6; 20 menit=12; 30 menit=24 bakteri."],
    ["Tumpukan gelas plastik: 1 gelas tingginya 10 cm, 2 gelas ditumpuk tingginya 13 cm, 3 gelas ditumpuk tingginya 16 cm. Tinggi tumpukan 5 gelas adalah...", ["25 cm", "19 cm", "21 cm", "22 cm"], 3, "Setiap tambahan 1 gelas tinggi bertambah 3 cm: 10, 13, 16, 19, 22 cm."],
    ["Jika pola bilangan dimulai dari 100 dan aturannya 'dikurang 12', maka bilangan ke-4 adalah...", ["76", "64", "88", "52"], 1, "Suku 1=100, Suku 2=88, Suku 3=76, Suku 4=64."],
    ["Pola bilangan Fibonacci dimulai dengan: 1, 1, 2, 3, 5, 8, .... Bilangan berikutnya adalah...", ["15", "13", "12", "11"], 1, "Suku berikutnya adalah jumlah dua suku sebelumnya: 5 + 8 = 13."],
    ["Sebuah kereta wisata berangkat pukul 08.00, kereta kedua pukul 08.25, kereta ketiga pukul 08.50. Kereta keempat akan berangkat pukul...", ["09.10", "09.05", "09.15", "09.20"], 2, "Pola bertambah 25 menit: 08.50 + 25 menit = 09.15."],
    ["Perhatikan pola bilangan ganjil: 1, 3, 5, 7, 9, .... Bilangan ke-8 pada pola tersebut adalah...", ["13", "19", "17", "15"], 3, "Suku ke-1=1, ke-2=3, ke-3=5, ke-4=7, ke-5=9, ke-6=11, ke-7=13, ke-8=15."],
    ["Diketahui pola bilangan: 95, 86, 77, 68, .... Bilangan selanjutnya adalah...", ["59", "58", "60", "61"], 0, "Pola berkurang 9 (-9): 68 - 9 = 59."],
    ["Susunan bangun datar berulang: Lingkaran, Persegi, Segitiga, Segitiga, Lingkaran, Persegi, Segitiga, Segitiga. Bangun ke-11 adalah...", ["Trapesium", "Lingkaran", "Segitiga", "Persegi"], 2, "Kelompok berulang isi 4: (1-4), (5-8), lalu ke-9 Lingkaran, ke-10 Persegi, ke-11 Segitiga."],
    ["Aturan dari barisan bilangan 2, 6, 18, 54 adalah...", ["Ditambah 12", "Dikali 2", "Dikali 3", "Ditambah 4"], 2, "2 × 3 = 6, 6 × 3 = 18, 18 × 3 = 54 (dikali 3)."],
    ["Perhatikan pola: (10, 5), (20, 10), (30, 15), (40, ...). Bilangan pelengkapnya adalah...", ["25", "15", "20", "30"], 2, "Bilangan kedua adalah setengah dari bilangan pertama: 40 : 2 = 20."],
    ["Bilangan ke-5 dari barisan yang dimulai dari 8 dengan aturan 'ditambah 9' adalah...", ["62", "53", "35", "44"], 3, "Suku 1=8, Suku 2=17, Suku 3=26, Suku 4=35, Suku 5=44."],
    ["Banyak lidi pada pola ke-1 adalah 4, pola ke-2 adalah 7, pola ke-3 adalah 10. Rumus sederhana untuk banyak lidi pada pola ke-4 adalah...", ["13", "15", "12", "14"], 0, "Setiap pola bertambah 3 lidi: 10 + 3 = 13."],
    ["Angka yang tepat untuk mengisi kotak kosong pada pola: 17, 23, [ ... ], 35, 41 adalah...", ["30", "29", "31", "28"], 1, "Aturan pola +6: 23 + 6 = 29 (dan 29 + 6 = 35)."],
    ["Perhatikan pola: 11, 22, 33, 44, .... Suku ke-7 dari pola tersebut adalah...", ["77", "88", "99", "66"], 0, "Suku ke-n adalah 11 × n, maka suku ke-7 adalah 11 × 7 = 77."],
    ["Perhatikan pola bilangan berikut: 5, 10, 8, 13, 11, 16, .... Bilangan berikutnya adalah...", ["15", "14", "19", "21"], 1, "Pola selang-seling (+5 lalu -2): 5 (+5) 10 (-2) 8 (+5) 13 (-2) 11 (+5) 16 (-2) 14."],
    ["Di meja makan disusun kursi: 1 meja muat 4 kursi, 2 meja digabung memanjang muat 6 kursi, 3 meja digabung muat 8 kursi. Jika 4 meja digabung memanjang akan memuat...", ["12 kursi", "16 kursi", "10 kursi", "9 kursi"], 2, "Setiap tambahan 1 meja menambah 2 kursi: 4, 6, 8, 10 kursi."],
    ["Manakah dari urutan berikut yang merupakan pola bilangan menurun?", ["45, 39, 33, 27", "14, 18, 22, 26", "3, 6, 9, 12", "10, 20, 40, 80"], 0, "45, 39, 33, 27 nilainya terus mengecil (berkurang 6)."],
    ["Perhatikan pola bilangan: 243, 81, 27, 9, .... Bilangan selanjutnya adalah...", ["1", "6", "0", "3"], 3, "Pola dibagi 3 setiap suku (:3): 9 : 3 = 3."],
    ["Bilangan yang tepat untuk melengkapi pola: 64, 56, 48, ..., 32, 24 adalah...", ["40", "38", "42", "36"], 0, "Pola berkurang 8 (-8): 48 - 8 = 40."]
  ]);

  window.BANK_SOAL_MASTER["kls4_mtk_bab3_sesi3"] = M([
    ["Bilangan ke-6 dari pola kelipatan 6 yang dimulai dari 12 adalah...", ["36", "42", "48", "54"], 1, "12, 18, 24, 30, 36, 42 (suku ke-6 adalah 42)."],
    ["Perhatikan pasangan bilangan: (1, 10), (2, 20), (3, 30), (..., 70). Angka untuk mengisi titik-titik adalah...", ["6", "70", "7", "8"], 2, "Bilangan pertama adalah bilangan kedua dibagi 10: 70 : 10 = 7."],
    ["Perhatikan pola huruf: Z, X, V, T, .... Huruf berikutnya adalah...", ["S", "R", "Q", "P"], 1, "Mundur melompati 1 huruf (Z, [Y], X, [W], V, [U], T, [S], R)."],
    ["Aturan pola bilangan: 400, 200, 100, 50, 25 adalah...", ["Dikurang 25", "Dibagi 2", "Dikurang 200", "Dibagi 4"], 1, "Setiap bilangan dibagi 2 untuk mendapatkan bilangan berikutnya."],
    ["Perhatikan pola bilangan: 2, 5, 11, 23, .... Bilangan berikutnya adalah...", ["35", "49", "47", "45"], 2, "Aturannya 'dikali 2 lalu ditambah 1': 23 × 2 + 1 = 47."],
    ["Jika suku pertama adalah 50 dan suku kelima adalah 30 dengan pola pengurangan tetap, maka setiap langkah berkurang...", ["5", "10", "4", "6"], 0, "50, 45, 40, 35, 30 -> berkurang 5 setiap langkah."],
    ["Dalam kotak mainan: pola ke-1 berisi 5 balok, pola ke-2 berisi 10 balok, pola ke-3 berisi 15 balok. Jumlah seluruh balok dari pola ke-1 sampai pola ke-3 adalah...", ["35 balok", "30 balok", "40 balok", "25 balok"], 1, "5 + 10 + 15 = 30 balok."],
    ["Pola ke-1 memiliki 3 lingkaran, pola ke-2 memiliki 6 lingkaran, pola ke-3 memiliki 12 lingkaran. Pola ke-4 memiliki...", ["18 lingkaran", "15 lingkaran", "24 lingkaran", "36 lingkaran"], 2, "Banyak lingkaran selalu dikali 2: 12 × 2 = 24 lingkaran."],
    ["Pola bilangan: 13, 19, 25, 31, 37. Bilangan ke-6 adalah...", ["45", "44", "42", "43"], 3, "Pola bertambah 6 (+6): 37 + 6 = 43."],
    ["Sebuah bola dijatuhkan dari ketinggian 32 meter. Setiap memantul, tingginya menjadi setengah dari tinggi sebelumnya. Tinggi pantulan ke-3 adalah...", ["16 meter", "8 meter", "4 meter", "2 meter"], 2, "Pantulan 1 = 16 m, Pantulan 2 = 8 m, Pantulan 3 = 4 m."],
    ["Dua bilangan yang hilang pada pola: ..., 34, 41, 48, ..., 62 adalah...", ["27 dan 55", "26 dan 56", "27 dan 54", "28 dan 55"], 0, "Pola bertambah 7 (+7): 34 - 7 = 27 dan 48 + 7 = 55."],
    ["Ani menyusun kartu angka: 90, 81, 72, 63, .... Kartu angka berikutnya adalah...", ["56", "52", "55", "54"], 3, "Pola berkurang 9 (-9): 63 - 9 = 54."],
    ["Barisan bilangan: 1, 4, 16, 64, .... Bilangan selanjutnya adalah...", ["192", "320", "128", "256"], 3, "Pola dikali 4 setiap suku (×4): 64 × 4 = 256."],
    ["Pak Hasan menanam pohon mangga berjajar. Jarak pohon ke-1 dan ke-2 adalah 4 m, pohon ke-1 dan ke-3 adalah 8 m. Jarak pohon ke-1 dan pohon ke-7 adalah...", ["28 m", "24 m", "20 m", "32 m"], 1, "Ada 6 jarak antar pohon dari ke-1 sampai ke-7: 6 × 4 m = 24 m."],
    ["Susunan manik-manik pada kalung: 2 merah, 1 putih, 2 merah, 1 putih, .... Warna manik-manik ke-14 adalah...", ["Merah", "Putih", "Biru", "Kuning"], 0, "Kelompok berulang isi 3 (M, M, P). Kelipatan 3 terdekat adalah 12 (Putih), ke-13 Merah, ke-14 Merah."],
    ["Bilangan yang salah pada pola: 6, 12, 18, 25, 30, 36 adalah...", ["18", "30", "12", "25"], 3, "Pola kelipatan 6 seharusnya 24, bukan 25."],
    ["Dari barisan 8, 13, 18, 23, 28, selisih antara suku ke-5 dan suku ke-2 adalah...", ["20", "25", "15", "10"], 2, "Suku ke-5 = 28, suku ke-2 = 13. Selisihnya 28 - 13 = 15."],
    ["Perhatikan susunan blok persegi: tingkat 1 (paling atas) ada 1 blok, tingkat 2 ada 3 blok, tingkat 3 ada 5 blok. Banyak blok pada tingkat ke-5 adalah...", ["9 blok", "8 blok", "7 blok", "11 blok"], 0, "Pola bilangan ganjil (+2): 1, 3, 5, 7, 9."],
    ["Jika pola bilangan adalah 4, 8, 12, 16, 20, maka pernyataan yang benar adalah...", ["Pola bilangan ganjil", "Pola bilangan prima", "Pola bilangan dikurang 4", "Pola bilangan kelipatan 4"], 3, "4, 8, 12, 16, 20 merupakan kelipatan 4."],
    ["Perhatikan pola gambar panah: ↑, →, ↓, ←, ↑, →, .... Arah panah berikutnya adalah...", ["↓", "←", "↑", "→"], 0, "Pola berputar searah jarum jam (atas, kanan, bawah, kiri). Setelah kanan (→) adalah bawah (↓)."]
  ]);

  // =========================================================================
  // BAB 4: Pengukuran Luas dan Volume (60 Soal)
  // =========================================================================
  window.BANK_SOAL_MASTER["kls4_mtk_bab4_sesi1"] = M([
    ["Hasil dari 3.500 mL jika diubah ke satuan liter dan mililiter menjadi...", ["35 L 0 mL", "3 L 50 mL", "30 L 500 mL", "3 L 500 mL"], 3, "3.500 mL = 3.000 mL + 500 mL = 3 L 500 mL."],
    ["Sebuah kolam terisi penuh oleh 12 ember air. Jika 1 ember berisi 5 liter air, maka volume kolam tersebut adalah...", ["17 liter", "70 liter", "60 liter", "50 liter"], 2, "12 × 5 liter = 60 liter."],
    ["Luas sebuah kebun berbentuk persegi adalah 81 m². Panjang sisi kebun tersebut adalah...", ["9 m", "7 m", "8 m", "10 m"], 0, "Luas = sisi × sisi -> 81 = 9 × 9, maka panjang sisinya 9 m."],
    ["Sebuah persegi panjang memiliki panjang 12 cm dan lebar 5 cm. Luas persegi panjang tersebut adalah...", ["34 cm²", "50 cm²", "17 cm²", "60 cm²"], 3, "Luas persegi panjang = panjang × lebar = 12 cm × 5 cm = 60 cm²."],
    ["Sebuah teko berisi 2 liter air. Jika dituangkan ke dalam gelas yang masing-masing berkapasitas 250 mL, banyak gelas yang terisi penuh adalah...", ["4 gelas", "6 gelas", "8 gelas", "10 gelas"], 2, "2 liter = 2.000 mL. Banyak gelas = 2.000 mL : 250 mL = 8 gelas."],
    ["Sebuah persegi panjang tersusun dari 4 baris petak satuan, dan setiap baris terdiri dari 7 petak satuan. Luas persegi panjang tersebut adalah...", ["22 petak satuan", "11 petak satuan", "28 petak satuan", "32 petak satuan"], 2, "Luas = 4 × 7 = 28 petak satuan."],
    ["Satuan baku yang sering digunakan untuk mengukur volume air dalam botol minum adalah...", ["mililiter (mL) atau liter (L)", "meter (m)", "cm²", "kilogram (kg)"], 0, "Volume benda cair diukur menggunakan satuan liter (L) atau mililiter (mL)."],
    ["Manakah wadah berikut yang memiliki volume paling besar?", ["Sendok makan", "Botol obat tetes mata", "Gelas belimbing", "Galon air mineral"], 3, "Galon air mineral memiliki daya tampung (volume) terbesar (sekitar 19 liter)."],
    ["Sebuah persegi memiliki panjang sisi 8 cm. Luas persegi tersebut adalah...", ["32 cm²", "16 cm²", "48 cm²", "64 cm²"], 3, "Luas persegi = sisi × sisi = 8 cm × 8 cm = 64 cm²."],
    ["Ayah menguras akuarium yang berisi 45 liter air. Jika baru terbuang 18.000 mL, sisa air di dalam akuarium adalah...", ["27 liter", "28 liter", "25 liter", "37 liter"], 0, "18.000 mL = 18 liter. Sisa air = 45 liter - 18 liter = 27 liter."],
    ["Satuan luas m² dibaca...", ["meter ganda", "meter kubik", "meter persegi", "milimeter persegi"], 2, "Pangkat dua pada satuan panjang (m²) dibaca meter persegi."],
    ["1 liter sama dengan ... mililiter (mL).", ["10", "10.000", "100", "1.000"], 3, "1 liter (L) = 1.000 mililiter (mL)."],
    ["Ibu membeli 2 botol minyak goreng kemasan 1.500 mL. Total volume minyak goreng yang dibeli Ibu adalah...", ["3,5 liter", "3 liter", "2,5 liter", "2 liter"], 1, "2 × 1.500 mL = 3.000 mL = 3 liter."],
    ["Jika sebuah permukaan meja ditutupi penuh oleh 15 kertas origami tanpa celah, maka luas meja tersebut sama dengan...", ["15 cm", "15 satuan luas kertas origami", "30 satuan luas", "15 liter"], 1, "Pengukuran luas satuan tidak baku dihitung dari banyak satuan penutupnya (15 satuan luas)."],
    ["Luas dua petak segitiga siku-siku yang sama besar dapat digabungkan membentuk satu petak...", ["Segienam", "Persegi / persegi panjang", "Lingkaran", "Segilima"], 1, "Dua segitiga siku-siku kongruen membentuk persegi atau persegi panjang."],
    ["Sebuah lapangan voli berbentuk persegi panjang memiliki panjang 18 m dan lebar 9 m. Luas lapangan voli tersebut adalah...", ["54 m²", "172 m²", "162 m²", "27 m²"], 2, "Luas = 18 m × 9 m = 162 m²."],
    ["Satuan baku yang digunakan untuk mengukur luas bangun datar adalah...", ["cm² (sentimeter persegi)", "cm", "m", "liter"], 0, "Satuan luas menggunakan pangkat dua (persegi), seperti cm² atau m²."],
    ["Sebuah ubin lantai berbentuk persegi dengan panjang sisi 30 cm. Luas satu ubin tersebut adalah...", ["90 cm²", "900 cm²", "120 cm²", "60 cm²"], 1, "Luas = 30 cm × 30 cm = 900 cm²."],
    ["Hasil dari 4 L + 750 mL = ... mL.", ["4.750 mL", "475 mL", "47.500 mL", "4.075 mL"], 0, "4 L = 4.000 mL, ditambah 750 mL = 4.750 mL."],
    ["Sebuah buku gambar berbentuk persegi panjang memiliki luas 120 cm² dan panjang 15 cm. Lebar buku gambar tersebut adalah...", ["7 cm", "8 cm", "6 cm", "9 cm"], 1, "Lebar = Luas : panjang = 120 : 15 = 8 cm."]
  ]);

  window.BANK_SOAL_MASTER["kls4_mtk_bab4_sesi2"] = M([
    ["Banyak kubus satuan yang menyusun sebuah balok transparan dengan panjang 4 kubus, lebar 3 kubus, dan tinggi 2 kubus adalah...", ["36 kubus satuan", "24 kubus satuan", "12 kubus satuan", "9 kubus satuan"], 1, "Volume balok satuan = 4 × 3 × 2 = 24 kubus satuan."],
    ["Luas sebuah segitiga siku-siku adalah setengah dari luas persegi panjang yang mengapitnya. Jika persegi panjangnya berukuran 10 cm × 6 cm, luas segitiga siku-siku tersebut adalah...", ["16 cm²", "120 cm²", "60 cm²", "30 cm²"], 3, "Luas persegi panjang = 60 cm², maka luas segitiganya = 60 : 2 = 30 cm²."],
    ["Sebuah jeriken berisi 5 liter minyak tanah. Minyak tersebut dituangkan ke dalam 3 botol masing-masing 1 liter dan 2 botol masing-masing 500 mL. Sisa minyak di jeriken adalah...", ["500 mL", "1.000 mL", "1.500 mL", "2.000 mL"], 1, "Terpakai = (3 × 1.000) + (2 × 500) = 3.000 + 1.000 = 4.000 mL. Sisa = 5.000 - 4.000 = 1.000 mL."],
    ["Sebuah kotak susu kemasan memiliki volume 200 mL. Untuk mendapatkan 1 liter susu, kita harus membeli...", ["10 kotak", "5 kotak", "4 kotak", "2 kotak"], 1, "1 liter = 1.000 mL. Maka 1.000 : 200 = 5 kotak susu."],
    ["Jika 1 botol sirup berisi 600 mL dan dicampur dengan 1.400 mL air putih dalam sebuah wadah, total volume minuman adalah...", ["1 liter", "2,5 liter", "3 liter", "2 liter"], 3, "600 mL + 1.400 mL = 2.000 mL = 2 liter."],
    ["Sebuah kamar tidur memiliki ukuran panjang 4 meter dan lebar 3 meter. Luas lantai kamar tersebut dalam satuan cm² adalah...", ["12 cm²", "12.000 cm²", "120.000 cm²", "1.200 cm²"], 2, "4 m = 400 cm, 3 m = 300 cm. Luas = 400 × 300 = 120.000 cm² (atau 12 m² = 120.000 cm²)."],
    ["Hasil dari 6.200 mL - 2 liter adalah...", ["4.200 mL", "6.198 mL", "3.200 mL", "4.000 mL"], 0, "2 liter = 2.000 mL. Maka 6.200 mL - 2.000 mL = 4.200 mL."],
    ["Sebuah bangun datar berbentuk huruf L terdiri dari dua persegi panjang: bagian tegak berukuran 8 cm × 3 cm dan bagian mendatar berukuran 5 cm × 3 cm. Luas bangun tersebut adalah...", ["45 cm²", "39 cm²", "35 cm²", "24 cm²"], 1, "Luas total = (8 × 3) + (5 × 3) = 24 + 15 = 39 cm²."],
    ["Volume sebuah gayung adalah 1.250 mL. Jika ditulis dalam satuan liter menjadi...", ["1,25 liter", "125 liter", "12,5 liter", "0,125 liter"], 0, "1.250 : 1.000 = 1,25 liter."],
    ["Sebuah taman berbentuk persegi panjang memiliki luas 96 m². Jika lebar taman 8 m, panjang taman tersebut adalah...", ["10 m", "14 m", "12 m", "11 m"], 2, "Panjang = Luas : lebar = 96 : 8 = 12 m."],
    ["Sebuah kubus satuan memiliki volume 1 cm³. Jika disusun 3 tingkat dan setiap tingkat terdiri dari 9 kubus satuan, volume bangun tersebut adalah...", ["12 cm³", "18 cm³", "36 cm³", "27 cm³"], 3, "3 × 9 = 27 kubus satuan = 27 cm³."],
    ["1 m² sama dengan ... cm².", ["10.000", "100", "100.000", "1.000"], 0, "1 m = 100 cm, maka 1 m² = 100 cm × 100 cm = 10.000 cm²."],
    ["Diketahui dua bangun datar: Persegi A bersisi 6 cm, dan Persegi Panjang B berukuran 9 cm × 4 cm. Pernyataan yang benar adalah...", ["Luas A lebih besar dari B", "Selisih luasnya 10 cm²", "Luas A sama dengan Luas B", "Luas B lebih besar dari A"], 2, "Luas A = 6×6 = 36 cm², Luas B = 9×4 = 36 cm². Keduanya sama luas."],
    ["Siti minum 1.500 mL air putih setiap hari. Dalam 4 hari, banyak air putih yang diminum Siti adalah...", ["7 liter", "4 liter", "5 liter", "6 liter"], 3, "4 × 1.500 mL = 6.000 mL = 6 liter."],
    ["Wadah A berisi 3 liter air, wadah B berisi 2.800 mL air, wadah C berisi 3.150 mL air. Urutan wadah dari yang isinya paling sedikit adalah...", ["B, C, A", "C, A, B", "B, A, C", "A, B, C"], 2, "A = 3.000 mL, B = 2.800 mL, C = 3.150 mL. Urutan terkecil: B, A, C."],
    ["Sebuah bak mandi dapat menampung 240 liter air. Jika bak tersebut sudah terisi 3/4 bagian, volume air di dalam bak adalah...", ["200 liter", "60 liter", "180 liter", "120 liter"], 2, "3/4 × 240 liter = 3 × 60 = 180 liter."],
    ["Sebuah sapu tangan berbentuk persegi memiliki keliling 80 cm. Luas sapu tangan tersebut adalah...", ["400 cm²", "160 cm²", "200 cm²", "640 cm²"], 0, "Sisi = keliling : 4 = 80 : 4 = 20 cm. Luas = 20 × 20 = 400 cm²."],
    ["Untuk mengukur luas halaman sekolah, satuan baku yang paling sesuai digunakan adalah...", ["mm²", "m²", "liter", "cm²"], 1, "Halaman sekolah berukuran luas sehingga paling tepat memakai meter persegi (m²)."],
    ["Sebuah bingkai foto bagian luarnya berukuran 25 cm × 20 cm, sedangkan bagian dalam tempat fotonya berukuran 20 cm × 15 cm. Luas bagian bingkainya saja adalah...", ["200 cm²", "500 cm²", "150 cm²", "300 cm²"], 0, "Luas luar = 25×20 = 500 cm², luas dalam = 20×15 = 300 cm². Selisihnya = 200 cm²."],
    ["Sebuah karton berukuran 30 cm × 20 cm akan dipotong menjadi persegi-persegi kecil bersisi 5 cm. Banyak potongan persegi kecil yang didapat adalah...", ["12 potongan", "30 potongan", "20 potongan", "24 potongan"], 3, "Luas karton = 600 cm², luas 1 persegi kecil = 25 cm². Banyak potongan = 600 : 25 = 24."]
  ]);

  window.BANK_SOAL_MASTER["kls4_mtk_bab4_sesi3"] = M([
    ["Alat ukur baku yang digunakan di laboratorium untuk mengukur volume cairan secara teliti adalah...", ["Penggaris", "Gelas ukur", "Termometer", "Neraca"], 1, "Gelas ukur memiliki skala mililiter (mL) untuk mengukur volume zat cair."],
    ["Banyak botol kecil berkapasitas 500 mL yang diperlukan untuk menampung penuh air dari galon berisi 19 liter adalah...", ["28 botol", "38 botol", "40 botol", "19 botol"], 1, "19 liter = 19.000 mL. Banyak botol = 19.000 : 500 = 38 botol."],
    ["Manakah ukuran persegi panjang berikut yang memiliki luas 48 cm²?", ["Panjang 8 cm, lebar 5 cm", "Panjang 16 cm, lebar 2 cm", "Panjang 9 cm, lebar 6 cm", "Panjang 12 cm, lebar 4 cm"], 3, "12 cm × 4 cm = 48 cm²."],
    ["Sebuah karpet persegi memiliki luas 16 m². Jika sekeliling karpet akan dipasangi rumbai, panjang rumbai yang dibutuhkan adalah...", ["12 m", "8 m", "32 m", "16 m"], 3, "Luas 16 m² -> sisi = 4 m. Keliling = 4 × 4 m = 16 m."],
    ["Sebuah kolam ikan berbentuk persegi dengan sisi 7 m. Di tengah kolam dibuat pulau kecil berbentuk persegi dengan sisi 2 m. Luas bagian kolam yang berisi air adalah...", ["53 m²", "47 m²", "49 m²", "45 m²"], 3, "Luas kolam = 7×7 = 49 m², luas pulau = 2×2 = 4 m². Luas air = 49 - 4 = 45 m²."],
    ["Sebuah ruang kelas berukuran panjang 8 m dan lebar 7 m akan dipasang keramik. Luas lantai ruang kelas tersebut adalah...", ["15 m²", "64 m²", "56 m²", "30 m²"], 2, "Luas = 8 m × 7 m = 56 m²."],
    ["Bangun datar berikut yang memiliki luas paling kecil adalah...", ["Persegi panjang 8 cm × 6 cm", "Persegi bersisi 8 cm", "Persegi panjang 10 cm × 5 cm", "Persegi bersisi 7 cm"], 0, "Persegi 7cm = 49 cm²; PP 8×6 = 48 cm²; PP 10×5 = 50 cm²; Persegi 8cm = 64 cm². Terkecil 48 cm²."],
    ["Sebuah papan tulis memiliki panjang 250 cm dan lebar 100 cm. Luas papan tulis tersebut dalam satuan m² adalah...", ["2,5 m²", "25.000 m²", "250 m²", "25 m²"], 0, "250 cm = 2,5 m dan 100 cm = 1 m. Luas = 2,5 × 1 = 2,5 m²."],
    ["Hasil dari 8 liter - 3.450 mL = ... mL.", ["5.450 mL", "4.450 mL", "4.550 mL", "5.550 mL"], 2, "8.000 mL - 3.450 mL = 4.550 mL."],
    ["Sebuah botol obat sirup berisi 120 mL. Aturan minumnya adalah 3 kali sehari sebanyak 5 mL sekali minum. Obat sirup tersebut akan habis dalam waktu...", ["6 hari", "10 hari", "8 hari", "12 hari"], 2, "Dosis per hari = 3 × 5 mL = 15 mL. Lama habis = 120 : 15 = 8 hari."],
    ["Satuan tidak baku untuk mengukur volume wadah air di rumah antara lain...", ["Timbangan dan neraca", "Stopwatch dan jam", "Gelas, cangkir, dan gayung", "Penggaris dan meteran"], 2, "Gelas, cangkir, dan gayung dapat dipakai sebagai takaran volume tidak baku."],
    ["Panjang sisi sebuah persegi diperbesar menjadi 2 kali lipat dari semula (semula 5 cm menjadi 10 cm). Luas persegi baru menjadi ... kali luas semula.", ["3 kali", "4 kali", "5 kali", "2 kali"], 1, "Luas awal = 5×5 = 25 cm², luas baru = 10×10 = 100 cm². 100 : 25 = 4 kali."],
    ["Sebuah akuarium memiliki volume 30 liter. Jika sudah terisi 12.500 mL air, banyak air yang harus ditambahkan agar penuh adalah...", ["17,5 liter", "27,5 liter", "18,5 liter", "16,5 liter"], 0, "30 L = 30.000 mL. Kekurangan = 30.000 - 12.500 = 17.500 mL = 17,5 liter."],
    ["Sebuah kebun berbentuk persegi panjang memiliki panjang 15 m dan lebar 10 m. Separuh dari luas kebun ditanami bayam. Luas lahan bayam adalah...", ["75 m²", "150 m²", "100 m²", "50 m²"], 0, "Luas kebun = 15 × 10 = 150 m². Separuhnya = 150 : 2 = 75 m²."],
    ["Hasil penjumlahan 250 mL + 350 mL + 400 mL sama dengan...", ["1,5 liter", "2 liter", "0,5 liter", "1 liter"], 3, "250 + 350 + 400 = 1.000 mL = 1 liter."],
    ["Jika sebuah kubus besar disusun dari 64 kubus satuan kecil, maka panjang rusuk kubus besar tersebut adalah ... kubus satuan.", ["8", "4", "6", "3"], 1, "4 × 4 × 4 = 64 kubus satuan, sehingga panjang rusuknya 4 kubus satuan."],
    ["Sebuah panci berisi 3,5 liter sup. Sup tersebut dibagikan kepada 7 orang sama banyak. Setiap orang mendapatkan sup sebanyak...", ["700 mL", "500 mL", "350 mL", "450 mL"], 1, "3,5 liter = 3.500 mL. Dibagi 7 = 500 mL per orang."],
    ["Luas selembar kertas HVS adalah 600 cm². Jika panjangnya 30 cm, maka keliling kertas HVS tersebut adalah...", ["50 cm", "80 cm", "120 cm", "100 cm"], 3, "Lebar = 600 : 30 = 20 cm. Keliling = 2 × (30 + 20) = 100 cm."],
    ["Perhatikan bangun yang tersusun dari 14 petak satuan utuh dan 4 petak segitiga setengah satuan. Luas total bangun tersebut adalah...", ["16 petak satuan", "18 petak satuan", "20 petak satuan", "15 petak satuan"], 0, "4 petak setengah = 2 petak utuh. Total = 14 + 2 = 16 petak satuan."],
    ["Budi mengisi ember dengan 4 gayung air berkapasitas 1.500 mL dan 2 gayung air berkapasitas 1 liter. Volume air dalam ember adalah...", ["7 liter", "6 liter", "8 liter", "9 liter"], 2, "(4 × 1.500 mL) + (2 × 1.000 mL) = 6.000 mL + 2.000 mL = 8.000 mL = 8 liter."]
  ]);

  // =========================================================================
  // BAB 5: Bangun Datar - Segitiga, Segi Empat, & Komposisi (60 Soal)
  // =========================================================================
  window.BANK_SOAL_MASTER["kls4_mtk_bab5_sesi1"] = M([
    ["Bangun datar yang TIDAK memiliki simetri lipat adalah...", ["Jajar genjang", "Layang-layang", "Segitiga sama kaki", "Persegi"], 0, "Jajar genjang biasa tidak memiliki sumbu simetri lipat."],
    ["Jumlah besar semua sudut dalam pada bangun segitiga adalah...", ["90°", "360°", "270°", "180°"], 3, "Jumlah ketiga sudut dalam setiap segitiga selalu 180°."],
    ["Jika dua buah segitiga sama sisi yang kongruen digabungkan pada salah satu sisinya, bangun baru yang terbentuk adalah...", ["Trapesium siku-siku", "Belah ketupat", "Persegi", "Persegi panjang"], 1, "Gabungan dua segitiga sama sisi membentuk belah ketupat (4 sisi sama panjang)."],
    ["Jumlah besar semua sudut dalam pada bangun segi empat adalah...", ["540°", "180°", "360°", "270°"], 2, "Jumlah keempat sudut dalam segi empat selalu 360°."],
    ["Komposisi bangun datar pada gambar sebuah rumah sederhana biasanya terdiri dari atap berbentuk ... dan dinding berbentuk ....", ["Layang-layang dan lingkaran", "Segitiga/trapesium dan persegi/persegi panjang", "Belah ketupat dan segitiga", "Lingkaran dan segitiga"], 1, "Atap rumah umumnya berbentuk segitiga atau trapesium, dan dinding berbentuk persegi/persegi panjang."],
    ["Jajar genjang memiliki sifat-sifat berikut, KECUALI...", ["Sisi yang berhadapan sejajar dan sama panjang", "Memiliki 4 titik sudut", "Sudut yang berhadapan sama besar", "Keempat sudutnya siku-siku"], 3, "Keempat sudut jajar genjang tidak siku-siku (terdiri dari 2 sudut lancip dan 2 sudut tumpul)."],
    ["Segitiga yang ketiga sisinya memiliki panjang berbeda-beda disebut segitiga...", ["Siku-siku", "Sembarang", "Sama kaki", "Sama sisi"], 1, "Segitiga sembarang memiliki tiga sisi yang panjangnya tidak sama."],
    ["Bangun segi empat yang memiliki tepat sepasang sisi yang sejajar disebut...", ["Layang-layang", "Persegi panjang", "Trapesium", "Jajar genjang"], 2, "Trapesium memiliki tepat sepasang sisi berhadapan yang sejajar."],
    ["Sebuah segitiga memiliki sudut 90° dan 40°. Besar sudut ketiga adalah...", ["50°", "60°", "40°", "70°"], 0, "180° - (90° + 40°) = 180° - 130° = 50°."],
    ["Bangun segi empat yang memiliki 4 sisi sama panjang dan 4 sudut siku-siku adalah...", ["Jajar genjang", "Persegi panjang", "Belah ketupat", "Persegi"], 3, "Persegi memiliki 4 sisi sama panjang dan keempat sudutnya 90° (siku-siku)."],
    ["Banyak sumbu simetri pada persegi panjang adalah...", ["1", "3", "2", "4"], 2, "Persegi panjang memiliki 2 sumbu simetri (horizontal dan vertikal)."],
    ["Perbedaan utama antara persegi dan belah ketupat terletak pada...", ["Banyak sisinya", "Besar sudut-sudutnya", "Banyak titik sudutnya", "Panjang sisinya"], 1, "Keduanya memiliki 4 sisi sama panjang, tetapi sudut persegi semuanya 90° sedangkan belah ketupat tidak harus 90°."],
    ["Besar setiap sudut pada segitiga sama sisi adalah...", ["45°", "90°", "60°", "180°"], 2, "180° : 3 = 60°."],
    ["Banyak sumbu simetri (simetri lipat) pada bangun persegi adalah...", ["2", "Tidak terhingga", "3", "4"], 3, "Persegi memiliki 4 sumbu simetri (2 garis tengah dan 2 garis diagonal)."],
    ["Segitiga yang ketiga sisinya memiliki panjang yang sama dan ketiga sudutnya sama besar (60°) disebut segitiga...", ["Siku-siku", "Sama sisi", "Sama kaki", "Sembarang"], 1, "Segitiga sama sisi memiliki 3 sisi sama panjang dan 3 sudut masing-masing 60°."],
    ["Banyak diagonal pada bangun segi empat adalah...", ["4", "3", "1", "2"], 3, "Setiap segi empat memiliki 2 garis diagonal yang menghubungkan sudut berhadapan."],
    ["Bangun datar yang memiliki 2 pasang sisi berdekatan sama panjang dan diagonalnya berpotongan tegak lurus adalah...", ["Trapesium", "Jajar genjang", "Layang-layang", "Persegi panjang"], 2, "Layang-layang memiliki dua pasang sisi berdekatan sama panjang dan diagonal tegak lurus."],
    ["Segitiga yang memiliki dua sisi sama panjang dan dua sudut alas yang sama besar adalah segitiga...", ["Sama kaki", "Sama sisi", "Tumpul", "Sembarang"], 0, "Segitiga sama kaki memiliki sepasang sisi (kaki) yang sama panjang."],
    ["Segitiga yang salah satu sudutnya membentuk sudut 90° disebut segitiga...", ["Siku-siku", "Tumpul", "Lancip", "Sama sisi"], 0, "Sudut 90° adalah sudut siku-siku, sehingga disebut segitiga siku-siku."],
    ["Pengubinan (teselasi) adalah penyusunan bangun datar yang menutup permukaan secara rapat tanpa celah dan tanpa...", ["Tumpang tindih", "Warna", "Sudut", "Sisi"], 0, "Pengubinan harus rapat tanpa celah dan tidak boleh saling tumpang tindih."]
  ]);

  window.BANK_SOAL_MASTER["kls4_mtk_bab5_sesi2"] = M([
    ["Bangun datar yang memiliki simetri putar tingkat 4 adalah...", ["Belah ketupat", "Persegi", "Persegi panjang", "Segitiga sama sisi"], 1, "Persegi dapat menempati bingkainya dengan 4 cara saat diputar satu putaran penuh."],
    ["Permainan tangram klasik terdiri dari ... keping bangun datar.", ["8", "6", "5", "7"], 3, "Tangram terdiri dari 7 keping bangun datar (5 segitiga, 1 persegi, 1 jajar genjang)."],
    ["Segitiga yang ketiga sudutnya kurang dari 90° disebut segitiga...", ["Lancip", "Siku-siku", "Tumpul", "Sembarang"], 0, "Jika ketiga sudutnya kurang dari 90°, disebut segitiga lancip."],
    ["Sebuah segi empat memiliki sudut-sudut: 90°, 90°, 110°, dan x. Besar sudut x adalah...", ["90°", "60°", "70°", "80°"], 2, "Jumlah sudut segi empat = 360°. Maka x = 360° - (90° + 90° + 110°) = 360° - 290° = 70°."],
    ["Jika dua trapesium siku-siku yang identik (sama besar) digabungkan pada sisi miringnya, bangun yang terbentuk adalah...", ["Segilima", "Persegi panjang", "Segitiga", "Layang-layang"], 1, "Gabungan dua trapesium siku-siku pada sisi miringnya membentuk persegi panjang."],
    ["Banyak simetri lipat pada layang-layang adalah...", ["3", "1", "2", "4"], 1, "Layang-layang hanya memiliki 1 sumbu simetri yaitu pada diagonal terpanjangnya."],
    ["Bangun datar berikut yang diagonal-diagonalnya sama panjang adalah...", ["Jajar genjang dan belah ketupat", "Layang-layang dan trapesium sembarang", "Persegi dan persegi panjang", "Belah ketupat dan layang-layang"], 2, "Diagonal persegi dan persegi panjang memiliki panjang yang sama."],
    ["Bangun trapesium sama kaki memiliki ... pasang sisi yang sama panjang.", ["1", "4", "2", "3"], 0, "Trapesium sama kaki hanya memiliki 1 pasang sisi (kaki) yang sama panjang."],
    ["Segitiga yang salah satu sudutnya lebih besar dari 90° disebut segitiga...", ["Siku-siku", "Lancip", "Sama sisi", "Tumpul"], 3, "Sudut lebih dari 90° (antara 90° dan 180°) disebut sudut tumpul."],
    ["Benda di sekitar kita yang permukaannya berbentuk segi empat belah ketupat adalah...", ["Uang koin", "Papan tulis", "Rambu lalu lintas peringatan jalan licin/tikungan", "Penggaris segitiga"], 2, "Rambu peringatan lalu lintas umumnya berbentuk belah ketupat."],
    ["Contoh segi empat beraturan adalah...", ["Trapesium", "Belah ketupat", "Persegi panjang", "Persegi"], 3, "Persegi adalah satu-satunya segi empat yang semua sisi dan sudutnya sama besar (beraturan)."],
    ["Perhatikan ciri-ciri bangun datar berikut:\n(1) Memiliki 4 sisi\n(2) Sisi yang berhadapan sama panjang dan sejajar\n(3) Keempat sudutnya siku-siku\nBangun datar yang dimaksud adalah...", ["Persegi panjang", "Layang-layang", "Belah ketupat", "Trapesium"], 0, "Ciri-ciri tersebut adalah sifat dari persegi panjang."],
    ["Sebuah trapesium yang memiliki dua sudut siku-siku disebut trapesium...", ["Siku-siku", "Sembarang", "Beraturan", "Sama kaki"], 0, "Trapesium siku-siku memiliki dua sudut yang besarnya 90°."],
    ["Perhatikan ciri-ciri: 'Memiliki 4 sisi sama panjang, diagonalnya saling berpotongan tegak lurus dan tidak sama panjang'. Bangun tersebut adalah...", ["Jajar genjang", "Belah ketupat", "Persegi", "Persegi panjang"], 1, "Belah ketupat memiliki 4 sisi sama panjang dan diagonal tegak lurus yang panjangnya berbeda."],
    ["Jika sebuah persegi dipotong sepanjang salah satu garis diagonalnya, akan terbentuk dua bangun...", ["Segitiga sama sisi", "Persegi panjang", "Segitiga siku-siku sama kaki", "Trapesium"], 2, "Diagonal persegi membagi persegi menjadi 2 segitiga siku-siku sama kaki."],
    ["Sebuah segitiga sama kaki memiliki keliling 32 cm. Jika panjang alasnya 12 cm, panjang masing-masing kaki segitiga tersebut adalah...", ["8 cm", "20 cm", "12 cm", "10 cm"], 3, "Sisa panjang kedua kaki = 32 - 12 = 20 cm. Panjang 1 kaki = 20 : 2 = 10 cm."],
    ["Banyak simetri lipat pada segitiga sama sisi adalah...", ["3", "2", "1", "4"], 0, "Segitiga sama sisi memiliki 3 sumbu simetri."],
    ["Bangun segi banyak beraturan memiliki ciri...", ["Sisi dan sudutnya tidak beraturan", "Hanya memiliki 3 sisi", "Semua sisi sama panjang dan semua sudut sama besar", "Semua sisinya sama panjang tetapi sudutnya berbeda"], 2, "Segi banyak beraturan memiliki semua sisi sama panjang dan semua sudut sama besar."],
    ["Sebuah segitiga memiliki sudut 70° dan 70°. Jenis segitiga tersebut berdasarkan panjang sisinya adalah segitiga...", ["Sama sisi", "Siku-siku", "Sembarang", "Sama kaki"], 3, "Karena memiliki dua sudut sama besar (70°), maka dua sisinya sama panjang (segitiga sama kaki)."],
    ["Pada kepingan tangram, terdapat satu bangun segi empat yang bukan persegi, yaitu...", ["Trapesium", "Jajar genjang", "Belah ketupat", "Layang-layang"], 1, "Kepingan tangram terdiri dari 5 segitiga, 1 persegi, dan 1 jajar genjang."]
  ]);

  window.BANK_SOAL_MASTER["kls4_mtk_bab5_sesi3"] = M([
    ["Komposisi bangun datar berarti...", ["Mengukur sudut", "Menghapus garis", "Menyusun atau menggabungkan beberapa bangun datar menjadi bentuk baru", "Memotong bangun datar"], 2, "Komposisi adalah penggabungan beberapa bangun datar menjadi satu bentuk baru."],
    ["Manakah pernyataan yang SALAH mengenai bangun layang-layang?", ["Diagonalnya berpotongan tegak lurus", "Memiliki sepasang sudut berhadapan yang sama besar", "Keempat sisinya sama panjang", "Memiliki 4 sisi"], 2, "Layang-layang memiliki 2 pasang sisi berdekatan sama panjang, bukan keempat sisinya sama panjang."],
    ["Manakah bangun datar berikut yang dapat digunakan untuk pengubinan tunggal (satu jenis bangun saja) tanpa celah?", ["Lingkaran", "Segitiga sama sisi", "Segilima beraturan", "Segidelapan beraturan"], 1, "Segitiga sama sisi (sudut 60°, 6×60°=360°) dapat disusun rapat tanpa celah."],
    ["Bangun trapesium sama kaki dapat diuraikan menjadi satu persegi panjang di tengah dan dua bangun ... di sisi kiri dan kanannya.", ["Belah ketupat", "Persegi", "Jajar genjang", "Segitiga siku-siku"], 3, "Bagian kiri dan kanan trapesium sama kaki berbentuk segitiga siku-siku."],
    ["Segitiga yang tidak memiliki simetri lipat sama sekali adalah segitiga...", ["Sama sisi", "Sembarang", "Sama kaki", "Siku-siku sama kaki"], 1, "Segitiga sembarang memiliki sisi dan sudut berbeda sehingga tidak punya sumbu simetri."],
    ["Bangun datar yang memiliki simetri putar tingkat 2 adalah...", ["Persegi", "Segitiga sama sisi", "Jajar genjang", "Trapesium siku-siku"], 2, "Jajar genjang memiliki simetri putar tingkat 2 (diputar 180° dan 360°)."],
    ["Bangun datar yang memiliki 3 sisi dan 3 titik sudut disebut...", ["Lingkaran", "Segi lima", "Segi empat", "Segi tiga"], 3, "Segitiga adalah poligon dengan 3 sisi dan 3 titik sudut."],
    ["Bangun datar berikut yang BUKAN merupakan segi empat adalah...", ["Segilima", "Belah ketupat", "Jajar genjang", "Trapesium"], 0, "Segilima memiliki 5 sisi, bukan 4 sisi."],
    ["Sebuah belah ketupat memiliki keliling 60 cm. Panjang setiap sisi belah ketupat tersebut adalah...", ["12 cm", "30 cm", "15 cm", "20 cm"], 2, "Keempat sisi belah ketupat sama panjang: 60 cm : 4 = 15 cm."],
    ["Perhatikan sifat: 'Semua sisinya sejajar berhadapan dan sama panjang, sudut berhadapan sama besar, tidak memiliki sumbu simetri'. Bangun tersebut adalah...", ["Jajar genjang", "Trapesium sama kaki", "Belah ketupat", "Persegi panjang"], 0, "Jajar genjang tidak memiliki sumbu simetri lipat."],
    ["Sebuah persegi panjang dipotong menjadi dua bagian sama besar secara vertikal. Jika persegi panjang semula berukuran 12 cm × 4 cm, bentuk potongan yang dihasilkan adalah...", ["Trapesium", "Segitiga", "Persegi bersisi 6 cm", "Persegi panjang berukuran 6 cm × 4 cm"], 3, "Panjang 12 cm dibagi 2 menjadi 6 cm, lebar tetap 4 cm -> persegi panjang 6 cm × 4 cm."],
    ["Besar setiap sudut pada bangun persegi adalah...", ["90°", "45°", "60°", "120°"], 0, "Keempat sudut persegi adalah sudut siku-siku (90°)."],
    ["Sebuah segienam beraturan dapat diuraikan (didekomposisi) menjadi 6 buah bangun...", ["Persegi", "Trapesium", "Layang-layang", "Segitiga sama sisi"], 3, "Segienam beraturan tersusun dari 6 buah segitiga sama sisi."],
    ["Jika kamu menyusun 4 buah persegi kecil yang sama besar membentuk satu persegi besar, maka panjang sisi persegi besar tersebut adalah ... kali sisi persegi kecil.", ["2", "8", "4", "3"], 0, "Susunan 2 × 2 persegi kecil membuat panjang sisinya menjadi 2 kali semula."],
    ["Sebuah layang-layang memiliki panjang sisi pendek 7 cm dan sisi panjang 12 cm. Keliling layang-layang tersebut adalah...", ["84 cm", "31 cm", "19 cm", "38 cm"], 3, "Keliling = 2 × (7 + 12) = 2 × 19 = 38 cm."],
    ["Sudut-sudut pada persegi panjang termasuk jenis sudut...", ["Tumpul", "Siku-siku", "Refleks", "Lancip"], 1, "Keempat sudut persegi panjang besarnya 90° (sudut siku-siku)."],
    ["Banyak simetri lipat pada trapesium sama kaki adalah...", ["0", "4", "1", "2"], 2, "Trapesium sama kaki memiliki tepat 1 simetri lipat vertikal di tengahnya."],
    ["Sebuah segitiga siku-siku memiliki salah satu sudut lancip sebesar 35°. Besar sudut lancip lainnya adalah...", ["55°", "45°", "65°", "75°"], 0, "180° - (90° + 35°) = 180° - 125° = 55°."],
    ["Jumlah sisi pada bangun gabungan yang terdiri dari persegi dan segitiga sama sisi yang menempel pada satu sisinya adalah...", ["4 sisi", "5 sisi", "7 sisi", "6 sisi"], 1, "Persegi (4 sisi) + segitiga (3 sisi) dikurangi 2 sisi yang menempel = 5 sisi luar (segilima)."],
    ["Dekomposisi bangun datar berarti...", ["Menggabungkan beberapa bangun menjadi satu", "Menguraikan satu bangun datar menjadi beberapa bangun datar penyusunnya", "Mengukur volume bangun ruang", "Menghitung keliling lingkaran"], 1, "Dekomposisi adalah proses menguraikan bangun gabungan menjadi bangun-bangun sederhana."]
  ]);

  // =========================================================================
  // BAB 6: Piktogram dan Diagram Batang (60 Soal)
  // =========================================================================
  window.BANK_SOAL_MASTER["kls4_mtk_bab6_sesi1"] = M([
    ["Perhatikan data berat badan siswa: 30 kg (4 anak), 32 kg (7 anak), 34 kg (5 anak), 35 kg (4 anak). Jumlah seluruh siswa yang didata adalah...", ["18 anak", "20 anak", "22 anak", "16 anak"], 1, "4 + 7 + 5 + 4 = 20 anak."],
    ["Pada piktogram penjualan ikan, 1 gambar ikan mewakili 8 kg. Jika hari Minggu terjual 48 kg ikan, banyak gambar ikan pada hari Minggu adalah...", ["6 gambar", "5 gambar", "7 gambar", "8 gambar"], 0, "48 : 8 = 6 gambar ikan."],
    ["Hal yang WAJIB dicantumkan pada piktogram agar pembaca tidak salah menafsirkan jumlah data adalah...", ["Keterangan nilai tiap 1 gambar (skala gambar)", "Nama pembuat gambar", "Tanggal lahir", "Warna gambar"], 0, "Keterangan skala (misal: 1 gambar = 5 orang) wajib ada pada piktogram."],
    ["Jika batang 'Bulan Maret' tingginya tepat berada di tengah antara angka 20 dan 30 pada sumbu tegak, maka nilai data Bulan Maret adalah...", ["24", "28", "25", "22"], 2, "Titik tengah antara 20 dan 30 adalah 25."],
    ["Data kendaraan yang melintas di depan sekolah: Sepeda = 25, Motor = 60, Mobil = 30, Bus = 5. Kendaraan yang paling sedikit melintas adalah...", ["Sepeda", "Bus", "Motor", "Mobil"], 1, "Bus hanya melintas sebanyak 5 unit (paling sedikit)."],
    ["Pada sebuah piktogram, 1 gambar apel mewakili 5 buah apel. Jika pada hari Senin terjual 4 gambar apel, banyak apel yang terjual adalah...", ["9 buah", "15 buah", "25 buah", "20 buah"], 3, "4 gambar × 5 buah = 20 buah apel."],
    ["Pada diagram batang tegak (vertikal), sumbu mendatar (horizontal) biasanya menunjukkan...", ["Jumlah atau frekuensi data", "Skala persen", "Kategori atau jenis data", "Judul diagram"], 2, "Sumbu mendatar menunjukkan kategori (misal: nama hari, jenis hobi), sumbu tegak menunjukkan frekuensi."],
    ["Data ekstrakurikuler kelas 4: Pramuka = 18 siswa, Futsal = 14 siswa, Tari = 10 siswa, Melukis = 8 siswa. Jika total siswa 50 orang, persentase siswa yang ikut Tari adalah...", ["25%", "10%", "20%", "15%"], 2, "10/50 = 20/100 = 20%."],
    ["Dari data warna favorit: Merah = 12, Biru = 15, Kuning = 8, Hijau = 10. Selisih siswa yang menyukai warna Biru dan Kuning adalah...", ["7 siswa", "23 siswa", "5 siswa", "4 siswa"], 0, "15 - 8 = 7 siswa."],
    ["Pada diagram batang, batang yang paling tinggi menunjukkan data dengan nilai...", ["Rata-rata", "Paling kecil", "Nol", "Paling besar / terbanyak"], 3, "Tinggi batang sebanding dengan besar nilai data."],
    ["Data banyak siswa kelas 4 yang menyukai warna: Merah = 12, Biru = 15, Kuning = 8, Hijau = 10. Warna yang paling banyak disukai siswa adalah...", ["Hijau", "Kuning", "Merah", "Biru"], 3, "Frekuensi tertinggi adalah warna Biru (15 siswa)."],
    ["Data penjualan buku tulis di koperasi: Senin 15, Selasa 20, Rabu 10, Kamis 25, Jumat 30. Rata-rata penjualan buku per hari adalah...", ["25 buku", "20 buku", "15 buku", "30 buku"], 1, "Total = 15+20+10+25+30 = 100 buku. Dibagi 5 hari = 20 buku/hari."],
    ["Data nilai ulangan Matematika: Nilai 70 = 3 siswa, Nilai 80 = 8 siswa, Nilai 90 = 6 siswa, Nilai 100 = 3 siswa. Banyak siswa yang mendapat nilai di atas 80 adalah...", ["8 siswa", "11 siswa", "17 siswa", "9 siswa"], 3, "Nilai di atas 80 adalah nilai 90 dan 100: 6 + 3 = 9 siswa."],
    ["Skala yang tepat digunakan pada sumbu tegak diagram batang jika datanya adalah 20, 40, 60, 80, dan 100 adalah kelipatan...", ["10 atau 20", "7", "100", "3"], 0, "Kelipatan 10 atau 20 membuat tampilan diagram batang proporsional dan mudah dibaca."],
    ["Pada piktogram donat, 1 gambar donat = 4 buah. Rasa Cokelat ada 5 gambar, Rasa Stroberi ada 3 gambar. Selisih penjualan donat Cokelat dan Stroberi adalah...", ["12 buah", "2 buah", "4 buah", "8 buah"], 3, "Selisih gambar = 5 - 3 = 2 gambar. Dalam jumlah asli = 2 × 4 = 8 buah."],
    ["Sebelum membuat diagram batang dari data acak, langkah pertama yang sebaiknya dilakukan adalah...", ["Mewarnai kertas", "Mengurutkan dan mengelompokkan data ke dalam tabel", "Membuat garis miring", "Menghitung rata-rata"], 1, "Mengelompokkan data ke tabel frekuensi memudahkan pembuatan diagram batang."],
    ["Diagram yang menyajikan data menggunakan gambar atau simbol untuk mewakili jumlah tertentu disebut...", ["Piktogram (diagram gambar)", "Tabel turus", "Diagram lingkaran", "Diagram garis"], 0, "Piktogram adalah penyajian data dalam bentuk simbol/gambar."],
    ["Perhatikan data hasil panen jagung Pak Tani: Tahun 2022 = 40 ton, Tahun 2023 = 60 ton, Tahun 2024 = 50 ton, Tahun 2025 = 65 ton. Kenaikan hasil panen tertinggi terjadi pada tahun...", ["2025", "2022", "2023", "2024"], 2, "Pada tahun 2023 hasil panen naik sebesar 20 ton (dari 40 ton menjadi 60 ton), lebih tinggi dari kenaikan tahun 2025 (15 ton)."],
    ["Diagram batang mendatar (horizontal) memiliki batang-batang yang memanjang ke arah...", ["Atas", "Samping kanan", "Bawah", "Miring"], 1, "Diagram batang mendatar memanjang ke samping kanan."],
    ["Pada piktogram pengunjung perpustakaan, 1 gambar buku mewakili 10 siswa. Jika hari Rabu terdapat 35 siswa yang berkunjung, gambar buku yang harus dibuat adalah...", ["4 gambar penuh", "35 gambar", "3 gambar penuh dan 1 setengah gambar", "3 gambar penuh"], 2, "30 siswa = 3 gambar penuh, dan 5 siswa = setengah gambar (10 : 2 = 5)."]
  ]);

  window.BANK_SOAL_MASTER["kls4_mtk_bab6_sesi2"] = M([
    ["Data suhu udara suatu kota selama 4 hari: Senin 30°C, Selasa 32°C, Rabu 29°C, Kamis 33°C. Penurunan suhu terjadi pada hari...", ["Rabu", "Senin", "Selasa", "Kamis"], 0, "Pada hari Rabu suhu turun dari 32°C menjadi 29°C."],
    ["Tujuan utama menyajikan data dalam bentuk piktogram atau diagram batang adalah agar data...", ["Lebih mudah dibaca, dipahami, dan dibandingkan", "Memenuhi halaman buku", "Terlihat rumit", "Sulit dihitung"], 0, "Visualisasi diagram memudahkan pembaca membandingkan data secara cepat."],
    ["Penulisan turus untuk menyatakan banyak data 13 adalah...", ["||||/ ||||/ |||", "|||| |||| |||| |", "||| ||| ||| ||||", "|||| |||| |||"], 0, "Setiap 5 turus diikat (4 garis tegak dan 1 garis miring/coret): 5 + 5 + 3 = 13."],
    ["Pada diagram batang, lebar setiap batang harus dibuat...", ["Saling menempel tanpa jarak", "Berbeda-beda sesuai tinggi batang", "Semakin ke kanan semakin lebar", "Sama lebar dengan jarak antar batang yang teratur"], 3, "Batang-batang pada diagram batang harus sama lebar dan memiliki jarak antar batang yang sama."],
    ["Dari data golongan darah: A = 6, B = 9, AB = 3, O = 12. Jumlah siswa yang bergolongan darah A dan AB adalah...", ["12 siswa", "18 siswa", "9 siswa", "15 siswa"], 2, "6 + 3 = 9 siswa."],
    ["Dari data pohon: Angsana = 16, Mahoni = 24, Trembesi = 12, Beringin = 8. Banyak pohon Mahoni adalah ... kali banyak pohon Beringin.", ["2", "5", "3", "4"], 2, "24 : 8 = 3 kali."],
    ["Tabel berikut menunjukkan hobi siswa: Membaca (9), Olahraga (14), Musik (7), Menggambar (10). Jika KKM ketercapaian minat olahraga minimal 12 siswa, maka hobi olahraga...", ["Paling sedikit peminatnya", "Sudah memenuhi target", "Sama dengan hobi musik", "Belum memenuhi target"], 1, "Olahraga diminati 14 siswa, sudah melampaui batas minimal 12 siswa."],
    ["Perhatikan data banyak pohon di taman kota: Angsana = 16, Mahoni = 24, Trembesi = 12, Beringin = 8. Jumlah seluruh pohon di taman kota adalah...", ["70 pohon", "50 pohon", "80 pohon", "60 pohon"], 3, "16 + 24 + 12 + 8 = 60 pohon."],
    ["Pada diagram batang, jika tinggi batang 'Januari' adalah 40 dan tinggi batang 'Februari' adalah setengah dari Januari, maka tinggi batang Februari menunjukkan angka...", ["80", "30", "10", "20"], 3, "Setengah dari 40 adalah 20."],
    ["Data banyak sepeda motor yang parkir: Pagi = 45, Siang = 70, Sore = 35. Selisih banyak motor pada waktu paling ramai dan paling sepi adalah...", ["105 motor", "35 motor", "40 motor", "25 motor"], 1, "Paling ramai = 70 (Siang), paling sepi = 35 (Sore). Selisih = 70 - 35 = 35 motor."],
    ["Pada sebuah piktogram produksi telur, 1 gambar telur mewakili 50 butir. Jika peternakan menghasilkan 350 butir telur, gambar telur yang ditampilkan berjumlah...", ["5 gambar", "6 gambar", "7 gambar", "8 gambar"], 2, "350 : 50 = 7 gambar telur."],
    ["Data ukuran sepatu siswa kelas 4: Nomor 34 (5 anak), Nomor 35 (11 anak), Nomor 36 (8 anak), Nomor 37 (4 anak). Ukuran sepatu yang paling banyak dipakai siswa adalah nomor...", ["37", "35", "34", "36"], 1, "Nomor 35 dipakai oleh 11 anak (paling banyak)."],
    ["Data golongan darah siswa kelas 4: A = 6 siswa, B = 9 siswa, AB = 3 siswa, O = 12 siswa. Golongan darah yang paling banyak dimiliki siswa adalah...", ["AB", "B", "O", "A"], 2, "Golongan darah O berjumlah 12 siswa (terbanyak)."],
    ["Pada diagram batang penjualan es krim: Rasa Vanila = 35, Cokelat = 50, Stroberi = 40, Mangga = 25. Urutan rasa es krim dari yang paling kurang diminati adalah...", ["Mangga, Vanila, Stroberi, Cokelat", "Vanila, Mangga, Stroberi, Cokelat", "Cokelat, Stroberi, Vanila, Mangga", "Mangga, Stroberi, Vanila, Cokelat"], 0, "Urutan dari terkecil: 25 (Mangga), 35 (Vanila), 40 (Stroberi), 50 (Cokelat)."],
    ["Data penjualan buah di toko segar: Jeruk 45 kg, Apel 30 kg, Mangga 55 kg, Anggur 20 kg. Buah yang terjual lebih dari 40 kg adalah...", ["Apel dan Anggur", "Jeruk dan Apel", "Mangga dan Anggur", "Jeruk dan Mangga"], 3, "Yang lebih dari 40 kg adalah Jeruk (45 kg) dan Mangga (55 kg)."],
    ["Pada piktogram sumbangan buku, 1 gambar = 15 buku. Kelas 4A menyumbang 4 gambar, Kelas 4B menyumbang 6 gambar. Jumlah buku yang disumbangkan kedua kelas adalah...", ["90 buku", "10 buku", "150 buku", "180 buku"], 2, "Total gambar = 4 + 6 = 10 gambar. Total buku = 10 × 15 = 150 buku."],
    ["Dari data ukuran sepatu: No 34 (5), No 35 (11), No 36 (8), No 37 (4). Banyak siswa yang ukuran sepatunya kurang dari 36 adalah...", ["19 anak", "11 anak", "24 anak", "16 anak"], 3, "Ukuran kurang dari 36 adalah No 34 dan No 35: 5 + 11 = 16 anak."],
    ["Sebuah piktogram menunjukkan banyak siswa yang tidak hadir selama 4 minggu: Minggu I = 2 gambar, Minggu II = 1 gambar, Minggu III = 3 gambar, Minggu IV = 2 gambar. Jika 1 gambar = 2 siswa, total siswa tidak hadir selama 4 minggu adalah...", ["20 siswa", "16 siswa", "8 siswa", "12 siswa"], 1, "Total gambar = 2 + 1 + 3 + 2 = 8 gambar. Jumlah siswa = 8 × 2 = 16 siswa."],
    ["Pada piktogram pengunjung kebun binatang, 1 ikon orang = 100 pengunjung. Jika hari Sabtu ada 8,5 ikon orang, maka banyak pengunjung pada hari Sabtu adalah...", ["8.500 orang", "850 orang", "85 orang", "805 orang"], 1, "8,5 × 100 = 850 pengunjung."],
    ["Alat bantu pencatatan data awal sebelum dibuat tabel frekuensi dan diagram batang yang menggunakan garis tegak lurus (||||) disebut...", ["Turus (tally)", "Skala", "Koordinat", "Piktogram"], 0, "Turus adalah tanda hitung berupa garis-garis vertikal untuk memudahkan pencacahan."]
  ]);

  window.BANK_SOAL_MASTER["kls4_mtk_bab6_sesi3"] = M([
    ["Data waktu belajar siswa di rumah per hari: 1 jam (6 siswa), 2 jam (14 siswa), 3 jam (5 siswa). Banyak siswa yang belajar minimal 2 jam per hari adalah...", ["14 siswa", "20 siswa", "25 siswa", "19 siswa"], 3, "Minimal 2 jam berarti 2 jam atau 3 jam: 14 + 5 = 19 siswa."],
    ["Perhatikan piktogram penjualan roti: 1 gambar roti = 12 bungkus. Jika hari Kamis terjual 60 bungkus dan hari Jumat terjual 84 bungkus, selisih banyak gambar roti pada hari Kamis dan Jumat adalah...", ["3 gambar", "2 gambar", "1 gambar", "4 gambar"], 1, "Kamis = 60:12 = 5 gambar; Jumat = 84:12 = 7 gambar. Selisih = 7 - 5 = 2 gambar."],
    ["Data penggunaan air bersih keluarga Pak Andi: Mandi = 150 L, Mencuci = 120 L, Memasak = 30 L, Menyiram tanaman = 50 L. Total penggunaan air bersih adalah...", ["350 L", "330 L", "400 L", "300 L"], 0, "150 + 120 + 30 + 50 = 350 liter."],
    ["Pada sebuah diagram batang, batang A tingginya 45 satuan dan batang B tingginya 30 satuan. Jumlah nilai kedua batang tersebut adalah...", ["15 satuan", "75 satuan", "65 satuan", "85 satuan"], 1, "45 + 30 = 75 satuan."],
    ["Data alat musik yang dikuasai siswa: Gitar = 10, Pianika = 18, Suling = 12, Drum = 5. Banyak siswa yang TIDAK menguasai pianika dari total 45 siswa tersebut adalah...", ["30 siswa", "18 siswa", "27 siswa", "35 siswa"], 2, "45 - 18 = 27 siswa."],
    ["Data berat sampah plastik yang terkumpul selama 4 minggu: Minggu 1 = 14 kg, Minggu 2 = 18 kg, Minggu 3 = 12 kg, Minggu 4 = 20 kg. Selisih sampah terbanyak dan tersedikit adalah...", ["6 kg", "8 kg", "4 kg", "10 kg"], 1, "Terbanyak = 20 kg (Minggu 4), tersedikit = 12 kg (Minggu 3). Selisih = 20 - 12 = 8 kg."],
    ["Pada diagram batang ganda (dua batang berdampingan per kategori), biasanya digunakan untuk...", ["Membandingkan dua kelompok data pada kategori yang sama (misal: siswa laki-laki dan perempuan)", "Mengukur sudut", "Menggambar pola bilangan", "Menghitung luas bangun datar"], 0, "Diagram batang ganda membandingkan dua sub-data pada setiap kategori."],
    ["Pada diagram batang jumlah penduduk 4 desa: Desa Maju = 1.200 jiwa, Desa Jaya = 1.500 jiwa, Desa Makmur = 1.350 jiwa, Desa Sejahtera = 1.100 jiwa. Desa dengan penduduk paling sedikit adalah...", ["Desa Maju", "Desa Jaya", "Desa Sejahtera", "Desa Makmur"], 2, "Desa Sejahtera memiliki 1.100 jiwa (paling sedikit)."],
    ["Data jenis buku yang dipinjam di perpustakaan: Komik = 32, Dongeng = 28, Ensiklopedia = 15, Majalah = 25. Jumlah peminjaman buku non-komik adalah...", ["58 buku", "72 buku", "68 buku", "100 buku"], 2, "Dongeng + Ensiklopedia + Majalah = 28 + 15 + 25 = 68 buku."],
    ["Data banyak pengunjung museum: Dewasa = 140 orang, Anak-anak = 210 orang. Perbandingan sederhana antara pengunjung dewasa dan anak-anak adalah...", ["1 : 2", "2 : 3", "3 : 4", "3 : 2"], 1, "140 : 210 masing-masing dibagi 70 menjadi 2 : 3."],
    ["Manakah pernyataan yang BENAR tentang perbedaan piktogram dan diagram batang?", ["Piktogram memakai batang persegi panjang, diagram batang memakai gambar", "Keduanya tidak membutuhkan judul", "Piktogram hanya untuk data di atas 1.000", "Piktogram memakai simbol gambar, diagram batang memakai batang persegi panjang"], 3, "Piktogram menggunakan simbol gambar, sedangkan diagram batang menggunakan batang persegi panjang."],
    ["Data nilai kuis IPA 10 siswa: 80, 90, 70, 80, 100, 90, 80, 70, 90, 80. Nilai yang paling sering muncul (modus) adalah...", ["90", "80", "100", "70"], 1, "Nilai 80 muncul 4 kali, 90 muncul 3 kali, 70 muncul 2 kali, 100 muncul 1 kali."],
    ["Data hasil panen ikan lele Pak Budi selama 4 bulan: Bulan ke-1 = 120 kg, Bulan ke-2 = 150 kg, Bulan ke-3 = 135 kg, Bulan ke-4 = 165 kg. Total hasil panen selama 4 bulan adalah...", ["570 kg", "550 kg", "580 kg", "560 kg"], 0, "120 + 150 + 135 + 165 = 570 kg."],
    ["Sebuah piktogram menggunakan simbol 1 bintang = 20 poin. Tim A mengumpulkan 110 poin. Bagaimana penggambaran simbol untuk Tim A?", ["5 bintang utuh dan 1 setengah bintang", "5 bintang utuh", "5 bintang utuh dan 1 seperempat bintang", "6 bintang utuh"], 0, "5 × 20 = 100 poin, sisa 10 poin adalah setengah dari 20 (setengah bintang)."],
    ["Pada diagram batang, sumbu yang memuat angka-angka frekuensi harus dimulai dari angka...", ["5", "10", "1", "0"], 3, "Sumbu frekuensi pada diagram batang wajib dimulai dari 0 agar perbandingan tinggi batang akurat."],
    ["Jika 1 simbol pohon pada piktogram penghijauan mewakili 20 bibit pohon, maka 4 setengah simbol pohon mewakili...", ["80 bibit", "100 bibit", "85 bibit", "90 bibit"], 3, "4 simbol utuh = 4 × 20 = 80 bibit, ditambah setengah simbol = 10 bibit. Total = 90 bibit."],
    ["Jika sebuah piktogram memiliki keterangan '1 gambar mobil = 6 unit mobil', maka 9 gambar mobil mewakili...", ["15 unit mobil", "64 unit mobil", "45 unit mobil", "54 unit mobil"], 3, "9 × 6 = 54 unit mobil."],
    ["Dari data panen ikan lele (120 kg, 150 kg, 135 kg, 165 kg), jika harga 1 kg ikan lele adalah Rp20.000,00, hasil penjualan pada bulan ke-1 adalah...", ["Rp2.000.000,00", "Rp3.000.000,00", "Rp2.400.000,00", "Rp2.700.000,00"], 2, "120 kg × Rp20.000,00 = Rp2.400.000,00."],
    ["Pada piktogram tabungan kelas, 1 gambar koin = Rp5.000,00. Jika tabungan Dani berjumlah Rp35.000,00, banyak gambar koin untuk Dani adalah...", ["7 gambar", "6 gambar", "8 gambar", "5 gambar"], 0, "35.000 : 5.000 = 7 gambar koin."],
    ["Dari data penggunaan air Pak Andi (Mandi 150 L, Mencuci 120 L, Memasak 30 L, Menyiram 50 L), kegiatan yang memakai air 4 kali lebih banyak dari memasak adalah...", ["Semua benar", "Mandi", "Mencuci", "Menyiram tanaman"], 2, "Memasak = 30 L. 4 × 30 L = 120 L, yaitu kegiatan Mencuci."]
  ]);

})();
