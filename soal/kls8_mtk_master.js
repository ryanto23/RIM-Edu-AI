window.BANK_SOAL_MASTER = window.BANK_SOAL_MASTER || {};

(function() {
  const M = (list) => list.map(([q, p, b, bahas]) => ({ q, p, b, bahas }));

  // ==========================================================================
  // BAB 1: BILANGAN BERPANGKAT
  // ==========================================================================
  window.BANK_SOAL_MASTER["kls8_mtk_bab1_sesi1"] = M([
    ["Bentuk perkalian berulang dari (-3)⁴ adalah ...", ["(-3) × (-3) × (-3) × (-3)", "-3 × 3 × 3 × 3", "4 × (-3)", "(-4) × (-4) × (-4)"], 0, "Pangkat 4 pada (-3)⁴ berarti bilangan pokok (-3) dikalikan secara berulang sebanyak 4 kali: (-3) × (-3) × (-3) × (-3)."],
    ["Hasil dari 2⁻³ + 4⁻¹ adalah ...", ["1/8", "3/8", "1/12", "5/8"], 1, "2⁻³ = 1/2³ = 1/8 dan 4⁻¹ = 1/4 = 2/8. Maka 1/8 + 2/8 = 3/8."],
    ["Bentuk sederhana dari √75 adalah ...", ["3√5", "5√3", "15√5", "25√3"], 1, "√75 = √(25 × 3) = √25 × √3 = 5√3."],
    ["Bentuk baku (notasi ilmiah) dari bilangan 0,0000456 adalah ...", ["4,56 × 10⁻⁵", "4,56 × 10⁻⁴", "45,6 × 10⁻⁶", "4,56 × 10⁵"], 0, "Geser tanda koma ke kanan sebanyak 5 langkah hingga berada di belakang angka 4, sehingga diperoleh 4,56 × 10⁻⁵."],
    ["Nilai dari (5²)³ : 5⁴ adalah ...", ["5", "25", "125", "625"], 1, "(5²)³ : 5⁴ = 5⁶ : 5⁴ = 5⁶⁻⁴ = 5² = 25."],
    ["Hasil dari (-2)⁵ + (-2)⁴ + (-2)³ + (-2)² + (-2)¹ + (-2)⁰ adalah ...", ["-21", "-22", "21", "43"], 0, "(-32) + 16 + (-8) + 4 + (-2) + 1 = -21."],
    ["Hasil dari 3√2 + 5√2 - √32 adalah ...", ["4√2", "5√2", "6√2", "12√2"], 0, "√32 = √(16×2) = 4√2. Maka 3√2 + 5√2 - 4√2 = (3 + 5 - 4)√2 = 4√2."],
    ["Jika 3ˣ = 243, maka nilai x yang memenuhi adalah ...", ["3", "4", "5", "6"], 2, "243 = 3 × 3 × 3 × 3 × 3 = 3⁵, sehingga x = 5."],
    ["Bentuk rasional dari pecahan 6 / √3 adalah ...", ["2√3", "3√3", "6√3", "2√6"], 0, "(6 / √3) × (√3 / √3) = 6√3 / 3 = 2√3."],
    ["Sebuah bakteri membelah diri menjadi 2 setiap 15 menit. Jika mula-mula ada 10 bakteri, banyak bakteri setelah 1,5 jam adalah ...", ["320", "640", "1.280", "2.560"], 1, "1,5 jam = 90 menit. Banyak pembelahan = 90 / 15 = 6 kali. Total = 10 × 2⁶ = 10 × 64 = 640 bakteri."],
    ["Nilai dari (2/3)⁻² adalah ...", ["-4/9", "4/9", "9/4", "-9/4"], 2, "(2/3)⁻² = (3/2)² = 3² / 2² = 9/4."],
    ["Hasil dari √12 × √6 adalah ...", ["3√2", "6√2", "6√3", "18√2"], 1, "√12 × √6 = √72 = √(36 × 2) = 6√2."],
    ["Massa planet Bumi sekitar 5.970.000.000.000.000.000.000.000 kg. Penulisan notasi ilmiah yang tepat adalah ...", ["5,97 × 10²³ kg", "5,97 × 10²⁴ kg", "59,7 × 10²³ kg", "0,597 × 10²⁵ kg"], 1, "Terdapat 24 digit di belakang angka 5, sehingga bentuk bakunya adalah 5,97 × 10²⁴ kg."],
    ["Hasil penyederhanaan dari (a³b⁻²c⁴) / (a⁻¹b³c²) adalah ...", ["a²b⁻⁵c²", "a⁴b⁻⁵c²", "a⁴b⁻¹c²", "a²bc²"], 1, "a³⁻⁽⁻¹⁾ b⁻²⁻³ c⁴⁻² = a⁴b⁻⁵c²."],
    ["Nilai dari 100⁰ + 10⁰ + 1⁰ + (-1)⁰ adalah ...", ["0", "2", "3", "4"], 3, "Setiap bilangan bukan nol dipangkatkan 0 hasilnya 1. Maka 1 + 1 + 1 + 1 = 4."],
    ["Bentuk sederhana dari (2√3 + √5)(2√3 - √5) adalah ...", ["7", "11", "17", "19"], 0, "Gunakan selisih kuadrat (a+b)(a-b) = a² - b²: (2√3)² - (√5)² = 12 - 5 = 7."],
    ["Hasil dari 8^(2/3) + 27^(1/3) adalah ...", ["5", "7", "9", "11"], 1, "8^(2/3) = (2³)^(2/3) = 2² = 4, dan 27^(1/3) = (3³)^(1/3) = 3. Jadi 4 + 3 = 7."],
    ["Urutan bilangan 2⁵⁵, 3³³, 5²² dari yang terkecil ke terbesar adalah ...", ["2⁵⁵, 3³³, 5²²", "5²², 3³³, 2⁵⁵", "5²², 2⁵⁵, 3³³", "3³³, 5²², 2⁵⁵"], 1, "Ubah pangkat ke FPB(55,33,22)=11: 2⁵⁵=(2⁵)¹¹=32¹¹, 3³³=(3³)¹¹=27¹¹, 5²²=(5²)¹¹=25¹¹. Urutan terkecil: 25¹¹ < 27¹¹ < 32¹¹ atau 5²², 3³³, 2⁵⁵."],
    ["Bentuk rasional dari 4 / (3 - √5) adalah ...", ["3 + √5", "3 - √5", "6 + 2√5", "12 + 4√5"], 0, "Kalikan sekawan: 4(3 + √5) / (9 - 5) = 4(3 + √5) / 4 = 3 + √5."],
    ["Hasil dari (3 × 10⁴) × (4 × 10⁻⁷) dalam bentuk baku adalah ...", ["12 × 10⁻³", "1,2 × 10⁻²", "1,2 × 10⁻³", "1,2 × 10⁻¹¹"], 1, "(3 × 4) × 10⁴⁺⁽⁻⁷⁾ = 12 × 10⁻³ = 1,2 × 10¹ × 10⁻³ = 1,2 × 10⁻²."]
  ]);

  window.BANK_SOAL_MASTER["kls8_mtk_bab1_sesi2"] = M([
    ["Arti dari -5⁴ adalah ...", ["(-5) × (-5) × (-5) × (-5)", "-(5 × 5 × 5 × 5)", "(-4) × (-4) × (-4) × (-4) × (-4)", "5 × (-4)"], 1, "Tanda negatif berada di luar pangkat karena tidak ada tanda kurung, sehingga -5⁴ = -(5 × 5 × 5 × 5) = -625."],
    ["Bentuk pangkat positif dari (x⁻³ y²) / z⁻⁴ adalah ...", ["(y² z⁴) / x³", "(x³ y²) / z⁴", "z⁴ / (x³ y²)", "(x³ z⁴) / y²"], 0, "Pangkat negatif di pembilang turun ke penyebut menjadi positif, dan di penyebut naik ke pembilang: (y² z⁴) / x³."],
    ["Nilai dari √180 - √80 adalah ...", ["√5", "2√5", "4√5", "10√5"], 1, "√180 = √(36×5) = 6√5, dan √80 = √(16×5) = 4√5. Maka 6√5 - 4√5 = 2√5."],
    ["Kecepatan cahaya di ruang hampa adalah 300.000.000 m/s. Jarak yang ditempuh cahaya dalam 1 menit dalam notasi ilmiah adalah ...", ["1,8 × 10⁹ m", "1,8 × 10¹⁰ m", "3 × 10⁸ m", "18 × 10⁹ m"], 1, "Jarak = kecepatan × waktu = (3 × 10⁸ m/s) × 60 s = 180 × 10⁸ = 1,8 × 10¹⁰ meter."],
    ["Hasil dari (4³ × 2⁴) / 8² adalah ...", ["4", "8", "16", "32"], 2, "Ubah ke basis 2: 4³ = (2²)³ = 2⁶, 8² = (2³)² = 2⁶. Maka (2⁶ × 2⁴) / 2⁶ = 2⁴ = 16."],
    ["Jika √(0,000169) = a, maka nilai a adalah ...", ["0,13", "0,013", "0,0013", "1,3"], 1, "0,000169 = 169 × 10⁻⁶, sehingga akarnya adalah √169 × 10⁻³ = 13 × 10⁻³ = 0,013."],
    ["Nilai x yang memenuhi persamaan 2^(3x - 1) = 32 adalah ...", ["1", "2", "3", "4"], 1, "32 = 2⁵, maka 3x - 1 = 5 → 3x = 6 → x = 2."],
    ["Bentuk sederhana dari (√3 + √2)² adalah ...", ["5", "5 + √6", "5 + 2√6", "6 + 2√6"], 2, "(√3 + √2)² = (√3)² + 2(√3)(√2) + (√2)² = 3 + 2√6 + 2 = 5 + 2√6."],
    ["Hasil dari 9⁻² × 3⁵ adalah ...", ["1/3", "1", "3", "9"], 2, "9⁻² = (3²)⁻² = 3⁻⁴. Maka 3⁻⁴ × 3⁵ = 3⁻¹⁺⁵ = 3¹ = 3."],
    ["Sebuah persegi memiliki panjang sisi (3 + √2) cm. Luas persegi tersebut adalah ... cm².", ["11 + 6√2", "9 + 2√2", "11 + 3√2", "7 + 6√2"], 0, "Luas = sisi² = (3 + √2)² = 9 + 6√2 + 2 = 11 + 6√2 cm²."],
    ["Bentuk rasional dari 10 / (2√5) adalah ...", ["√5", "2√5", "5√5", "√2"], 0, "(10 / 2√5) = 5 / √5 = (5√5) / 5 = √5."],
    ["Hasil dari (2,4 × 10⁻³) : (6 × 10⁻⁶) adalah ...", ["4 × 10²", "4 × 10³", "0,4 × 10³", "4 × 10⁻⁹"], 0, "(2,4 / 6) × 10⁻³⁻⁽⁻⁶⁾ = 0,4 × 10³ = 4 × 10⁻¹ × 10³ = 4 × 10²."],
    ["Jika a = 4 dan b = 9, nilai dari a^(3/2) + b^(1/2) adalah ...", ["9", "11", "13", "15"], 1, "4^(3/2) + 9^(1/2) = (2²)^(3/2) + 3 = 2³ + 3 = 8 + 3 = 11."],
    ["Bentuk sederhana dari √(48) / √(3) adalah ...", ["2", "4", "8", "16"], 1, "√(48 / 3) = √16 = 4."],
    ["Hasil dari 3⁻² + 3⁻¹ + 3⁰ adalah ...", ["13/9", "4/9", "10/9", "1/9"], 0, "1/9 + 1/3 + 1 = 1/9 + 3/9 + 9/9 = 13/9."],
    ["Diketahui 5ⁿ + 5ⁿ + 5ⁿ + 5ⁿ + 5ⁿ = 5¹⁰. Nilai n adalah ...", ["2", "5", "9", "10"], 2, "Ada 5 suku yang sama: 5 × 5ⁿ = 5¹⁰ → 5ⁿ⁺¹ = 5¹⁰ → n + 1 = 10 → n = 9."],
    ["Bentuk baku dari 0,000000708 adalah ...", ["7,08 × 10⁻⁷", "7,08 × 10⁻⁸", "70,8 × 10⁻⁸", "7,8 × 10⁻⁷"], 0, "Koma bergeser 7 tempat ke kanan menjadi 7,08 × 10⁻⁷."],
    ["Hasil dari 2√27 × √3 adalah ...", ["6", "9", "18", "54"], 2, "2√27 × √3 = 2√81 = 2 × 9 = 18."],
    ["Nilai dari ((-2)³)² adalah ...", ["-64", "-12", "12", "64"], 3, "((-2)³)² = (-8)² = 64 (atau (-2)⁶ = 64)."],
    ["Rasionalkan penyebut dari (√3) / (√5 + √2): ...", ["(√15 - √6) / 3", "(√15 + √6) / 3", "(√15 - √6) / 7", "√15 - √6"], 0, "Kalikan (√5 - √2)/(√5 - √2): √3(√5 - √2) / (5 - 2) = (√15 - √6) / 3."]
  ]);

  window.BANK_SOAL_MASTER["kls8_mtk_bab1_sesi3"] = M([
    ["Bentuk bilangan berpangkat dari 1 / 125 dengan basis 5 adalah ...", ["5³", "5⁻³", "-5³", "5⁻¹/³"], 1, "125 = 5³, sehingga 1 / 125 = 1 / 5³ = 5⁻³."],
    ["Hasil dari (3a²b)³ adalah ...", ["3a⁶b³", "9a⁵b⁴", "27a⁶b³", "27a⁵b⁴"], 2, "3³ × (a²)³ × b³ = 27a⁶b³."],
    ["Nilai dari √50 + √32 - √18 adalah ...", ["4√2", "6√2", "8√2", "12√2"], 1, "5√2 + 4√2 - 3√2 = 6√2."],
    ["Luas sebuah pulau adalah 4,5 × 10⁵ km². Jika ditulis dalam bentuk bilangan biasa adalah ... km².", ["45.000", "450.000", "4.500.000", "45.000.000"], 1, "4,5 × 100.000 = 450.000 km²."],
    ["Jika (1/4)^(x - 2) = 16, maka nilai x adalah ...", ["-4", "0", "2", "4"], 1, "(2⁻²)^(x - 2) = 2⁴ → -2x + 4 = 4 → -2x = 0 → x = 0."],
    ["Hasil dari 16^(3/4) × 32^(-2/5) adalah ...", ["1", "2", "4", "8"], 1, "(2⁴)^(3/4) × (2⁵)^(-2/5) = 2³ × 2⁻² = 2¹ = 2."],
    ["Bentuk sederhana dari (√7 - √3)(√7 + √3) adalah ...", ["4", "10", "40", "4 - 2√21"], 0, "(√7)² - (√3)² = 7 - 3 = 4."],
    ["Sebuah kubus memiliki panjang rusuk 2√3 cm. Volume kubus tersebut adalah ... cm³.", ["6√3", "8√3", "12√3", "24√3"], 3, "Volume = s³ = (2√3)³ = 2³ × (√3)³ = 8 × 3√3 = 24√3 cm³."],
    ["Hasil dari (5⁻³ × 5⁶) / 5² adalah ...", ["1", "5", "25", "125"], 1, "5⁻³⁺⁶⁻² = 5¹ = 5."],
    ["Bentuk rasional dari 12 / (√7 + 1) adalah ...", ["2√7 - 2", "2√7 + 2", "12√7 - 12", "√7 - 1"], 0, "12(√7 - 1) / (7 - 1) = 12(√7 - 1) / 6 = 2(√7 - 1) = 2√7 - 2."],
    ["Jumlah penduduk suatu negara adalah 2,75 × 10⁸ jiwa, dan luas wilayahnya 5 × 10⁶ km². Kepadatan penduduk negara tersebut adalah ... jiwa/km².", ["5,5", "55", "550", "0,55"], 1, "(2,75 × 10⁸) / (5 × 10⁶) = 0,55 × 10² = 55 jiwa/km²."],
    ["Nilai dari (-1)¹⁰¹ + (-1)¹⁰² + 0¹⁰³ adalah ...", ["-1", "0", "1", "2"], 1, "(-1) pangkat ganjil = -1, (-1) pangkat genap = 1, 0 pangkat positif = 0. Maka -1 + 1 + 0 = 0."],
    ["Bentuk sederhana dari √(7 + 2√10) adalah ...", ["√5 + √2", "√5 - √2", "√7 + √10", "√10 + √2"], 0, "Cari dua bilangan yang jumlahnya 7 dan hasil kalinya 10, yaitu 5 dan 2. Jadi √5 + √2."],
    ["Hasil dari (2x⁻²y³)⁻² adalah ...", ["x⁴ / (4y⁶)", "4x⁴ / y⁶", "-4x⁴ / y⁶", "x⁻⁴y⁻⁶ / 4"], 0, "2⁻² x⁴ y⁻⁶ = x⁴ / (4y⁶)."],
    ["Panjang diagonal sebuah persegi dengan luas 18 cm² adalah ... cm.", ["3", "3√2", "6", "6√2"], 2, "Sisi s = √18 = 3√2 cm. Diagonal = s√2 = 3√2 × √2 = 6 cm."],
    ["Jika 2ᵃ = 8 dan 3ᵇ = 81, maka nilai dari aᵇ adalah ...", ["12", "64", "81", "256"], 2, "2ᵃ = 2³ → a = 3; 3ᵇ = 3⁴ → b = 4. Maka aᵇ = 3⁴ = 81."],
    ["Hasil penjumlahan bentuk baku (4,2 × 10⁵) + (3,8 × 10⁴) adalah ...", ["4,58 × 10⁵", "8,0 × 10⁵", "8,0 × 10⁹", "4,58 × 10⁴"], 0, "Samakan pangkat: 4,2 × 10⁵ + 0,38 × 10⁵ = 4,58 × 10⁵."],
    ["Nilai dari √(20) × √(45) adalah ...", ["15", "25", "30", "45"], 2, "√20 × √45 = √900 = 30 (atau 2√5 × 3√5 = 6 × 5 = 30)."],
    ["Banyak angka nol pada hasil bilangan 10⁸ : 10³ adalah ...", ["3", "5", "8", "11"], 1, "10⁸ : 10³ = 10⁵ = 100.000, memiliki 5 angka nol."],
    ["Diketahui p = √3 + 1 dan q = √3 - 1. Nilai dari p² + q² adalah ...", ["4", "6", "8", "10"], 2, "p² = 3 + 2√3 + 1 = 4 + 2√3; q² = 3 - 2√3 + 1 = 4 - 2√3. Jadi p² + q² = 8."]
  ]);

  // ==========================================================================
  // BAB 2: TEOREMA PYTHAGORAS
  // ==========================================================================
  window.BANK_SOAL_MASTER["kls8_mtk_bab2_sesi1"] = M([
    ["Pada segitiga ABC yang siku-siku di titik B, berlaku hubungan Teorema Pythagoras yaitu ...", ["AB² = AC² + BC²", "BC² = AB² + AC²", "AC² = AB² + BC²", "AC² = AB² - BC²"], 2, "Karena siku-siku di B, maka sisi miring (hipotenusa) adalah AC di depan sudut B, sehingga AC² = AB² + BC²."],
    ["Panjang hipotenusa sebuah segitiga siku-siku dengan panjang sisi siku-sikunya 9 cm dan 12 cm adalah ... cm.", ["13", "15", "17", "21"], 1, "c = √(9² + 12²) = √(81 + 144) = √225 = 15 cm."],
    ["Kelompok tiga bilangan berikut yang merupakan Tripel Pythagoras adalah ...", ["6, 8, 12", "7, 24, 25", "8, 15, 19", "9, 12, 16"], 1, "7² + 24² = 49 + 576 = 625 = 25². Jadi 7, 24, 25 adalah Tripel Pythagoras."],
    ["Sebuah segitiga memiliki panjang sisi 6 cm, 8 cm, dan 11 cm. Jenis segitiga tersebut adalah ...", ["Segitiga siku-siku", "Segitiga lancip", "Segitiga tumpul", "Segitiga sama kaki"], 2, "c² = 11² = 121, sedangkan a² + b² = 6² + 8² = 36 + 64 = 100. Karena c² > a² + b², segitiga tersebut tumpul."],
    ["Sebuah tangga sepanjang 5 meter bersandar pada dinding vertikal. Jika jarak ujung bawah tangga ke dinding adalah 3 meter, tinggi dinding yang dicapai tangga adalah ... meter.", ["2", "3,5", "4", "4,5"], 2, "t = √(5² - 3²) = √(25 - 9) = √16 = 4 meter."],
    ["Pada segitiga siku-siku sama kaki dengan panjang sisi siku-siku 8 cm, panjang sisi miringnya adalah ... cm.", ["8", "8√2", "8√3", "16"], 1, "Perbandingan sisi segitiga 45°-45°-90° adalah 1 : 1 : √2. Jika sisi siku-siku 8 cm, sisi miring = 8√2 cm."],
    ["Jarak antara titik A(-2, 3) dan titik B(4, -5) pada bidang koordinat Kartesius adalah ... satuan.", ["6", "8", "10", "14"], 2, "d = √((4 - (-2))² + (-5 - 3)²) = √(6² + (-8)²) = √(36 + 64) = √100 = 10 satuan."],
    ["Panjang diagonal bidang sebuah kubus yang memiliki panjang rusuk 10 cm adalah ... cm.", ["10", "10√2", "10√3", "20"], 1, "Diagonal bidang kubus = √(10² + 10²) = √200 = 10√2 cm."],
    ["Sebuah kapal berlayar ke arah utara sejauh 24 km, kemudian berbelok ke arah barat sejauh 10 km. Jarak kapal sekarang dari titik keberangkatan adalah ... km.", ["14", "26", "30", "34"], 1, "Arah utara dan barat membentuk sudut 90°. Jarak = √(24² + 10²) = √(576 + 100) = √676 = 26 km."],
    ["Pada segitiga PQR siku-siku di Q, sudut P = 30° dan panjang PR = 16 cm. Panjang sisi QR adalah ... cm.", ["8", "8√2", "8√3", "16√3"], 0, "Sisi QR berada di depan sudut 30°. Perbandingan sisi depan 30° : miring = 1 : 2. Maka QR = 1/2 × 16 = 8 cm."],
    ["Keliling sebuah belah ketupat yang panjang diagonal-diagonalnya 12 cm dan 16 cm adalah ... cm.", ["20", "28", "40", "56"], 2, "Setengah diagonalnya 6 cm dan 8 cm. Sisi belah ketupat = √(6² + 8²) = 10 cm. Keliling = 4 × 10 = 40 cm."],
    ["Jika 3x, 4x, dan 25 merupakan Tripel Pythagoras dengan 25 sebagai bilangan terbesar, maka nilai x adalah ...", ["3", "4", "5", "6"], 2, "(3x)² + (4x)² = 25² → 9x² + 16x² = 625 → 25x² = 625 → x² = 25 → x = 5."],
    ["Sebuah persegi panjang berukuran 15 cm × 8 cm. Panjang diagonal persegi panjang tersebut adalah ... cm.", ["17", "19", "21", "23"], 0, "d = √(15² + 8²) = √(225 + 64) = √289 = 17 cm."],
    ["Segitiga dengan panjang sisi 7 cm, 8 cm, dan 9 cm termasuk jenis segitiga ...", ["Siku-siku", "Lancip", "Tumpul", "Sama sisi"], 1, "c² = 9² = 81, dan a² + b² = 7² + 8² = 49 + 64 = 113. Karena c² < a² + b², segitiga tersebut lancip."],
    ["Panjang diagonal ruang sebuah balok yang berukuran 12 cm × 9 cm × 8 cm adalah ... cm.", ["15", "17", "20", "29"], 1, "d_ruang = √(12² + 9² + 8²) = √(144 + 81 + 64) = √289 = 17 cm."],
    ["Sebuah layang-layang ABCD memiliki diagonal AC = 24 cm dan BD = 21 cm berpotongan tegak lurus di O. Jika AO = 12 cm dan BO = 16 cm, panjang sisi AD adalah ... cm.", ["13", "15", "20", "25"], 0, "OD = BD - BO = 21 - 16 = 5 cm. Pada segitiga AOD siku-siku di O: AD = √(12² + 5²) = √(144 + 25) = 13 cm."],
    ["Tinggi sebuah segitiga sama sisi yang panjang sisinya 12 cm adalah ... cm.", ["6", "6√2", "6√3", "12√3"], 2, "Garis tinggi membagi alas menjadi 6 cm dan membentuk sudut 60°. t = √(12² - 6²) = √(144 - 36) = √108 = 6√3 cm."],
    ["Dua tiang listrik berdiri tegak berjarak 12 meter satu sama lain. Jika tinggi tiang pertama 15 meter dan tiang kedua 20 meter, panjang kawat penghubung kedua ujung atas tiang adalah ... meter.", ["13", "15", "17", "25"], 0, "Selisih tinggi = 20 - 15 = 5 m, jarak mendatar = 12 m. Panjang kawat = √(12² + 5²) = √169 = 13 meter."],
    ["Diketahui segitiga KLM dengan sudut K = 45°, sudut L = 90°, dan panjang KM = 10√2 cm. Luas segitiga KLM adalah ... cm².", ["25", "50", "50√2", "100"], 1, "Karena sudut K = 45° dan L = 90°, maka sudut M = 45° (siku-siku sama kaki). Sisi KL = LM = 10 cm. Luas = 1/2 × 10 × 10 = 50 cm²."],
    ["Manakah di antara kelompok sisi berikut yang BUKAN merupakan segitiga siku-siku?", ["5, 12, 13", "9, 40, 41", "10, 24, 26", "11, 15, 20"], 3, "11² + 15² = 121 + 225 = 346 ≠ 20² (400), sehingga bukan segitiga siku-siku."]
  ]);

  window.BANK_SOAL_MASTER["kls8_mtk_bab2_sesi2"] = M([
    ["Suatu segitiga siku-siku memiliki panjang hipotenusa 26 cm dan salah satu sisi siku-sikunya 24 cm. Panjang sisi siku-siku yang lain adalah ... cm.", ["8", "10", "12", "14"], 1, "b = √(26² - 24²) = √(676 - 576) = √100 = 10 cm."],
    ["Jika a, 35, 37 adalah Tripel Pythagoras dengan 37 sebagai sisi terpanjang, maka nilai a adalah ...", ["10", "12", "15", "20"], 1, "a = √(37² - 35²) = √(1369 - 1225) = √144 = 12."],
    ["Sebuah trapesium sama kaki memiliki panjang sisi sejajar 10 cm dan 22 cm. Jika panjang kaki trapesium adalah 10 cm, maka tinggi trapesium tersebut adalah ... cm.", ["6", "8", "10", "12"], 1, "Alas segitiga siku-siku di pinggir = (22 - 10) / 2 = 6 cm. Tinggi = √(10² - 6²) = √64 = 8 cm."],
    ["Pada segitiga ABC siku-siku di B, besar sudut C = 60° dan panjang BC = 7 cm. Panjang sisi AB adalah ... cm.", ["7", "7√2", "7√3", "14"], 2, "Perbandingan sisi di depan 30° (BC) : depan 60° (AB) : miring (AC) = 1 : √3 : 2. Karena BC = 7 cm, maka AB = 7√3 cm."],
    ["Panjang garis singgung persekutuan luar dua lingkaran adalah 24 cm. Jika jarak kedua pusat lingkaran 25 cm dan jari-jari lingkaran besar 12 cm, jari-jari lingkaran kecil adalah ... cm.", ["3", "5", "7", "9"], 1, "R - r = √(25² - 24²) = √49 = 7 cm. Karena R = 12 cm, maka r = 12 - 7 = 5 cm."],
    ["Titik P(1, -2) dan Q(9, 13) terletak pada bidang Kartesius. Panjang ruas garis PQ adalah ... satuan.", ["15", "17", "19", "23"], 1, "PQ = √((9 - 1)² + (13 - (-2))²) = √(8² + 15²) = √(64 + 225) = √289 = 17 satuan."],
    ["Sebuah taman berbentuk segitiga siku-siku dengan panjang sisi miring 25 m dan salah satu sisi penyikunya 15 m. Luas taman tersebut adalah ... m².", ["150", "187,5", "250", "300"], 0, "Sisi penyiku lainnya = √(25² - 15²) = √400 = 20 m. Luas = 1/2 × 15 × 20 = 150 m²."],
    ["Panjang diagonal ruang sebuah kubus yang memiliki panjang rusuk 6 cm adalah ... cm.", ["6√2", "6√3", "12", "18"], 1, "Diagonal ruang kubus = s√3 = 6√3 cm."],
    ["Seorang anak menaikkan layang-layang dengan panjang benang 100 meter. Jika jarak anak di tanah dengan titik tepat di bawah layang-layang adalah 60 meter (benang dianggap lurus), ketinggian layang-layang adalah ... meter.", ["40", "70", "80", "90"], 2, "t = √(100² - 60²) = √(10.000 - 3.600) = √6.400 = 80 meter."],
    ["Pernyataan berikut yang benar untuk segitiga ABC dengan sisi a, b, c dan sudut C tumpul adalah ...", ["c² = a² + b²", "c² < a² + b²", "c² > a² + b²", "a² > b² + c²"], 2, "Pada segitiga tumpul dengan sisi terpanjang c di depan sudut tumpul C, berlaku c² > a² + b²."],
    ["Sebuah persegi memiliki panjang diagonal 14√2 cm. Keliling persegi tersebut adalah ... cm.", ["28", "42", "56", "196"], 2, "Diagonal = s√2 = 14√2 → s = 14 cm. Keliling = 4 × 14 = 56 cm."],
    ["Dua buah pesawat terbang meninggalkan bandara yang sama. Pesawat A terbang ke timur dengan kecepatan 300 km/jam dan pesawat B ke selatan dengan kecepatan 400 km/jam. Jarak kedua pesawat setelah 2 jam adalah ... km.", ["500", "700", "1.000", "1.400"], 2, "Jarak A = 600 km, jarak B = 800 km. Jarak keduanya = √(600² + 800²) = 1.000 km."],
    ["Pada segitiga DEF siku-siku di E, sudut D = 30° dan panjang EF = 5√3 cm. Panjang hipotenusa DF adalah ... cm.", ["10", "10√3", "15", "15√3"], 1, "EF di depan sudut 30°, sehingga hipotenusa DF = 2 × EF = 2 × 5√3 = 10√3 cm."],
    ["Sebuah tangga yang panjangnya 13 meter bersandar pada tembok. Jarak ujung bawah tangga ke tembok adalah 5 meter. Jika ujung bawah tangga digeser menjauhi tembok sejauh 7 meter, maka ujung atas tangga bergeser turun sejauh ... meter.", ["5", "7", "8", "12"], 1, "Tinggi awal = √(13² - 5²) = 12 m. Jarak baru = 5 + 7 = 12 m, tinggi baru = √(13² - 12²) = 5 m. Pergeseran turun = 12 - 5 = 7 meter."],
    ["Bilangan berikut yang merupakan Tripel Pythagoras kelipatan dari (3, 4, 5) adalah ...", ["12, 16, 20", "9, 12, 18", "15, 20, 30", "18, 24, 35"], 0, "3×4=12, 4×4=16, 5×4=20. Jadi 12, 16, 20 adalah Tripel Pythagoras."],
    ["Luas sebuah belah ketupat adalah 96 cm². Jika panjang salah satu diagonalnya 16 cm, maka panjang sisi belah ketupat tersebut adalah ... cm.", ["8", "10", "12", "14"], 1, "Luas = 1/2 × d1 × d2 → 96 = 1/2 × 16 × d2 → d2 = 12 cm. Setengah diagonalnya 8 cm dan 6 cm, sehingga sisi = √(8² + 6²) = 10 cm."],
    ["Segitiga ABC memiliki koordinat titik A(1, 1), B(5, 1), dan C(5, 4). Panjang sisi AC adalah ... satuan.", ["3", "4", "5", "7"], 2, "AB = 5 - 1 = 4 satuan (mendatar), BC = 4 - 1 = 3 satuan (tegak). AC = √(4² + 3²) = 5 satuan."],
    ["Sebuah balok berukuran panjang 16 cm, lebar 12 cm, dan tinggi 15 cm. Panjang diagonal bidang alasnya adalah ... cm.", ["18", "20", "21", "25"], 1, "Diagonal bidang alas = √(p² + l²) = √(16² + 12²) = √(256 + 144) = √400 = 20 cm."],
    ["Panjang sisi miring segitiga siku-siku adalah (x + 2) cm, sedangkan dua sisi lainnya x cm dan (x - 2) cm. Nilai x adalah ...", ["6", "8", "10", "12"], 1, "(x - 2)² + x² = (x + 2)² → x² - 4x + 4 + x² = x² + 4x + 4 → x² - 8x = 0 → x = 8."],
    ["Segitiga dengan ukuran sisi 8 cm, 15 cm, dan 16 cm merupakan segitiga ...", ["Lancip", "Siku-siku", "Tumpul", "Sama kaki"], 0, "16² = 256, dan 8² + 15² = 64 + 225 = 289. Karena 256 < 289, segitiga tersebut lancip."]
  ]);

  window.BANK_SOAL_MASTER["kls8_mtk_bab2_sesi3"] = M([
    ["Pada segitiga XYZ yang siku-siku di Z, berlaku rumus ...", ["x² = y² + z²", "y² = x² + z²", "z² = x² + y²", "z² = x² - y²"], 2, "Sisi di depan sudut siku-siku Z adalah sisi z (hipotenusa), maka z² = x² + y²."],
    ["Sebuah segitiga siku-siku memiliki panjang sisi miring √50 cm. Jika panjang salah satu sisi penyikunya 5 cm, panjang sisi penyiku lainnya adalah ... cm.", ["3", "4", "5", "5√2"], 2, "b = √((√50)² - 5²) = √(50 - 25) = √25 = 5 cm."],
    ["Keliling segitiga sama kaki adalah 36 cm. Jika panjang alasnya 10 cm, maka tinggi segitiga tersebut adalah ... cm.", ["10", "12", "13", "15"], 1, "Panjang masing-masing kaki = (36 - 10) / 2 = 13 cm. Setengah alas = 5 cm. Tinggi = √(13² - 5²) = 12 cm."],
    ["Pada segitiga ABC siku-siku di A, sudut B = 45° dan panjang BC = 18 cm. Panjang sisi AB adalah ... cm.", ["9", "9√2", "9√3", "18√2"], 1, "Perbandingan sisi 45°-45°-90° adalah 1 : 1 : √2. AB = 18 / √2 = 9√2 cm."],
    ["Jarak titik K(-3, -4) dari titik pangkal koordinat O(0, 0) adalah ... satuan.", ["3", "4", "5", "7"], 2, "OK = √((-3 - 0)² + (-4 - 0)²) = √(9 + 16) = √25 = 5 satuan."],
    ["Sebuah kolam renang berbentuk persegi panjang dengan panjang 24 m dan lebar 7 m. Jika seseorang berenang lurus menyilang dari satu sudut ke sudut di seberangnya, jarak yang ditempuh adalah ... m.", ["25", "28", "31", "35"], 0, "Jarak diagonal = √(24² + 7²) = √(576 + 49) = √625 = 25 meter."],
    ["Manakah pasangan bilangan berikut yang membentuk segitiga tumpul?", ["5, 12, 13", "6, 8, 9", "7, 9, 12", "8, 15, 17"], 2, "Pada 7, 9, 12: 12² = 144, sedangkan 7² + 9² = 49 + 81 = 130. Karena 144 > 130, membentuk segitiga tumpul."],
    ["Sebuah limas segi empat beraturan memiliki alas berbentuk persegi dengan panjang sisi 12 cm dan tinggi limas 8 cm. Panjang tinggi sisi tegak (apotema) limas tersebut adalah ... cm.", ["6", "8", "10", "14"], 2, "Setengah sisi alas = 6 cm, tinggi limas = 8 cm. Tinggi sisi tegak = √(6² + 8²) = 10 cm."],
    ["Pada segitiga PQR siku-siku di Q, sudut R = 60° dan panjang PR = 20 cm. Panjang sisi QR adalah ... cm.", ["10", "10√2", "10√3", "20√3"], 0, "Sudut P = 180° - 90° - 60° = 30°. Sisi QR di depan sudut 30°, maka QR = 1/2 × PR = 1/2 × 20 = 10 cm."],
    ["Sebuah bidang diagonal kubus memiliki luas 36√2 cm². Panjang rusuk kubus tersebut adalah ... cm.", ["4", "6", "8", "9"], 1, "Luas bidang diagonal = s × s√2 = s²√2 = 36√2 → s² = 36 → s = 6 cm."],
    ["Sebuah mobil melaju ke arah timur sejauh 45 km, lalu ke selatan sejauh 24 km, dan berbelok lagi ke timur sejauh 25 km. Jarak terdekat mobil dari posisi awal adalah ... km.", ["70", "74", "80", "94"], 1, "Total ke timur = 45 + 25 = 70 km, ke selatan = 24 km. Jarak = √(70² + 24²) = √(4900 + 576) = √5476 = 74 km."],
    ["Jika (p² - q²), 2pq, dan (p² + q²) adalah rumus pembentuk Tripel Pythagoras untuk p = 4 dan q = 1, maka Tripel Pythagoras yang dihasilkan adalah ...", ["15, 8, 17", "16, 8, 18", "12, 16, 20", "7, 24, 25"], 0, "p² - q² = 16 - 1 = 15; 2pq = 2(4)(1) = 8; p² + q² = 16 + 1 = 17. Tripelnya adalah 15, 8, 17."],
    ["Sebuah trapesium siku-siku ABCD dengan AB sejajar DC, sudut A = 90°, panjang AB = 17 cm, DC = 9 cm, dan tinggi AD = 15 cm. Panjang sisi miring BC adalah ... cm.", ["16", "17", "19", "20"], 1, "Selisih alas = 17 - 9 = 8 cm, tinggi = 15 cm. BC = √(8² + 15²) = √(64 + 225) = √289 = 17 cm."],
    ["Panjang garis singgung persekutuan dalam dua lingkaran adalah 15 cm. Jika jari-jari kedua lingkaran masing-masing 5 cm dan 3 cm, jarak pusat kedua lingkaran adalah ... cm.", ["17", "19", "21", "23"], 0, "p = √(d² + (R + r)²) = √(15² + (5 + 3)²) = √(225 + 64) = √289 = 17 cm."],
    ["Luas segitiga siku-siku yang panjang hipotenusanya 13 cm dan salah satu sisi siku-sikunya 5 cm adalah ... cm².", ["30", "32,5", "60", "65"], 0, "Sisi siku-siku lain = √(13² - 5²) = 12 cm. Luas = 1/2 × 5 × 12 = 30 cm²."],
    ["Sebuah kerucut memiliki jari-jari alas 7 cm dan tinggi 24 cm. Panjang garis pelukis (s) kerucut tersebut adalah ... cm.", ["25", "26", "30", "31"], 0, "s = √(r² + t²) = √(7² + 24²) = √(49 + 576) = √625 = 25 cm."],
    ["Diketahui titik A(2, 5) dan B(x, 1). Jika jarak AB = 5 satuan dan x > 2, maka nilai x adalah ...", ["3", "4", "5", "6"], 2, "(x - 2)² + (1 - 5)² = 5² → (x - 2)² + 16 = 25 → (x - 2)² = 9 → x - 2 = 3 → x = 5."],
    ["Perbandingan panjang dan lebar sebuah persegi panjang adalah 4 : 3. Jika panjang diagonalnya 35 cm, maka keliling persegi panjang tersebut adalah ... cm.", ["49", "70", "98", "140"], 2, "Misal p = 4x, l = 3x, maka diagonal = 5x = 35 → x = 7. Jadi p = 28 cm, l = 21 cm. Keliling = 2(28 + 21) = 98 cm."],
    ["Pada segitiga ABC siku-siku di B, AD adalah garis bagi dengan D pada BC. Jika AB = 12 cm dan AC = 15 cm, panjang BC adalah ... cm.", ["7", "9", "11", "13"], 1, "BC = √(AC² - AB²) = √(15² - 12²) = √(225 - 144) = √81 = 9 cm."],
    ["Sebuah papan kayu berbentuk segitiga memiliki sisi 9 cm, 40 cm, dan 41 cm. Besar sudut terbesar pada papan kayu tersebut adalah ...", ["60°", "90°", "120°", "135°"], 1, "Karena 9² + 40² = 81 + 1600 = 1681 = 41², segitiga tersebut siku-siku sehingga sudut terbesarnya 90°."]
  ]);

  // ==========================================================================
  // BAB 3: PERSAMAAN LINIER DAN PERTIDAKSAMAAN LINIER SATU VARIABEL
  // ==========================================================================
  window.BANK_SOAL_MASTER["kls8_mtk_bab3_sesi1"] = M([
    ["Kalimat matematika berikut yang merupakan persamaan linier satu variabel (PLSV) adalah ...", ["2x + 3y = 10", "x² - 4 = 0", "3x - 7 = 14", "4x + 5 > 13"], 2, "PLSV memiliki tanda sama dengan (=), satu jenis variabel, dan pangkat tertinggi variabelnya 1. Yang memenuhi adalah 3x - 7 = 14."],
    ["Penyelesaian dari persamaan 4x - 9 = 2x + 7 adalah ...", ["x = -1", "x = 1", "x = 7", "x = 8"], 3, "4x - 2x = 7 + 9 → 2x = 16 → x = 8."],
    ["Himpunan penyelesaian dari pertidaksamaan 3x + 5 ≤ 2x - 3 untuk x bilangan bulat adalah ...", ["{..., -10, -9, -8}", "{-8, -7, -6, ...}", "{..., -4, -3, -2}", "{-2, -1, 0, ...}"], 0, "3x - 2x ≤ -3 - 5 → x ≤ -8. Untuk bilangan bulat, HP = {..., -10, -9, -8}."],
    ["Nilai x yang memenuhi persamaan 3(2x - 4) = 2(x + 6) adalah ...", ["x = 4", "x = 5", "x = 6", "x = 8"], 2, "6x - 12 = 2x + 12 → 6x - 2x = 12 + 12 → 4x = 24 → x = 6."],
    ["Penyelesaian dari pertidaksamaan -4x + 7 > 23 adalah ...", ["x > -4", "x < -4", "x > 4", "x < 4"], 1, "-4x > 23 - 7 → -4x > 16. Dibagi bilangan negatif (-4) tanda pertidaksamaan berbalik arah: x < -4."],
    ["Jumlah tiga bilangan genap berurutan adalah 90. Bilangan terbesar dari ketiga bilangan tersebut adalah ...", ["28", "30", "32", "34"], 2, "Misal bilangan: n + (n + 2) + (n + 4) = 90 → 3n + 6 = 90 → 3n = 84 → n = 28. Bilangan terbesar = 28 + 4 = 32."],
    ["Nilai x yang memenuhi persamaan (2x - 1) / 3 = (x + 4) / 2 adalah ...", ["x = 10", "x = 12", "x = 14", "x = 16"], 2, "Kali silang: 2(2x - 1) = 3(x + 4) → 4x - 2 = 3x + 12 → x = 14."],
    ["Umur Budi 5 tahun lebih tua dari umur Ani. Jika jumlah umur mereka berdua adalah 31 tahun, maka umur Ani adalah ... tahun.", ["12", "13", "15", "18"], 1, "Misal umur Ani = x, Budi = x + 5. Maka x + (x + 5) = 31 → 2x = 26 → x = 13 tahun."],
    ["Penyelesaian dari pertidaksamaan 5(x - 2) ≥ 3x + 4 adalah ...", ["x ≥ 3", "x ≤ 3", "x ≥ 7", "x ≤ 7"], 2, "5x - 10 ≥ 3x + 4 → 5x - 3x ≥ 4 + 10 → 2x ≥ 14 → x ≥ 7."],
    ["Keliling sebuah persegi panjang adalah 64 cm. Jika panjangnya (3x + 2) cm dan lebarnya (2x - 5) cm, maka panjang persegi panjang tersebut adalah ... cm.", ["11", "21", "23", "25"], 2, "2((3x + 2) + (2x - 5)) = 64 → 5x - 3 = 32 → 5x = 35 → x = 7. Panjang = 3(7) + 2 = 23 cm."],
    ["Agar kalimat terbuka '2p - 7 = 15' bernilai benar, maka nilai p harus diganti dengan ...", ["4", "8", "11", "22"], 2, "2p = 15 + 7 → 2p = 22 → p = 11."],
    ["Himpunan penyelesaian dari 2x - 3 < 7 dengan x bilangan asli adalah ...", ["{1, 2, 3, 4}", "{1, 2, 3, 4, 5}", "{0, 1, 2, 3, 4}", "{5, 6, 7, ...}"], 0, "2x < 10 → x < 5. Bilangan asli kurang dari 5 adalah {1, 2, 3, 4}."],
    ["Jika x adalah penyelesaian dari 1/2 x + 3 = 1/3 x + 5, maka nilai dari x + 4 adalah ...", ["12", "14", "16", "18"], 2, "Kalikan 6: 3x + 18 = 2x + 30 → x = 12. Maka nilai x + 4 = 12 + 4 = 16."],
    ["Sebuah mobil bak terbuka memiliki daya angkut maksimal 1.200 kg. Jika berat sopir dan kernet 140 kg dan mobil mengangkut beberapa kotak barang yang masing-masing beratnya 40 kg, model pertidaksamaan yang tepat adalah ...", ["40x + 140 ≤ 1.200", "40x + 140 < 1.200", "40x + 140 ≥ 1.200", "140x + 40 ≤ 1.200"], 0, "Daya angkut maksimal berarti total beban tidak boleh melebihi 1.200 kg (≤ 1.200), sehingga 40x + 140 ≤ 1.200."],
    ["Nilai y yang memenuhi 7 - 2(3y - 1) = 3(1 - y) adalah ...", ["y = -2", "y = 2", "y = 3", "y = 4"], 1, "7 - 6y + 2 = 3 - 3y → 9 - 6y = 3 - 3y → 9 - 3 = 6y - 3y → 6 = 3y → y = 2."],
    ["Penyelesaian dari pertidaksamaan (x + 3) / 2 > (2x - 1) / 3 adalah ...", ["x < 11", "x > 11", "x < -11", "x > -11"], 0, "Kalikan 6: 3(x + 3) > 2(2x - 1) → 3x + 9 > 4x - 2 → 9 + 2 > 4x - 3x → 11 > x atau x < 11."],
    ["Harga 4 buku tulis sama dengan harga 3 pensil. Jika harga 2 buku tulis dan 3 pensil adalah Rp18.000,00, maka harga 1 buku tulis adalah ...", ["Rp2.500,00", "Rp3.000,00", "Rp3.500,00", "Rp4.000,00"], 1, "Substitusi 3 pensil = 4 buku: 2 buku + 4 buku = 18.000 → 6 buku = 18.000 → 1 buku = Rp3.000,00."],
    ["Bentuk pertidaksamaan yang menyatakan 'suatu bilangan x dikalikan 5 kemudian dikurangi 3 hasilnya tidak kurang dari 27' adalah ...", ["5x - 3 < 27", "5x - 3 ≤ 27", "5x - 3 > 27", "5x - 3 ≥ 27"], 3, "Istilah 'tidak kurang dari' berarti lebih dari atau sama dengan (≥), sehingga 5x - 3 ≥ 27."],
    ["Jika 5x - 8 = 3x + 12, maka nilai dari 2x - 5 adalah ...", ["10", "15", "20", "25"], 1, "5x - 3x = 12 + 8 → 2x = 20 → x = 10. Maka 2x - 5 = 2(10) - 5 = 15."],
    ["Sebuah segitiga memiliki panjang sisi (x + 2) cm, (2x - 1) cm, dan (3x - 4) cm. Jika keliling segitiga tersebut tidak lebih dari 33 cm, batas nilai x yang memenuhi adalah ...", ["x ≤ 5", "x ≤ 6", "x < 6", "x ≥ 6"], 1, "(x + 2) + (2x - 1) + (3x - 4) ≤ 33 → 6x - 3 ≤ 33 → 6x ≤ 36 → x ≤ 6."]
  ]);

  window.BANK_SOAL_MASTER["kls8_mtk_bab3_sesi2"] = M([
    ["Di bawah ini yang merupakan kalimat tertutup bernilai salah adalah ...", ["Ibu kota Provinsi Jawa Timur adalah Surabaya", "Jumlah sudut dalam segitiga adalah 180°", "15 adalah bilangan prima", "x + 7 = 12"], 2, "15 adalah bilangan komposit (habis dibagi 3 dan 5), sehingga pernyataan '15 adalah bilangan prima' adalah kalimat tertutup bernilai salah."],
    ["Penyelesaian dari persamaan 8 - 3x = 23 adalah ...", ["x = -5", "x = 5", "x = -15", "x = 15"], 0, "-3x = 23 - 8 → -3x = 15 → x = -5."],
    ["Himpunan penyelesaian dari -3x - 4 ≥ 2x + 11 untuk x bilangan bulat adalah ...", ["{-3, -2, -1, ...}", "{..., -5, -4, -3}", "{3, 4, 5, ...}", "{..., 1, 2, 3}"], 1, "-3x - 2x ≥ 11 + 4 → -5x ≥ 15 → x ≤ -3. Jadi HP = {..., -5, -4, -3}."],
    ["Nilai k yang memenuhi persamaan 4(k - 3) + 2 = 2(k + 5) adalah ...", ["k = 8", "k = 10", "k = 12", "k = 14"], 1, "4k - 12 + 2 = 2k + 10 → 4k - 10 = 2k + 10 → 2k = 20 → k = 10."],
    ["Jumlah tiga bilangan ganjil berurutan adalah 63. Selisih bilangan terbesar dan terkecil adalah ...", ["2", "4", "6", "8"], 1, "Tiga bilangan ganjil berurutan selalu berselisih 2 antar bilangan, sehingga selisih terbesar dan terkecil adalah 4 (dapat dicek: 19, 21, 23 → 23 - 19 = 4)."],
    ["Penyelesaian dari (3x + 2) / 4 - (x - 1) / 2 = 2 adalah ...", ["x = 4", "x = 5", "x = 6", "x = 8"], 0, "Kalikan 4: (3x + 2) - 2(x - 1) = 8 → 3x + 2 - 2x + 2 = 8 → x + 4 = 8 → x = 4."],
    ["Sebuah persegi panjang memiliki panjang (2x + 5) cm dan lebar 8 cm. Jika luasnya kurang dari 136 cm², maka nilai x yang memenuhi adalah ...", ["x < 6", "x > 6", "x ≤ 6", "x < 7"], 0, "Luas = p × l < 136 → 8(2x + 5) < 136 → 2x + 5 < 17 → 2x < 12 → x < 6."],
    ["Umur ayah sekarang 3 kali umur anaknya. Jika 12 tahun yang akan datang umur ayah menjadi 2 kali umur anaknya, umur anak sekarang adalah ... tahun.", ["10", "12", "14", "16"], 1, "Misal anak = x, ayah = 3x. 12 tahun lagi: 3x + 12 = 2(x + 12) → 3x + 12 = 2x + 24 → x = 12 tahun."],
    ["Penyelesaian pertidaksamaan 1/3 (6x - 9) > 4x + 5 adalah ...", ["x < -4", "x > -4", "x < 4", "x > 4"], 0, "2x - 3 > 4x + 5 → -3 - 5 > 4x - 2x → -8 > 2x → x < -4."],
    ["Dua persamaan berikut yang ekuivalen dengan 2x + 5 = 13 adalah ...", ["x + 5 = 13", "4x + 10 = 26", "2x = 18", "x - 4 = 2"], 1, "Persamaan ekuivalen diperoleh dengan mengalikan kedua ruas dengan bilangan sama (dikali 2): 4x + 10 = 26 (keduanya memiliki x = 4)."],
    ["Dalam sebuah kompetisi matematika, jawaban benar diberi skor 4, salah diberi skor -2, dan tidak dijawab 0. Dari 40 soal, Rina menjawab 35 soal dan memperoleh skor 104. Banyak soal yang dijawab benar oleh Rina adalah ...", ["27", "28", "29", "30"], 2, "Misal benar = b, salah = 35 - b. Skor: 4b + (-2)(35 - b) = 104 → 4b - 70 + 2b = 104 → 6b = 174 → b = 29 soal."],
    ["Himpunan penyelesaian dari 5 - 2x ≥ -3 untuk x bilangan cacah adalah ...", ["{0, 1, 2, 3, 4}", "{1, 2, 3, 4}", "{0, 1, 2, 3}", "{4, 5, 6, ...}"], 0, "-2x ≥ -3 - 5 → -2x ≥ -8 → x ≤ 4. Bilangan cacah ≤ 4 adalah {0, 1, 2, 3, 4}."],
    ["Jika x memenuhi persamaan 0,4x + 1,2 = 0,2x + 2,8, maka nilai x adalah ...", ["6", "7", "8", "9"], 2, "Kalikan 10: 4x + 12 = 2x + 28 → 2x = 16 → x = 8."],
    ["Taman berbentuk persegi memiliki panjang sisi (4x - 3) m. Jika keliling taman tersebut 52 m, luas taman tersebut adalah ... m².", ["144", "169", "196", "225"], 1, "Keliling = 4s = 52 → s = 13 m. Luas = s² = 13² = 169 m²."],
    ["Nilai x yang memenuhi pertidaksamaan 2(3x - 1) - 4(x + 2) < 6 adalah ...", ["x < 6", "x < 8", "x > 8", "x < 10"], 1, "6x - 2 - 4x - 8 < 6 → 2x - 10 < 6 → 2x < 16 → x < 8."],
    ["Uang Sinta Rp15.000,00 lebih banyak dari uang Dina. Jika uang Dina adalah d rupiah dan jumlah uang mereka Rp85.000,00, persamaan yang sesuai adalah ...", ["d + 15.000 = 85.000", "2d + 15.000 = 85.000", "2d - 15.000 = 85.000", "d - 15.000 = 85.000"], 1, "Uang Dina = d, uang Sinta = d + 15.000. Jumlahnya: d + (d + 15.000) = 85.000 → 2d + 15.000 = 85.000."],
    ["Diketahui pertidaksamaan 3x - 5 ≤ 10. Jika x ∈ {-2, 0, 2, 4, 6, 8}, himpunan penyelesaiannya adalah ...", ["{-2, 0, 2, 4}", "{-2, 0, 2, 4, 6}", "{6, 8}", "{0, 2, 4}"], 0, "3x ≤ 15 → x ≤ 5. Anggota himpunan semesta yang ≤ 5 adalah {-2, 0, 2, 4}."],
    ["Sebuah segitiga sama kaki memiliki panjang kaki (2x + 3) cm dan alas (x + 4) cm. Jika kelilingnya 35 cm, panjang alas segitiga tersebut adalah ... cm.", ["7", "9", "11", "13"], 1, "2(2x + 3) + (x + 4) = 35 → 5x + 10 = 35 → 5x = 25 → x = 5. Alas = 5 + 4 = 9 cm."],
    ["Penyelesaian dari persamaan 2/5 (x + 10) = 6 adalah ...", ["x = 3", "x = 5", "x = 10", "x = 15"], 1, "2(x + 10) = 30 → x + 10 = 15 → x = 5."],
    ["Untuk membeli sebuah sepeda seharga Rp1.500.000,00, Andi sudah memiliki tabungan Rp600.000,00 dan menabung Rp75.000,00 setiap minggu. Minimal waktu Andi harus menabung agar uangnya cukup adalah ... minggu.", ["10", "11", "12", "13"], 2, "600.000 + 75.000m ≥ 1.500.000 → 75.000m ≥ 900.000 → m ≥ 12 minggu."]
  ]);

  window.BANK_SOAL_MASTER["kls8_mtk_bab3_sesi3"] = M([
    ["Variabel dan konstanta dari persamaan 6 - 5p = 21 berturut-turut adalah ...", ["p dan 6", "p dan 21", "-5p dan 6", "p dan 15"], 0, "Variabel adalah lambang huruf yaitu p, sedangkan konstanta di ruas kiri adalah 6 (atau konstanta murni tanpa variabel adalah 6 dan 21)."],
    ["Penyelesaian dari 9x + 4 = 5x - 16 adalah ...", ["x = -5", "x = -3", "x = 3", "x = 5"], 0, "9x - 5x = -16 - 4 → 4x = -20 → x = -5."],
    ["Nilai x terbesar yang memenuhi pertidaksamaan 4x - 7 < 2x + 9 untuk x bilangan bulat adalah ...", ["6", "7", "8", "9"], 1, "4x - 2x < 9 + 7 → 2x < 16 → x < 8. Bilangan bulat terbesar yang kurang dari 8 adalah 7."],
    ["Jika 3(x + 2) - 5 = 2(x - 1) + 7, maka nilai x adalah ...", ["2", "4", "6", "8"], 1, "3x + 6 - 5 = 2x - 2 + 7 → 3x + 1 = 2x + 5 → x = 4."],
    ["Pertidaksamaan yang ekuivalen dengan -2x + 6 ≤ 14 adalah ...", ["x ≤ -4", "x ≥ -4", "x ≤ 4", "x ≥ 4"], 1, "-2x ≤ 14 - 6 → -2x ≤ 8. Bagi dengan -2 (tanda berbalik): x ≥ -4."],
    ["Jumlah dua bilangan adalah 42. Jika bilangan pertama 8 lebihnya dari bilangan kedua, hasil kali kedua bilangan tersebut adalah ...", ["385", "416", "425", "440"], 2, "Misal bilangan kedua = x, pertama = x + 8. Jumlah: 2x + 8 = 42 → 2x = 34 → x = 17, bilangan pertama = 25. Hasil kali = 25 × 17 = 425."],
    ["Penyelesaian dari persamaan 2/3 x - 1/4 = 3/4 x + 1/2 adalah ...", ["x = -9", "x = -6", "x = 6", "x = 9"], 0, "Kalikan KPK(3,4) = 12: 8x - 3 = 9x + 6 → -3 - 6 = 9x - 8x → x = -9."],
    ["Nilai ulangan harian matematika Deni empat kali berturut-turut adalah 78, 82, 85, dan 79. Agar rata-rata nilai ulangannya minimal 82, nilai minimal yang harus diperoleh Deni pada ulangan kelima adalah ...", ["84", "85", "86", "88"], 2, "(78 + 82 + 85 + 79 + x) / 5 ≥ 82 → 324 + x ≥ 410 → x ≥ 86."],
    ["Himpunan penyelesaian dari 4 - 3(x - 2) > 1 untuk x bilangan asli adalah ...", ["{1, 2}", "{1, 2, 3}", "{3, 4, 5, ...}", "{4, 5, 6, ...}"], 0, "4 - 3x + 6 > 1 → 10 - 3x > 1 → -3x > -9 → x < 3. Bilangan asli kurang dari 3 adalah {1, 2}."],
    ["Sebuah kebun berbentuk persegi panjang dengan panjang (3x + 4) m dan lebar (x + 2) m. Jika kelilingnya 60 m, luas kebun tersebut adalah ... m².", ["176", "180", "200", "216"], 0, "2((3x + 4) + (x + 2)) = 60 → 4x + 6 = 30 → 4x = 24 → x = 6. Panjang = 22 m, lebar = 8 m. Luas = 22 × 8 = 176 m²."],
    ["Jika x = -3 adalah penyelesaian dari persamaan 2ax + 10 = 4, maka nilai a adalah ...", ["-1", "1", "2", "-2"], 1, "Substitusi x = -3: 2a(-3) + 10 = 4 → -6a = -6 → a = 1."],
    ["Penyelesaian dari pertidaksamaan (2x - 5) / 3 ≤ 3 adalah ...", ["x ≤ 2", "x ≤ 5", "x ≤ 7", "x ≥ 7"], 2, "2x - 5 ≤ 9 → 2x ≤ 14 → x ≤ 7."],
    ["Harga 3 kg apel dan 2 kg jeruk adalah Rp95.000,00. Jika harga 1 kg apel Rp5.000,00 lebih mahal dari 1 kg jeruk, maka harga 1 kg jeruk adalah ...", ["Rp14.000,00", "Rp15.000,00", "Rp16.000,00", "Rp18.000,00"], 2, "Misal jeruk = j, apel = j + 5.000. 3(j + 5.000) + 2j = 95.000 → 5j + 15.000 = 95.000 → 5j = 80.000 → j = Rp16.000,00."],
    ["Sebuah bilangan dikalikan 4 kemudian ditambah 6 menghasilkan bilangan yang sama dengan jika bilangan itu dikalikan 2 kemudian ditambah 18. Bilangan yang dimaksud adalah ...", ["4", "6", "8", "12"], 1, "4x + 6 = 2x + 18 → 2x = 12 → x = 6."],
    ["Batas nilai x yang memenuhi 7 - 5x < 22 adalah ...", ["x > -3", "x < -3", "x > 3", "x < 3"], 0, "-5x < 22 - 7 → -5x < 15 → x > -3."],
    ["Diketahui 2(x - 3) + 4 = 3(x - 1). Nilai dari x² - 1 adalah ...", ["0", "3", "8", "15"], 0, "2x - 6 + 4 = 3x - 3 → 2x - 2 = 3x - 3 → x = 1. Maka x² - 1 = 1² - 1 = 0."],
    ["Panjang sisi-sisi sebuah segitiga adalah (x + 3) cm, (2x - 2) cm, dan (x + 5) cm. Jika kelilingnya 30 cm, panjang sisi terpanjangnya adalah ... cm.", ["9", "10", "11", "12"], 2, "(x + 3) + (2x - 2) + (x + 5) = 30 → 4x + 6 = 30 → 4x = 24 → x = 6. Sisi-sisinya: 9 cm, 10 cm, dan 11 cm. Terpanjang = 11 cm."],
    ["Sebuah lift memiliki batas muatan maksimal 500 kg. Sudah ada 3 orang di dalam lift dengan berat total 215 kg. Jika beberapa kardus masing-masing seberat 35 kg akan dimasukkan, banyak kardus maksimal yang dapat diangkut adalah ...", ["7", "8", "9", "10"], 1, "215 + 35k ≤ 500 → 35k ≤ 285 → k ≤ 8,14. Maksimal 8 kardus."],
    ["Penyelesaian dari persamaan (5x - 2) / 4 = (3x + 5) / 3 adalah ...", ["x = 6", "x = 8", "x = 26/3", "x = 9"], 2, "3(5x - 2) = 4(3x + 5) → 15x - 6 = 12x + 20 → 3x = 26 → x = 26/3."],
    ["Himpunan penyelesaian dari 6x - 5 > 4x + 3 untuk x bilangan cacah adalah ...", ["{4, 5, 6, ...}", "{5, 6, 7, ...}", "{0, 1, 2, 3}", "{0, 1, 2, 3, 4}"], 1, "6x - 4x > 3 + 5 → 2x > 8 → x > 4. Bilangan cacah > 4 adalah {5, 6, 7, ...}."]
  ]);

  // ==========================================================================
  // BAB 4: RELASI DAN FUNGSI
  // ==========================================================================
  window.BANK_SOAL_MASTER["kls8_mtk_bab4_sesi1"] = M([
    ["Diketahui himpunan A = {2, 3, 4} dan B = {4, 6, 8, 9}. Relasi 'faktor dari' dari himpunan A ke himpunan B dalam bentuk himpunan pasangan berurutan adalah ...", ["{(2, 4), (2, 6), (2, 8), (3, 6), (3, 9), (4, 4), (4, 8)}", "{(2, 4), (3, 9), (4, 8)}", "{(4, 2), (6, 2), (8, 2), (6, 3), (9, 3), (4, 4), (8, 4)}", "{(2, 4), (2, 6), (3, 6), (4, 8)}"], 0, "2 adalah faktor dari 4, 6, 8; 3 adalah faktor dari 6, 9; dan 4 adalah faktor dari 4, 8."],
    ["Himpunan pasangan berurutan berikut yang merupakan fungsi (pemetaan) adalah ...", ["{(1, a), (2, b), (2, c), (3, d)}", "{(1, a), (2, a), (3, b), (4, c)}", "{(1, a), (1, b), (2, c), (3, d)}", "{(1, a), (2, b), (3, c), (3, d)}"], 1, "Syarat fungsi adalah setiap anggota domain (komponen pertama) dipasangkan tepat satu kali. Pada {(1, a), (2, a), (3, b), (4, c)}, semua absis berbeda."],
    ["Diketahui fungsi f(x) = 3x - 5. Nilai dari f(4) adalah ...", ["2", "7", "12", "17"], 1, "f(4) = 3(4) - 5 = 12 - 5 = 7."],
    ["Jika himpunan P = {a, b, c} dan Q = {1, 2}, maka banyaknya pemetaan yang mungkin dari himpunan P ke himpunan Q adalah ...", ["6", "8", "9", "12"], 1, "n(P) = 3, n(Q) = 2. Banyak pemetaan dari P ke Q = n(Q)^n(P) = 2³ = 8."],
    ["Suatu fungsi dirumuskan dengan f(x) = 2x + 7. Jika f(a) = 19, maka nilai a adalah ...", ["5", "6", "7", "13"], 1, "2a + 7 = 19 → 2a = 12 → a = 6."],
    ["Diketahui himpunan K = {1, 2, 3, 4} dan L = {a, b, c, d}. Banyak korespondensi satu-satu yang dapat dibentuk dari himpunan K ke L adalah ...", ["4", "12", "16", "24"], 3, "n(K) = n(L) = 4. Banyak korespondensi satu-satu = 4! = 4 × 3 × 2 × 1 = 24."],
    ["Diketahui fungsi g(x) = x² - 3x + 2. Nilai dari g(-2) adalah ...", ["-8", "0", "4", "12"], 3, "g(-2) = (-2)² - 3(-2) + 2 = 4 + 6 + 2 = 12."],
    ["Daerah hasil (range) dari fungsi f(x) = 2x + 1 dengan daerah asal (domain) D = {0, 1, 2, 3} adalah ...", ["{1, 2, 3, 4}", "{1, 3, 5, 7}", "{0, 2, 4, 6}", "{2, 4, 6, 8}"], 1, "f(0)=1, f(1)=3, f(2)=5, f(3)=7. Jadi range = {1, 3, 5, 7}."],
    ["Suatu fungsi linier f(x) = ax + b diketahui f(1) = 5 dan f(3) = 11. Rumus fungsi f(x) adalah ...", ["f(x) = 2x + 3", "f(x) = 3x + 2", "f(x) = 4x + 1", "f(x) = 3x - 2"], 1, "f(3) - f(1) = 2a = 11 - 5 = 6 → a = 3. Substitusi ke f(1): 3(1) + b = 5 → b = 2. Jadi f(x) = 3x + 2."],
    ["Relasi yang tepat untuk menjelaskan himpunan pasangan berurutan {(2, 1), (4, 2), (6, 3), (8, 4)} adalah ...", ["setengah dari", "dua kali dari", "kurang dari", "faktor dari"], 1, "2 adalah dua kali dari 1, 4 adalah dua kali dari 2, 6 adalah dua kali dari 3, dan 8 adalah dua kali dari 4."],
    ["Jika himpunan A = {faktor dari 6} dan B = {bilangan prima kurang dari 6}, banyaknya pemetaan yang mungkin dari B ke A adalah ...", ["12", "64", "81", "256"], 1, "A = {1, 2, 3, 6} → n(A) = 4; B = {2, 3, 5} → n(B) = 3. Pemetaan B ke A = n(A)^n(B) = 4³ = 64."],
    ["Diketahui rumus fungsi h(x) = 5 - 3x. Nilai dari h(2) + h(-1) adalah ...", ["5", "7", "9", "11"], 1, "h(2) = 5 - 6 = -1; h(-1) = 5 - (-3) = 8. Maka h(2) + h(-1) = -1 + 8 = 7."],
    ["Sebuah perusahaan taksi menetapkan tarif awal Rp8.000,00 dan tarif selanjutnya Rp4.500,00 per kilometer. Jika x menyatakan jarak tempuh (dalam km), rumus fungsi biaya f(x) adalah ...", ["f(x) = 8.000x + 4.500", "f(x) = 4.500x + 8.000", "f(x) = 12.500x", "f(x) = 4.500x - 8.000"], 1, "Biaya tetap Rp8.000,00 ditambah biaya per km Rp4.500,00 × x, sehingga f(x) = 4.500x + 8.000."],
    ["Syarat agar dua himpunan A dan B dapat berkorespondensi satu-satu adalah ...", ["n(A) > n(B)", "n(A) < n(B)", "n(A) = n(B)", "n(A) + n(B) = 10"], 2, "Korespondensi satu-satu hanya dapat terjadi jika kedua himpunan memiliki jumlah anggota yang sama, yaitu n(A) = n(B)."],
    ["Diketahui fungsi f(2x - 1) = 6x + 5. Nilai dari f(3) adalah ...", ["11", "17", "23", "29"], 1, "2x - 1 = 3 → 2x = 4 → x = 2. Substitusi x = 2 ke 6x + 5: 6(2) + 5 = 17."],
    ["Pada pemetaan f : x → 4x - 3, bayangan dari -2 adalah ...", ["-11", "-5", "5", "11"], 0, "f(-2) = 4(-2) - 3 = -8 - 3 = -11."],
    ["Diketahui himpunan pasangan berurutan dari suatu fungsi adalah {(1, 3), (2, 5), (3, 7), (4, 9)}. Daerah asal (domain) fungsi tersebut adalah ...", ["{3, 5, 7, 9}", "{1, 2, 3, 4}", "{1, 2, 3, 4, 5, 7, 9}", "{1, 3, 5, 7}"], 1, "Domain adalah himpunan semua komponen pertama (absis), yaitu {1, 2, 3, 4}."],
    ["Fungsi f didefinisikan dengan f(x) = ax + b. Jika f(-1) = 1 dan f(2) = 10, maka nilai a + b adalah ...", ["5", "6", "7", "8"], 2, "f(2) - f(-1) = 3a = 10 - 1 = 9 → a = 3. Lalu 3(2) + b = 10 → b = 4. Jadi a + b = 3 + 4 = 7."],
    ["Banyaknya korespondensi satu-satu yang mungkin antara himpunan huruf pembentuk kata 'MATEMATIKA' dan himpunan bilangan cacah kurang dari 6 adalah ...", ["6", "24", "120", "720"], 3, "Huruf unik 'MATEMATIKA' = {M, A, T, E, I, K} ada 6; bilangan cacah < 6 = {0, 1, 2, 3, 4, 5} ada 6. Banyaknya = 6! = 720."],
    ["Diketahui f(x) = 3x + 2 dan g(x) = 2x - 1. Nilai dari f(3) - g(4) adalah ...", ["2", "4", "6", "8"], 1, "f(3) = 3(3) + 2 = 11; g(4) = 2(4) - 1 = 7. Maka f(3) - g(4) = 11 - 7 = 4."]
  ]);

  window.BANK_SOAL_MASTER["kls8_mtk_bab4_sesi2"] = M([
    ["Diketahui P = {1, 2, 3} dan Q = {1, 4, 9, 16}. Relasi yang menghubungkan himpunan P ke Q dengan pasangan {(1, 1), (2, 4), (3, 9)} adalah ...", ["kuadrat dari", "akar kuadrat dari", "lebih dari", "kelipatan dari"], 1, "1 adalah akar kuadrat dari 1, 2 adalah akar kuadrat dari 4, dan 3 adalah akar kuadrat dari 9."],
    ["Dari diagram Kartesius, suatu grafik merupakan fungsi jika setiap garis vertikal yang ditarik memotong grafik di ...", ["paling sedikit dua titik", "tepat satu titik", "tidak ada titik", "tak hingga titik"], 1, "Uji garis vertikal menyatakan bahwa suatu grafik adalah fungsi jika setiap garis vertikal memotong grafik di tepat satu titik."],
    ["Diketahui fungsi f(x) = 10 - 2x. Jika f(k) = -4, maka nilai k adalah ...", ["-7", "3", "7", "14"], 2, "10 - 2k = -4 → -2k = -14 → k = 7."],
    ["Banyaknya pemetaan yang mungkin dari himpunan A = {x | 1 < x < 6, x ∈ bilangan asli} ke himpunan B = {p, q} adalah ...", ["8", "16", "32", "64"], 1, "A = {2, 3, 4, 5} → n(A) = 4, n(B) = 2. Banyak pemetaan = 2⁴ = 16."],
    ["Suatu fungsi ditentukan dengan rumus f(x) = px + q. Jika f(2) = 1 dan f(4) = 5, maka nilai f(10) adalah ...", ["15", "17", "19", "21"], 1, "2p = 5 - 1 = 4 → p = 2. Substitusi: 2(2) + q = 1 → q = -3. Jadi f(10) = 2(10) - 3 = 17."],
    ["Diketahui himpunan M = {bilangan prima antara 10 dan 20} dan N = {huruf vokal dalam abjad kecuali u}. Banyak korespondensi satu-satu dari M ke N adalah ...", ["4", "16", "24", "120"], 2, "M = {11, 13, 17, 19} → n(M) = 4; N = {a, e, i, o} → n(N) = 4. Banyaknya = 4! = 24."],
    ["Jika f(x) = 4x - 1, maka nilai dari f(a + 2) adalah ...", ["4a + 1", "4a + 7", "4a + 8", "4a - 7"], 1, "f(a + 2) = 4(a + 2) - 1 = 4a + 8 - 1 = 4a + 7."],
    ["Diketahui daerah asal fungsi f(x) = 3x - 2 adalah {-1, 0, 1, 2}. Daerah hasilnya adalah ...", ["{-5, -2, 1, 4}", "{-5, -1, 1, 4}", "{-1, 0, 1, 2}", "{1, 2, 4, 5}"], 0, "f(-1)=-5, f(0)=-2, f(1)=1, f(2)=4. Range = {-5, -2, 1, 4}."],
    ["Sebuah fungsi dinyatakan dengan f : x → 1/2 x + 3. Nilai dari f(8) - f(-4) adalah ...", ["4", "6", "8", "10"], 1, "f(8) = 4 + 3 = 7; f(-4) = -2 + 3 = 1. Selisih = 7 - 1 = 6."],
    ["Jika banyaknya pemetaan dari himpunan A ke himpunan B adalah 81 dan n(A) = 4, maka nilai n(B) adalah ...", ["2", "3", "4", "9"], 1, "n(B)^n(A) = 81 → n(B)⁴ = 81 = 3⁴ → n(B) = 3."],
    ["Diketahui himpunan pasangan berurutan R = {(a, 1), (b, 2), (c, 3), (d, 1)}. Himpunan R tersebut merupakan ...", ["Relasi sekaligus fungsi", "Relasi tetapi bukan fungsi", "Korespondensi satu-satu", "Bukan relasi"], 0, "Setiap anggota domain {a, b, c, d} memiliki tepat satu pasangan di kodomain, sehingga merupakan relasi sekaligus fungsi (bukan korespondensi satu-satu karena 1 berpasangan dua kali)."],
    ["Rumus fungsi dari grafik garis lurus yang melalui titik (0, 4) dan (2, 10) adalah ...", ["f(x) = 3x + 4", "f(x) = 4x + 3", "f(x) = 2x + 4", "f(x) = 3x - 4"], 0, "Saat x = 0, f(0) = 4 → b = 4. Saat x = 2, 2a + 4 = 10 → 2a = 6 → a = 3. Jadi f(x) = 3x + 4."],
    ["Diketahui f(x) = x² + 5. Jika f(m) = 30 dan m > 0, maka nilai m adalah ...", ["4", "5", "6", "25"], 1, "m² + 5 = 30 → m² = 25 → m = 5 (karena m > 0)."],
    ["Dalam sebuah kelas, setiap siswa tepat memiliki satu nomor induk siswa (NIS). Hubungan antara himpunan siswa dan himpunan NIS mereka merupakan contoh dari ...", ["Relasi bukan fungsi", "Korespondensi satu-satu", "Fungsi konstan", "Relasi satu ke banyak"], 1, "Setiap siswa memiliki tepat satu NIS yang unik dan setiap NIS hanya dimiliki satu siswa, sehingga merupakan korespondensi satu-satu."],
    ["Diketahui f(x + 3) = 2x - 5. Nilai dari f(5) adalah ...", ["-1", "1", "5", "11"], 0, "x + 3 = 5 → x = 2. Substitusi x = 2 ke 2x - 5: 2(2) - 5 = -1."],
    ["Jika A = {1, 2, 3, 4} dan B = {2, 4, 6, 8, 10}, kodomain dari relasi A ke B adalah ...", ["{1, 2, 3, 4}", "{2, 4, 6, 8}", "{2, 4, 6, 8, 10}", "{1, 2, 3, 4, 6, 8, 10}"], 2, "Kodomain adalah seluruh himpunan daerah kawan yaitu himpunan B = {2, 4, 6, 8, 10}."],
    ["Sebuah tabung berisi air setinggi 15 cm. Keran dibuka sehingga tinggi air bertambah 3 cm setiap menit. Tinggi air setelah 7 menit adalah ... cm.", ["21", "30", "36", "45"], 2, "f(t) = 15 + 3t → f(7) = 15 + 3(7) = 15 + 21 = 36 cm."],
    ["Diketahui f(x) = ax + b. Jika f(0) = -3 dan f(3) = 6, maka nilai dari f(-2) adalah ...", ["-9", "-6", "3", "9"], 0, "f(0) = -3 → b = -3. f(3) = 3a - 3 = 6 → 3a = 9 → a = 3. Maka f(-2) = 3(-2) - 3 = -9."],
    ["Banyaknya korespondensi satu-satu dari dua himpunan yang masing-masing memiliki 5 anggota adalah ...", ["25", "60", "120", "720"], 2, "5! = 5 × 4 × 3 × 2 × 1 = 120."],
    ["Diketahui fungsi f(x) = 2x² - 1. Bayangan dari -3 adalah ...", ["-19", "-13", "17", "35"], 2, "f(-3) = 2(-3)² - 1 = 2(9) - 1 = 18 - 1 = 17."]
  ]);

  window.BANK_SOAL_MASTER["kls8_mtk_bab4_sesi3"] = M([
    ["Diketahui A = {Jakarta, Kuala Lumpur, Bangkok} dan B = {Indonesia, Malaysia, Thailand, Singapura}. Relasi dari A ke B yang paling tepat adalah ...", ["ibu kota dari", "negara dari", "lebih besar dari", "berbatasan dengan"], 0, "Jakarta ibu kota dari Indonesia, Kuala Lumpur ibu kota dari Malaysia, Bangkok ibu kota dari Thailand."],
    ["Manakah pernyataan yang BENAR mengenai relasi dan fungsi?", ["Setiap relasi pasti merupakan fungsi", "Setiap fungsi pasti merupakan relasi", "Setiap fungsi pasti korespondensi satu-satu", "Korespondensi satu-satu bukan merupakan fungsi"], 1, "Fungsi adalah relasi khusus, sehingga setiap fungsi sudah pasti merupakan relasi, tetapi tidak semua relasi adalah fungsi."],
    ["Diketahui fungsi f(x) = 7x - 9. Nilai dari f(3) adalah ...", ["12", "18", "21", "30"], 0, "f(3) = 7(3) - 9 = 21 - 9 = 12."],
    ["Jika n(A) = 2 dan n(B) = 5, maka selisih banyaknya pemetaan dari A ke B dengan banyaknya pemetaan dari B ke A adalah ...", ["7", "15", "25", "32"], 0, "Pemetaan A ke B = 5² = 25; pemetaan B ke A = 2⁵ = 32. Selisihnya = 32 - 25 = 7."],
    ["Suatu fungsi linier memiliki rumus f(x) = 4x + c. Jika grafik fungsi tersebut melalui titik (3, 10), nilai c adalah ...", ["-2", "2", "4", "22"], 0, "f(3) = 10 → 4(3) + c = 10 → 12 + c = 10 → c = -2."],
    ["Diketahui P = {x | x < 5, x ∈ bilangan prima} dan Q = {y | 1 ≤ y ≤ 3, y ∈ bilangan ganjil}. Banyak korespondensi satu-satu yang dapat dibuat dari P ke Q adalah ...", ["2", "4", "6", "8"], 0, "P = {2, 3} → n(P) = 2; Q = {1, 3} → n(Q) = 2. Banyaknya = 2! = 2 × 1 = 2."],
    ["Diketahui fungsi f(x) = 3x + 4 dengan daerah hasil {1, 7, 13, 19}. Daerah asal (domain) fungsi tersebut adalah ...", ["{-1, 1, 3, 5}", "{0, 1, 2, 3}", "{1, 2, 3, 4}", "{7, 25, 43, 61}"], 0, "3x + 4 = 1 → x = -1; 3x + 4 = 7 → x = 1; 3x + 4 = 13 → x = 3; 3x + 4 = 19 → x = 5. Jadi domain = {-1, 1, 3, 5}."],
    ["Jika f(x) = 5x - 3 dan f(a) = 22, maka nilai dari 2a + 1 adalah ...", ["9", "10", "11", "12"], 2, "5a - 3 = 22 → 5a = 25 → a = 5. Maka 2a + 1 = 2(5) + 1 = 11."],
    ["Diketahui f(x) = ax + b. Jika f(2) = 7 dan f(5) = 16, nilai dari a - b adalah ...", ["1", "2", "3", "4"], 1, "3a = 16 - 7 = 9 → a = 3. Lalu 3(2) + b = 7 → b = 1. Maka a - b = 3 - 1 = 2."],
    ["Suatu fungsi didefinisikan dengan f(x) = (2x + 6) / 3. Nilai dari f(6) adalah ...", ["4", "6", "8", "12"], 1, "f(6) = (2(6) + 6) / 3 = 18 / 3 = 6."],
    ["Banyaknya pemetaan yang mungkin dari himpunan K = {huruf vokal} ke himpunan L = {1, 2} adalah ...", ["10", "25", "32", "64"], 2, "n(K) = 5, n(L) = 2. Banyak pemetaan dari K ke L = 2⁵ = 32."],
    ["Diketahui fungsi f(x) = 2x - 3. Nilai dari f(5) × f(1) adalah ...", ["-7", "-5", "5", "7"], 0, "f(5) = 2(5) - 3 = 7; f(1) = 2(1) - 3 = -1. Jadi f(5) × f(1) = 7 × (-1) = -7."],
    ["Tarif parkir sebuah pusat perbelanjaan adalah Rp5.000,00 untuk 1 jam pertama dan Rp3.000,00 untuk setiap jam berikutnya. Jika Budi parkir selama 4 jam, biaya yang harus dibayar adalah ...", ["Rp12.000,00", "Rp14.000,00", "Rp17.000,00", "Rp20.000,00"], 1, "Biaya = 5.000 + 3.000 × (4 - 1) = 5.000 + 9.000 = Rp14.000,00."],
    ["Jika f(3x + 1) = 9x - 2, maka nilai f(7) adalah ...", ["16", "19", "25", "61"], 0, "3x + 1 = 7 → 3x = 6 → x = 2. Substitusi x = 2 ke 9x - 2: 9(2) - 2 = 16."],
    ["Himpunan pasangan berurutan berikut yang merupakan korespondensi satu-satu adalah ...", ["{(1, 2), (2, 2), (3, 4)}", "{(1, 2), (2, 3), (3, 4)}", "{(1, 2), (1, 3), (2, 4)}", "{(1, 2), (2, 3), (3, 2)}"], 1, "Pada {(1, 2), (2, 3), (3, 4)}, baik domain {1, 2, 3} maupun range {2, 3, 4} masing-masing berpasangan tepat satu kali."],
    ["Diketahui f(x) = -2x + 9. Jika bayangan dari p adalah 15, maka nilai p adalah ...", ["-12", "-3", "3", "12"], 1, "-2p + 9 = 15 → -2p = 6 → p = -3."],
    ["Jika n(A) = n(B) = 3, perbandingan banyaknya pemetaan dari A ke B dengan banyaknya korespondensi satu-satu dari A ke B adalah ...", ["3 : 1", "9 : 2", "27 : 6", "3 : 2"], 1, "Banyak pemetaan = 3³ = 27; korespondensi satu-satu = 3! = 6. Perbandingan 27 : 6 disederhanakan menjadi 9 : 2."],
    ["Diketahui fungsi g(x) = 4 - x². Nilai dari g(-3) adalah ...", ["-5", "1", "10", "13"], 0, "g(-3) = 4 - (-3)² = 4 - 9 = -5."],
    ["Suatu fungsi linier f memiliki nilai f(1) = -2 dan f(4) = 7. Nilai dari f(0) adalah ...", ["-5", "-3", "3", "5"], 0, "3a = 7 - (-2) = 9 → a = 3. Lalu 3(1) + b = -2 → b = -5. Jadi f(0) = b = -5."],
    ["Relasi dari himpunan A = {3, 4, 5} ke B = {6, 8, 10, 12} didefinisikan oleh pasangan {(3, 6), (4, 8), (5, 10)}. Range dari relasi tersebut adalah ...", ["{3, 4, 5}", "{6, 8, 10}", "{6, 8, 10, 12}", "{3, 4, 5, 6, 8, 10}"], 1, "Range (daerah hasil) adalah anggota kodomain yang memiliki pasangan di domain, yaitu {6, 8, 10}."]
  ]);

  // ==========================================================================
  // BAB 5: PERSAMAAN GARIS LURUS
  // ==========================================================================
  window.BANK_SOAL_MASTER["kls8_mtk_bab5_sesi1"] = M([
    ["Gradien dari garis dengan persamaan y = 4x - 7 adalah ...", ["-7", "-4", "4", "7"], 2, "Pada bentuk eksplisit y = mx + c, gradien adalah koefisien x yaitu m = 4."],
    ["Gradien garis yang melalui titik A(2, 5) dan B(4, 11) adalah ...", ["2", "3", "4", "6"], 1, "m = (y₂ - y₁) / (x₂ - x₁) = (11 - 5) / (4 - 2) = 6 / 2 = 3."],
    ["Gradien dari garis dengan persamaan 3x + 6y - 12 = 0 adalah ...", ["-2", "-1/2", "1/2", "2"], 1, "m = -a / b = -3 / 6 = -1/2."],
    ["Persamaan garis yang bergradien 2 dan melalui titik (3, 5) adalah ...", ["y = 2x - 1", "y = 2x + 1", "y = 2x - 5", "y = 2x + 5"], 0, "y - y₁ = m(x - x₁) → y - 5 = 2(x - 3) → y = 2x - 6 + 5 → y = 2x - 1."],
    ["Garis g sejajar dengan garis y = -3x + 4. Gradien garis g adalah ...", ["-3", "-1/3", "1/3", "3"], 0, "Dua garis yang sejajar memiliki gradien sama (m₁ = m₂), sehingga m_g = -3."],
    ["Garis h tegak lurus dengan garis y = 2x - 5. Gradien garis h adalah ...", ["-2", "-1/2", "1/2", "2"], 1, "Syarat tegak lurus: m₁ × m₂ = -1 → 2 × m_h = -1 → m_h = -1/2."],
    ["Titik potong garis 2x - 3y = 12 dengan sumbu X adalah ...", ["(0, -4)", "(0, 6)", "(6, 0)", "(-4, 0)"], 2, "Potong sumbu X berarti y = 0: 2x - 3(0) = 12 → 2x = 12 → x = 6. Koordinatnya (6, 0)."],
    ["Persamaan garis yang melalui titik P(1, 2) dan Q(3, 8) adalah ...", ["y = 3x - 1", "y = 3x + 1", "y = 2x", "y = 4x - 2"], 0, "m = (8 - 2) / (3 - 1) = 3. Lalu y - 2 = 3(x - 1) → y = 3x - 1."],
    ["Persamaan garis yang melalui titik (4, -2) dan sejajar dengan garis 2x - y + 5 = 0 adalah ...", ["y = 2x - 10", "y = 2x + 10", "y = -2x + 6", "y = 1/2 x - 4"], 0, "Gradien 2x - y + 5 = 0 adalah m = 2. Melalui (4, -2): y - (-2) = 2(x - 4) → y + 2 = 2x - 8 → y = 2x - 10."],
    ["Persamaan garis yang melalui titik (6, 1) dan tegak lurus dengan garis y = 3x + 2 adalah ...", ["y = -1/3 x + 3", "y = -1/3 x - 1", "y = 3x - 17", "y = 1/3 x - 1"], 0, "m₁ = 3, maka m₂ = -1/3. Melalui (6, 1): y - 1 = -1/3(x - 6) → y = -1/3 x + 2 + 1 → y = -1/3 x + 3."],
    ["Titik berikut yang terletak pada garis y = 3x - 4 adalah ...", ["(1, 1)", "(2, 2)", "(3, 4)", "(4, 10)"], 1, "Uji (2, 2): y = 3(2) - 4 = 6 - 4 = 2 (benar)."],
    ["Persamaan garis yang memotong sumbu X di (4, 0) dan sumbu Y di (0, 3) adalah ...", ["3x + 4y = 12", "4x + 3y = 12", "3x - 4y = 12", "4x - 3y = 12"], 0, "Garis memotong (a, 0) dan (0, b) memiliki rumus bx + ay = ab → 3x + 4y = 12."],
    ["Sebuah tangga disandarkan pada tembok sehingga jarak ujung bawah ke tembok 1,5 meter dan tinggi ujung atas dari lantai 3 meter. Kemiringan (gradien) tangga tersebut adalah ...", ["0,5", "1,5", "2", "4,5"], 2, "Gradien m = komponen tegak / komponen mendatar = 3 / 1,5 = 2."],
    ["Jika garis y = ax + 6 melalui titik (-2, 0), maka nilai a adalah ...", ["-3", "-2", "2", "3"], 3, "0 = a(-2) + 6 → 2a = 6 → a = 3."],
    ["Pasangan garis berikut yang saling sejajar adalah ...", ["y = 2x + 1 dan y = -2x + 1", "2x + y = 5 dan 4x + 2y = 9", "x + y = 4 dan x - y = 4", "y = 3x - 2 dan y = -1/3 x + 4"], 1, "2x + y = 5 memiliki m = -2, dan 4x + 2y = 9 memiliki m = -4/2 = -2. Karena gradiennya sama, kedua garis sejajar."],
    ["Gradien garis yang melalui titik pangkal O(0, 0) dan titik (-4, 12) adalah ...", ["-3", "-1/3", "1/3", "3"], 0, "m = (12 - 0) / (-4 - 0) = 12 / -4 = -3."],
    ["Titik potong antara garis y = 2x + 1 dan garis y = x + 4 adalah ...", ["(3, 7)", "(2, 5)", "(4, 8)", "(1, 3)"], 0, "2x + 1 = x + 4 → x = 3. Substitusi x = 3: y = 3 + 4 = 7. Titik potongnya (3, 7)."],
    ["Persamaan garis yang bergradien 0 dan melalui titik (5, -3) adalah ...", ["x = 5", "y = -3", "y = 5x - 3", "y = -3x + 5"], 1, "Garis dengan gradien 0 adalah garis horizontal (mendatar) dengan persamaan y = y₁ → y = -3."],
    ["Jika titik A(2, 3), B(4, 7), dan C(6, k) segaris (kolinear), maka nilai k adalah ...", ["9", "10", "11", "12"], 2, "m_AB = (7 - 3) / (4 - 2) = 2. Maka m_BC = (k - 7) / (6 - 4) = 2 → k - 7 = 4 → k = 11."],
    ["Persamaan garis 4x - 2y + 8 = 0 jika diubah ke bentuk eksplisit y = mx + c menjadi ...", ["y = 2x + 4", "y = 2x - 4", "y = -2x + 4", "y = 1/2 x + 4"], 0, "4x + 8 = 2y → y = 2x + 4."]
  ]);

  window.BANK_SOAL_MASTER["kls8_mtk_bab5_sesi2"] = M([
    ["Persamaan berikut yang grafiknya berbentuk garis lurus adalah ...", ["y = x² + 2", "2x + 5y = 10", "xy = 6", "y = 4/x"], 1, "Persamaan garis lurus merupakan persamaan linier dua variabel dengan pangkat tertinggi masing-masing variabel adalah 1, yaitu 2x + 5y = 10."],
    ["Gradien garis yang melalui titik (-3, 4) dan (5, -4) adalah ...", ["-1", "0", "1", "2"], 0, "m = (-4 - 4) / (5 - (-3)) = -8 / 8 = -1."],
    ["Gradien dari persamaan garis 5x - 2y = 10 adalah ...", ["-5/2", "-2/5", "2/5", "5/2"], 3, "m = -a / b = -5 / (-2) = 5/2."],
    ["Titik potong garis 3x + 4y = 24 dengan sumbu Y adalah ...", ["(0, 6)", "(6, 0)", "(0, 8)", "(8, 0)"], 0, "Potong sumbu Y berarti x = 0: 3(0) + 4y = 24 → y = 6. Koordinatnya (0, 6)."],
    ["Persamaan garis yang melalui titik (-2, 3) dan bergradien -4 adalah ...", ["y = -4x - 5", "y = -4x + 5", "y = -4x - 11", "y = -4x + 11"], 0, "y - 3 = -4(x - (-2)) → y - 3 = -4x - 8 → y = -4x - 5."],
    ["Diketahui garis p memiliki persamaan 4x + 2y = 7. Garis q tegak lurus dengan garis p. Gradien garis q adalah ...", ["-2", "-1/2", "1/2", "2"], 2, "m_p = -4 / 2 = -2. Karena tegak lurus, m_q = -1 / (-2) = 1/2."],
    ["Persamaan garis yang melalui titik (2, -5) dan (6, 3) adalah ...", ["y = 2x - 9", "y = 2x + 9", "y = 1/2 x - 6", "y = -2x - 1"], 0, "m = (3 - (-5)) / (6 - 2) = 8 / 4 = 2. Lalu y - 3 = 2(x - 6) → y = 2x - 9."],
    ["Persamaan garis yang melalui titik (0, -3) dan sejajar dengan garis y = 5x + 1 adalah ...", ["y = 5x - 3", "y = 5x + 3", "y = -1/5 x - 3", "y = -3x + 5"], 0, "Gradien sama m = 5 dan memotong sumbu Y di c = -3, maka y = 5x - 3."],
    ["Persamaan garis yang melalui titik (-4, 2) dan tegak lurus dengan garis x - 2y + 6 = 0 adalah ...", ["y = -2x - 6", "y = -2x + 6", "y = 2x + 10", "y = 1/2 x + 4"], 0, "Gradien x - 2y + 6 = 0 adalah m₁ = -1/(-2) = 1/2. Tegak lurus → m₂ = -2. Melalui (-4, 2): y - 2 = -2(x + 4) → y = -2x - 6."],
    ["Grafik garis y = -2x + 6 memotong sumbu X dan sumbu Y berturut-turut di titik ...", ["(3, 0) dan (0, 6)", "(6, 0) dan (0, 3)", "(-3, 0) dan (0, 6)", "(3, 0) dan (0, -6)"], 0, "Jika y = 0 → 0 = -2x + 6 → x = 3 → (3, 0). Jika x = 0 → y = 6 → (0, 6)."],
    ["Sebuah jalur pendakian memiliki kenaikan vertikal 40 meter setiap jarak horizontal 100 meter. Gradien kemiringan jalur pendakian tersebut adalah ...", ["0,25", "0,4", "2,5", "4"], 1, "m = 40 / 100 = 0,4."],
    ["Agar garis 3x + ky = 12 memiliki gradien 1/2, maka nilai k adalah ...", ["-6", "-3", "3", "6"], 0, "m = -3 / k = 1/2 → k = -6."],
    ["Persamaan garis yang melalui titik (-5, 0) dan (0, 2) adalah ...", ["2x - 5y = -10", "2x + 5y = -10", "5x - 2y = 10", "5x + 2y = -10"], 0, "2x + (-5)y = 2(-5) → 2x - 5y = -10."],
    ["Garis yang sejajar dengan sumbu Y dan melalui titik (7, 4) memiliki persamaan ...", ["x = 7", "y = 4", "x = 4", "y = 7"], 0, "Garis sejajar sumbu Y adalah garis vertikal dengan persamaan x = x₁ → x = 7."],
    ["Titik potong kedua garis x + y = 7 dan x - y = 3 adalah ...", ["(2, 5)", "(5, 2)", "(4, 3)", "(3, 4)"], 1, "Jumlahkan kedua persamaan: 2x = 10 → x = 5. Substitusi: 5 + y = 7 → y = 2. Titiknya (5, 2)."],
    ["Persamaan garis yang bergradien -3/4 dan melalui titik (8, -1) adalah ...", ["3x + 4y = 20", "3x - 4y = 28", "4x + 3y = 29", "3x + 4y = -20"], 0, "y - (-1) = -3/4 (x - 8) → 4(y + 1) = -3(x - 8) → 4y + 4 = -3x + 24 → 3x + 4y = 20."],
    ["Diketahui empat persamaan garis:\n(I) y = 2x + 3\n(II) y = -1/2 x + 5\n(III) 2x - y = 7\n(IV) x + 2y = 8\nPasangan garis yang saling tegak lurus adalah ...", ["(I) dan (III)", "(II) dan (IV)", "(I) dan (II)", "(II) dan (III) salah semua"], 2, "Gradien (I) adalah 2, gradien (II) adalah -1/2. Hasil kali gradiennya 2 × (-1/2) = -1, sehingga saling tegak lurus."],
    ["Harga sebuah laptop baru Rp12.000.000,00 dan mengalami penyusutan nilai Rp1.500.000,00 per tahun secara linier. Nilai laptop tersebut setelah 4 tahun adalah ...", ["Rp4.500.000,00", "Rp6.000.000,00", "Rp7.500.000,00", "Rp9.000.000,00"], 1, "y = 12.000.000 - 1.500.000x. Untuk x = 4: y = 12.000.000 - 6.000.000 = Rp6.000.000,00."],
    ["Jika titik (p, -4) terletak pada garis 2x - 3y = 18, maka nilai p adalah ...", ["3", "6", "15", "30"], 0, "2p - 3(-4) = 18 → 2p + 12 = 18 → 2p = 6 → p = 3."],
    ["Gradien garis yang membentuk sudut 45° terhadap sumbu X positif adalah ...", ["0", "1/2", "1", "√3"], 2, "Garis membentuk sudut 45° dengan sumbu X positif memiliki perubahan y sama dengan perubahan x (Δy = Δx), sehingga m = 1."]
  ]);

  window.BANK_SOAL_MASTER["kls8_mtk_bab5_sesi3"] = M([
    ["Gradien dari garis 6y = -3x + 18 adalah ...", ["-3", "-1/2", "1/2", "3"], 1, "Bagi kedua ruas dengan 6: y = -3/6 x + 3 = -1/2 x + 3, sehingga m = -1/2."],
    ["Gradien ruas garis yang menghubungkan titik M(-1, -6) dan N(3, 6) adalah ...", ["0", "2", "3", "4"], 2, "m = (6 - (-6)) / (3 - (-1)) = 12 / 4 = 3."],
    ["Persamaan garis yang melalui titik (0, 5) dan memiliki gradien -2 adalah ...", ["y = -2x + 5", "y = -2x - 5", "y = 5x - 2", "y = 2x + 5"], 0, "Karena melalui (0, 5), maka c = 5 dan m = -2, sehingga y = -2x + 5."],
    ["Garis k melalui titik (2, 1) dan (5, 7). Gradien garis yang sejajar dengan garis k adalah ...", ["1/2", "2", "3", "6"], 1, "m_k = (7 - 1) / (5 - 2) = 6 / 3 = 2. Garis sejajar memiliki gradien sama yaitu 2."],
    ["Garis m melalui titik (1, 4) dan (4, 2). Gradien garis yang tegak lurus dengan garis m adalah ...", ["-2/3", "-3/2", "2/3", "3/2"], 3, "m_m = (2 - 4) / (4 - 1) = -2/3. Gradien tegak lurusnya = -1 / (-2/3) = 3/2."],
    ["Luas segitiga yang dibentuk oleh garis 2x + 3y = 12 dengan sumbu X dan sumbu Y adalah ... satuan luas.", ["6", "12", "18", "24"], 1, "Potong sumbu X di (6, 0) → alas = 6; potong sumbu Y di (0, 4) → tinggi = 4. Luas = 1/2 × 6 × 4 = 12 satuan luas."],
    ["Persamaan garis yang melalui titik (-3, -2) dan (1, 6) adalah ...", ["y = 2x + 4", "y = 2x - 4", "y = -2x - 8", "y = 1/2 x - 1/2"], 0, "m = (6 - (-2)) / (1 - (-3)) = 8 / 4 = 2. Lalu y - 6 = 2(x - 1) → y = 2x + 4."],
    ["Persamaan garis yang melalui titik (3, 4) dan sejajar dengan garis 3x + y = 7 adalah ...", ["y = -3x + 13", "y = -3x - 5", "y = 3x - 5", "y = 1/3 x + 3"], 0, "Gradien 3x + y = 7 adalah m = -3. Melalui (3, 4): y - 4 = -3(x - 3) → y = -3x + 13."],
    ["Persamaan garis yang melalui titik (2, -3) dan tegak lurus dengan garis 2x + 4y = 9 adalah ...", ["y = 2x - 7", "y = 2x + 7", "y = -2x + 1", "y = -1/2 x - 2"], 0, "m₁ = -2/4 = -1/2, maka m₂ = 2. Melalui (2, -3): y + 3 = 2(x - 2) → y = 2x - 7."],
    ["Titik potong garis y = 4x - 5 dengan sumbu Y adalah ...", ["(0, -5)", "(0, 5)", "(-5, 0)", "(5/4, 0)"], 0, "Substitusi x = 0: y = 4(0) - 5 = -5, sehingga titik potongnya (0, -5)."],
    ["Garis yang melalui titik (2, 5) dan (2, -3) memiliki gradien ...", ["0", "1", "-8", "Tidak terdefinisi"], 3, "m = (-3 - 5) / (2 - 2) = -8 / 0. Pembagian dengan nol tidak terdefinisi (garis vertikal)."],
    ["Persamaan garis yang melalui titik (-2, 5) dan sejajar dengan sumbu X adalah ...", ["x = -2", "y = 5", "y = -2x + 5", "y = 5x - 2"], 1, "Garis sejajar sumbu X memiliki persamaan y = y₁ → y = 5."],
    ["Jika garis kx - 4y = 10 sejajar dengan garis 3x - 2y = 8, maka nilai k adalah ...", ["3", "4", "6", "8"], 2, "Gradien sama: k / 4 = 3 / 2 → 2k = 12 → k = 6."],
    ["Persamaan garis yang memotong sumbu X di (-2, 0) dan sumbu Y di (0, -6) adalah ...", ["3x + y = -6", "3x - y = -6", "x + 3y = -6", "3x + y = 6"], 0, "-6x + (-2)y = (-6)(-2) → -6x - 2y = 12. Bagi dengan -2: 3x + y = -6."],
    ["Sebuah lilin memiliki tinggi awal 20 cm. Setelah dinyalakan selama 2 jam, tingginya berkurang menjadi 14 cm. Laju penyusutan tinggi lilin per jam (gradien negatif) adalah ... cm/jam.", ["-2", "-3", "-4", "-6"], 1, "m = (14 - 20) / (2 - 0) = -6 / 2 = -3 cm/jam."],
    ["Koordinat titik potong antara garis 2x + y = 11 dan 3x - y = 9 adalah ...", ["(3, 5)", "(4, 3)", "(5, 1)", "(2, 7)"], 1, "Jumlahkan: 5x = 20 → x = 4. Substitusi: 2(4) + y = 11 → y = 3. Koordinatnya (4, 3)."],
    ["Gradien garis yang tegak lurus dengan garis x + 5y - 10 = 0 adalah ...", ["-5", "-1/5", "1/5", "5"], 3, "m₁ = -1 / 5. Maka gradien tegak lurusnya m₂ = -1 / (-1/5) = 5."],
    ["Diketahui garis g melalui titik (1, a) dan (4, 10). Jika gradien garis g adalah 2, maka nilai a adalah ...", ["2", "4", "6", "8"], 1, "(10 - a) / (4 - 1) = 2 → 10 - a = 6 → a = 4."],
    ["Bentuk persamaan garis 3/2 x - 1/3 y = 2 jika dinyatakan tanpa pecahan menjadi ...", ["9x - 2y = 12", "9x - 2y = 2", "3x - 2y = 12", "6x - 3y = 12"], 0, "Kalikan semua ruas dengan KPK(2, 3) = 6: 9x - 2y = 12."],
    ["Persamaan garis yang bergradien 1/3 dan melalui titik (-6, 1) adalah ...", ["x - 3y = -9", "x - 3y = 9", "x + 3y = -3", "3x - y = -19"], 0, "y - 1 = 1/3 (x + 6) → 3y - 3 = x + 6 → x - 3y = -9."]
  ]);

  // ==========================================================================
  // BAB 6: STATISTIKA
  // ==========================================================================
  window.BANK_SOAL_MASTER["kls8_mtk_bab6_sesi1"] = M([
    ["Nilai ulangan harian matematika 8 siswa adalah: 7, 8, 6, 9, 8, 7, 10, 9. Rata-rata (mean) nilai ulangan tersebut adalah ...", ["7,5", "8,0", "8,25", "8,5"], 1, "Jumlah nilai = 7+8+6+9+8+7+10+9 = 64. Mean = 64 / 8 = 8,0."],
    ["Median dari data: 12, 15, 10, 18, 14, 16, 11 adalah ...", ["13", "14", "15", "16"], 1, "Urutkan data: 10, 11, 12, 14, 15, 16, 18. Data tengah (ke-4 dari 7 data) adalah 14."],
    ["Modus dari data: 6, 8, 7, 6, 9, 8, 6, 7, 8, 6 adalah ...", ["6", "7", "8", "9"], 0, "Frekuensi: 6 muncul 4 kali, 8 muncul 3 kali, 7 muncul 2 kali, 9 muncul 1 kali. Modus = 6."],
    ["Jangkauan (range) dari sekumpulan data: 24, 18, 35, 12, 29, 41, 19 adalah ...", ["17", "23", "29", "31"], 2, "Jangkauan = nilai terbesar - nilai terkecil = 41 - 12 = 29."],
    ["Kuartil bawah (Q₁) dari data: 4, 6, 7, 8, 10, 12, 14 adalah ...", ["6", "7", "8", "12"], 0, "Data sudah terurut (n = 7). Median Q₂ = 8. Bagian bawah: 4, 6, 7 → nilai tengahnya Q₁ = 6."],
    ["Rata-rata nilai 15 siswa adalah 76. Jika nilai seorang siswa baru disertakan, rata-ratanya menjadi 77. Nilai siswa baru tersebut adalah ...", ["88", "90", "92", "94"], 2, "Total awal = 15 × 76 = 1.140; total baru = 16 × 77 = 1.232. Nilai siswa baru = 1.232 - 1.140 = 92."],
    ["Perhatikan tabel frekuensi nilai ujian berikut:\nNilai 6 (frek 3), Nilai 7 (frek 5), Nilai 8 (frek 8), Nilai 9 (frek 4).\nMedian dari data pada tabel tersebut adalah ...", ["7,0", "7,5", "8,0", "8,5"], 2, "Total frekuensi = 3 + 5 + 8 + 4 = 20 (genap). Median = rata-rata data ke-10 dan ke-11. Data ke-9 s.d. ke-16 bernilai 8, sehingga median = 8,0."],
    ["Kuartil atas (Q₃) dari data: 11, 13, 15, 16, 18, 20, 22, 25 adalah ...", ["19", "20", "21", "22"], 2, "n = 8 dibagi dua bagian: {11, 13, 15, 16} dan {18, 20, 22, 25}. Q₃ = (20 + 22) / 2 = 21."],
    ["Jangkauan interkuartil (hamparan) dari data: 3, 5, 6, 8, 9, 11, 14 adalah ...", ["5", "6", "8", "11"], 1, "Q₁ = 5, Q₂ = 8, Q₃ = 11. Jangkauan interkuartil H = Q₃ - Q₁ = 11 - 5 = 6."],
    ["Rata-rata tinggi badan 12 siswa putra adalah 165 cm, sedangkan rata-rata tinggi badan 8 siswa putri adalah 155 cm. Rata-rata tinggi badan seluruh siswa adalah ... cm.", ["160", "161", "162", "163"], 1, "Mean gabungan = ((12 × 165) + (8 × 155)) / (12 + 8) = (1.980 + 1.240) / 20 = 3.220 / 20 = 161 cm."],
    ["Diketahui data: 5, 7, x, 8, 10. Jika rata-rata data tersebut adalah 7, maka nilai x adalah ...", ["4", "5", "6", "7"], 1, "(5 + 7 + x + 8 + 10) / 5 = 7 → 30 + x = 35 → x = 5."],
    ["Simpangan kuartil (Qd) dari data: 10, 12, 14, 15, 17, 18, 20 adalah ...", ["3", "4", "6", "8"], 0, "Q₁ = 12, Q₃ = 18. Simpangan kuartil Qd = 1/2 (Q₃ - Q₁) = 1/2 (18 - 12) = 3."],
    ["Dalam sebuah survei ukuran sepatu 10 siswa diperoleh data: 38, 39, 40, 38, 41, 39, 38, 42, 40, 38. Ukuran sepatu yang menjadi modus adalah ...", ["38", "39", "40", "41"], 0, "Ukuran 38 muncul paling banyak yaitu 4 kali."],
    ["Perhatikan data berkelompok berikut:\nNilai 5 (frek 2), Nilai 6 (frek 4), Nilai 7 (frek 6), Nilai 8 (frek 5), Nilai 9 (frek 3).\nBanyak siswa yang mendapat nilai di atas rata-rata adalah ... siswa.", ["8", "11", "14", "17"], 0, "Mean = (10 + 24 + 42 + 40 + 27) / 20 = 143 / 20 = 7,15. Nilai di atas 7,15 adalah nilai 8 dan 9 sebanyak 5 + 3 = 8 siswa."],
    ["Jika setiap nilai dalam suatu data ditambah dengan 5, maka pernyataan yang benar adalah ...", ["Rata-rata bertambah 5, jangkauan tetap", "Rata-rata tetap, jangkauan bertambah 5", "Rata-rata dan jangkauan bertambah 5", "Rata-rata dan median tetap"], 0, "Penambahan konstanta c pada semua data menaikkan ukuran pemusatan (mean, median, modus) sebesar c, tetapi ukuran penyebaran (jangkauan) tetap."],
    ["Median dari data genap: 8, 5, 9, 6, 10, 7 adalah ...", ["7,0", "7,5", "8,0", "8,5"], 1, "Urutkan: 5, 6, 7, 8, 9, 10. Median = (7 + 8) / 2 = 7,5."],
    ["Lima bilangan asli terurut memiliki median 8 dan modus 6. Jika rata-ratanya 8, bilangan terbesarnya adalah ...", ["9", "10", "11", "12"], 2, "Urutan: 6, 6, 8, d, e (karena modus 6 dan median 8). Jumlah = 5 × 8 = 40 → d + e = 40 - 20 = 20. Agar unik, d = 9 dan e = 11."],
    ["Selisih antara nilai terbesar dan nilai terkecil dalam statistika disebut ...", ["Median", "Kuartil", "Jangkauan", "Simpangan kuartil"], 2, "Jangkauan (range) didefinisikan sebagai selisih antara datum maksimum dan datum minimum."],
    ["Diketahui rata-rata berat badan 6 anak adalah 45 kg. Ketika satu anak keluar dari kelompok, rata-ratanya menjadi 44 kg. Berat badan anak yang keluar adalah ... kg.", ["46", "48", "50", "52"], 2, "Total awal = 6 × 45 = 270 kg; total sisa = 5 × 44 = 220 kg. Berat anak keluar = 270 - 220 = 50 kg."],
    ["Kuartil tengah (Q₂) dari suatu kumpulan data selalu sama dengan nilai ...", ["Mean", "Median", "Modus", "Jangkauan"], 1, "Kuartil kedua (Q₂) membagi data terurut menjadi dua bagian sama besar, sehingga nilainya selalu sama dengan median."]
  ]);

  window.BANK_SOAL_MASTER["kls8_mtk_bab6_sesi2"] = M([
    ["Rata-rata dari lima bilangan: 14, 18, 22, 16, 20 adalah ...", ["17", "18", "19", "20"], 1, "(14 + 18 + 22 + 16 + 20) / 5 = 90 / 5 = 18."],
    ["Data nilai kuis 9 siswa adalah: 60, 75, 80, 65, 90, 70, 85, 75, 80. Median data tersebut adalah ...", ["70", "75", "80", "85"], 1, "Urutkan: 60, 65, 70, 75, 75, 80, 80, 85, 90. Data tengah ke-5 adalah 75."],
    ["Data berikut yang memiliki dua modus (bimodal) adalah ...", ["2, 3, 4, 4, 5, 6", "3, 4, 4, 5, 5, 6", "1, 2, 3, 4, 5, 6", "4, 4, 4, 5, 6, 7"], 1, "Pada data 3, 4, 4, 5, 5, 6, angka 4 dan 5 sama-sama muncul paling banyak yaitu 2 kali."],
    ["Diketahui data: 15, 19, 21, 24, 27, 30, 32, 35, 38. Nilai kuartil bawah (Q₁) dan kuartil atas (Q₃) berturut-turut adalah ...", ["19 dan 32", "20 dan 33,5", "19 dan 33,5", "20 dan 32"], 1, "n = 9, Q₂ = 27 (ke-5). Bawah: {15, 19, 21, 24} → Q₁ = (19+21)/2 = 20. Atas: {30, 32, 35, 38} → Q₃ = (32+35)/2 = 33,5."],
    ["Jangkauan dari data: -5, 8, -2, 12, 0, -9, 6 adalah ...", ["3", "11", "17", "21"], 3, "Nilai terbesar = 12, nilai terkecil = -9. Jangkauan = 12 - (-9) = 21."],
    ["Perhatikan tabel frekuensi:\nSkor 4 (frek 2), Skor 5 (frek 6), Skor 6 (frek 7), Skor 7 (frek 5).\nRata-rata skor tersebut adalah ...", ["5,65", "5,75", "5,85", "6,00"], 1, "Total skor = (4×2) + (5×6) + (6×7) + (7×5) = 8 + 30 + 42 + 35 = 115. Total frek = 20. Mean = 115 / 20 = 5,75."],
    ["Rata-rata nilai kelas 8A yang berjumlah 30 siswa adalah 78, sedangkan rata-rata nilai kelas 8B yang berjumlah 20 siswa adalah 83. Rata-rata gabungan kedua kelas adalah ...", ["79,5", "80,0", "80,5", "81,0"], 1, "((30 × 78) + (20 × 83)) / 50 = (2.340 + 1.660) / 50 = 4.000 / 50 = 80,0."],
    ["Simpangan kuartil dari data: 6, 8, 8, 11, 13, 14, 16, 18 adalah ...", ["3,5", "4,0", "7,0", "8,0"], 0, "Q₁ = (8 + 8)/2 = 8; Q₃ = (14 + 16)/2 = 15. Qd = 1/2 (15 - 8) = 1/2 (7) = 3,5."],
    ["Jumlah umur 5 orang anggota keluarga adalah 140 tahun. Jika rata-rata umur 4 orang di antaranya adalah 27 tahun, umur anggota keluarga yang kelima adalah ... tahun.", ["28", "30", "32", "35"], 2, "Total umur 4 orang = 4 × 27 = 108 tahun. Umur orang ke-5 = 140 - 108 = 32 tahun."],
    ["Jika semua nilai pada suatu data dikalikan 2, maka jangkauan data baru dibandingkan jangkauan data awal menjadi ...", ["Tetap sama", "Bertambah 2", "Menjadi 2 kali lipat", "Menjadi setengahnya"], 2, "Perkalian setiap datum dengan konstanta k akan mengalikan baik ukuran pemusatan maupun ukuran penyebaran (jangkauan) sebesar k kali."],
    ["Median dari data: 3, 7, 5, 9, 4, 8, 6, 10 adalah ...", ["6,0", "6,5", "7,0", "7,5"], 1, "Urutkan: 3, 4, 5, 6, 7, 8, 9, 10. Median = (6 + 7) / 2 = 6,5."],
    ["Pada diagram batang hasil panen padi (dalam ton): Tahun 2021 = 40, Tahun 2022 = 55, Tahun 2023 = 45, Tahun 2024 = 60. Rata-rata hasil panen per tahun adalah ... ton.", ["48", "50", "52", "55"], 1, "(40 + 55 + 45 + 60) / 4 = 200 / 4 = 50 ton."],
    ["Diketahui data terurut: x - 2, x, x + 1, x + 5. Jika median data tersebut adalah 10,5, maka nilai x adalah ...", ["8", "9", "10", "11"], 2, "Median = (x + (x + 1)) / 2 = 10,5 → 2x + 1 = 21 → 2x = 20 → x = 10."],
    ["Jangkauan interkuartil dari data: 20, 21, 25, 28, 30, 34, 36, 40, 42 adalah ...", ["12", "14", "15", "16"], 2, "n = 9, Q₂ = 30. Bawah: {20, 21, 25, 28} → Q₁ = (21+25)/2 = 23. Atas: {34, 36, 40, 42} → Q₃ = (36+40)/2 = 38. H = 38 - 23 = 15."],
    ["Dalam sebuah kelas terdapat 32 siswa. Setelah ulangan, 30 siswa mengikuti ujian susulan/utama dengan rata-rata 75. Kemudian 2 siswa menyusul dan rata-rata seluruh kelas menjadi 76. Rata-rata nilai 2 siswa yang menyusul tersebut adalah ...", ["85", "88", "91", "94"], 2, "Total 32 siswa = 32 × 76 = 2.432; total 30 siswa = 30 × 75 = 2.250. Jumlah nilai 2 siswa = 2.432 - 2.250 = 182 → rata-rata = 182 / 2 = 91."],
    ["Modus dari data tabel frekuensi:\nBerat 40 kg (4 siswa), 42 kg (7 siswa), 44 kg (10 siswa), 46 kg (6 siswa), 48 kg (3 siswa) adalah ...", ["10 kg", "42 kg", "44 kg", "46 kg"], 2, "Modus adalah nilai data yang memiliki frekuensi tertinggi (10 siswa), yaitu berat badan 44 kg."],
    ["Ukuran pemusatan data yang paling tepat digunakan untuk mengetahui ukuran baju yang paling banyak diminati pembeli adalah ...", ["Mean", "Median", "Modus", "Kuartil atas"], 2, "Modus menunjukkan data dengan frekuensi kemunculan paling tinggi (paling banyak diminati)."],
    ["Rata-rata dari bilangan a, b, dan c adalah 12. Jika a + b = 20, maka nilai c adalah ...", ["12", "14", "16", "18"], 2, "(a + b + c) / 3 = 12 → 20 + c = 36 → c = 16."],
    ["Dari 11 data terurut, letak kuartil atas (Q₃) berada pada data ke-...", ["3", "6", "8", "9"], 3, "Rumus letak Q₃ untuk n = 11: data ke- 3/4 (11 + 1) = 3/4 × 12 = data ke-9."],
    ["Empat bilangan memiliki rata-rata 15. Jika tiga bilangan pertama adalah 12, 14, dan 16, maka jangkauan keempat bilangan tersebut adalah ...", ["4", "6", "8", "10"], 1, "Bilangan ke-4 = (4 × 15) - (12 + 14 + 16) = 60 - 42 = 18. Jangkauan = 18 - 12 = 6."]
  ]);

  window.BANK_SOAL_MASTER["kls8_mtk_bab6_sesi3"] = M([
    ["Hasil pengukuran suhu udara (dalam °C) selama 6 hari berturut-turut adalah: 28, 30, 29, 31, 32, 28. Mean dari suhu udara tersebut adalah ... °C.", ["29,33", "29,50", "29,67", "30,00"], 2, "(28 + 30 + 29 + 31 + 32 + 28) / 6 = 178 / 6 = 29,67 °C."],
    ["Median dari data: 25, 20, 30, 15, 35, 25, 40, 20, 30 adalah ...", ["20", "25", "30", "35"], 1, "Urutkan (n = 9): 15, 20, 20, 25, 25, 30, 30, 35, 40. Data tengah ke-5 adalah 25."],
    ["Diketahui data: 4, 7, 5, 7, 6, 8, 5, 7, 9, 5. Nilai modus dari data tersebut adalah ...", ["5", "7", "5 dan 7", "6"], 2, "Angka 5 muncul 3 kali dan angka 7 muncul 3 kali (frekuensi tertinggi sama), sehingga modusnya 5 dan 7."],
    ["Jika jangkauan dari data terurut: 12, 15, 18, 20, 23, x adalah 16, maka nilai x adalah ...", ["26", "28", "30", "32"], 1, "Jangkauan = x - 12 = 16 → x = 16 + 12 = 28."],
    ["Kuartil atas (Q₃) dari data: 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13 adalah ...", ["5", "8", "10", "11"], 3, "n = 11, Q₂ = 8 (data ke-6). Atas: {9, 10, 11, 12, 13} → nilai tengahnya Q₃ = 11."],
    ["Rata-rata nilai ulangan 18 siswa adalah 80. Jika digabung dengan nilai 2 siswa lain, rata-ratanya menjadi 81. Rata-rata nilai kedua siswa tambahan tersebut adalah ...", ["85", "88", "90", "92"], 2, "Total 20 siswa = 20 × 81 = 1.620; total 18 siswa = 18 × 80 = 1.440. Jumlah nilai 2 siswa = 1.620 - 1.440 = 180 → rata-rata = 180 / 2 = 90."],
    ["Perhatikan tabel berikut:\nNilai 5 (frek 4), Nilai 6 (frek 6), Nilai 7 (frek x), Nilai 8 (frek 5).\nJika rata-rata nilai pada tabel adalah 6,5, maka nilai x adalah ...", ["3", "4", "5", "6"], 0, "(20 + 36 + 7x + 40) / (15 + x) = 6,5 → 96 + 7x = 97,5 + 6,5x → 0,5x = 1,5 → x = 3."],
    ["Simpangan kuartil dari data: 12, 14, 16, 18, 20, 22, 24, 26, 28 adalah ...", ["4", "5", "6", "10"], 1, "n = 9, Q₂ = 20. Bawah: {12, 14, 16, 18} → Q₁ = 15. Atas: {22, 24, 26, 28} → Q₃ = 25. Qd = 1/2 (25 - 15) = 5."],
    ["Rata-rata usia 10 pemain cadangan adalah 22 tahun, sedangkan rata-rata usia 15 pemain inti adalah 27 tahun. Rata-rata usia seluruh 25 pemain tersebut adalah ... tahun.", ["24,5", "25,0", "25,5", "26,0"], 1, "((10 × 22) + (15 × 27)) / 25 = (220 + 405) / 25 = 625 / 25 = 25,0 tahun."],
    ["Suatu data memiliki kuartil bawah Q₁ = 32 dan kuartil atas Q₃ = 48. Jangkauan interkuartil data tersebut adalah ...", ["8", "16", "40", "80"], 1, "Jangkauan interkuartil (H) = Q₃ - Q₁ = 48 - 32 = 16."],
    ["Diketahui 6 data terurut: 4, 6, a, b, 12, 15. Jika median data tersebut adalah 9, maka nilai a + b adalah ...", ["16", "17", "18", "19"], 2, "Median data ke-3 dan ke-4: (a + b) / 2 = 9 → a + b = 18."],
    ["Dalam suatu kelas, rata-rata nilai siswa laki-laki adalah 72 dan rata-rata nilai siswa perempuan adalah 80. Jika rata-rata nilai seluruh kelas adalah 75, perbandingan banyak siswa laki-laki dan perempuan adalah ...", ["3 : 5", "5 : 3", "2 : 3", "3 : 2"], 1, "n_L / n_P = (80 - 75) / (75 - 72) = 5 / 3, yaitu 5 : 3."],
    ["Banyaknya siswa yang memperoleh nilai kurang dari 7 pada tabel: Nilai 4 (2), Nilai 5 (5), Nilai 6 (8), Nilai 7 (9), Nilai 8 (6) adalah ... siswa.", ["8", "15", "24", "30"], 1, "Nilai kurang dari 7 adalah nilai 4, 5, dan 6 sebanyak 2 + 5 + 8 = 15 siswa."],
    ["Jika data: 10, 12, 14, 16, 18 masing-masing dikurangi 3, maka median data yang baru adalah ...", ["11", "12", "14", "17"], 0, "Median awal = 14. Setelah dikurangi 3, median baru = 14 - 3 = 11."],
    ["Dari sekumpulan data, nilai tertinggi adalah 94 dan jangkauannya adalah 38. Nilai terendah dari data tersebut adalah ...", ["46", "54", "56", "66"], 2, "Nilai terendah = nilai tertinggi - jangkauan = 94 - 38 = 56."],
    ["Perhatikan data: 8, 9, 7, 6, 8, 10, 7, 9, 8. Nilai yang sama antara mean, median, dan modus pada data tersebut adalah ...", ["7", "8", "8,5", "9"], 1, "Urut: 6, 7, 7, 8, 8, 8, 9, 9, 10. Jumlah = 72 → Mean = 72/9 = 8, Median = 8, Modus = 8."],
    ["Kuartil bawah (Q₁) dari data: 14, 16, 18, 20, 22, 24, 26, 28, 30, 32 adalah ...", ["16", "18", "20", "28"], 1, "n = 10, dibagi dua bagian 5 data: {14, 16, 18, 20, 22} dan {24, 26, 28, 30, 32}. Q₁ adalah nilai tengah bagian bawah = 18."],
    ["Sebuah perusahaan memiliki 5 karyawan dengan gaji masing-masing Rp4.000.000,00 dan 1 manajer dengan gaji Rp16.000.000,00. Rata-rata gaji di perusahaan tersebut adalah ...", ["Rp5.000.000,00", "Rp6.000.000,00", "Rp8.000.000,00", "Rp10.000.000,00"], 1, "((5 × 4.000.000) + 16.000.000) / 6 = 36.000.000 / 6 = Rp6.000.000,00."],
    ["Pada data di soal sebelumnya (5 karyawan bergaji Rp4 juta dan 1 manajer bergaji Rp16 juta), ukuran pemusatan yang lebih mewakili gaji mayoritas pegawai adalah ...", ["Mean", "Median", "Jangkauan", "Kuartil atas"], 1, "Karena terdapat nilai pencilan ekstrem (Rp16 juta), median (Rp4.000.000,00) jauh lebih mewakili gaji mayoritas pegawai dibanding mean (Rp6.000.000,00)."],
    ["Diketahui rata-rata dari 10 bilangan adalah 25. Jika salah satu bilangan diganti dengan angka 45, rata-ratanya menjadi 27. Bilangan yang diganti tersebut adalah ...", ["15", "20", "25", "30"], 2, "Selisih total = (10 × 27) - (10 × 25) = 20. Karena bilangan pengganti 45 menaikkan total sebesar 20, bilangan awal = 45 - 20 = 25."]
  ]);

})();
