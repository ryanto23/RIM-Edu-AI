/**
 * Master Bank Soal & Sistem Pengacak Sesi Tanpa Pengulangan
 * Mata Pelajaran : PJOK (Pendidikan Jasmani, Olahraga, dan Kesehatan) - Kelas 3 SD
 * File           : soal/kls3_pjok_master.js
 */

const MAPEL_PJOK_KLS3 = {
  kode: "pjok",
  nama: "PJOK",
  kelas: 3,
  bab: [
    "Bab 1: Gerak Dasar Lokomotor (Berpindah Tempat)",
    "Bab 2: Gerak Dasar Non-Lokomotor (Di Tempat)",
    "Bab 3: Gerak Dasar Manipulatif (Menggunakan Alat/Bola)",
    "Bab 4: Kebugaran Jasmani & Senam Lantai",
    "Bab 5: Aktivitas Air (Renang & Keselamatan di Air)",
    "Bab 6: Budaya Hidup Sehat & Istirahat"
  ],
  bankSoal: [
    // =========================================================================
    // BAB 1: Gerak Dasar Lokomotor (Berpindah Tempat)
    // =========================================================================
    {
      id: "pjok3_b1_01",
      bab: 1,
      pertanyaan: "Gerakan yang ditandai dengan adanya perpindahan tempat dari satu titik ke titik lain disebut gerak ....",
      pilihan: ["lokomotor", "non-lokomotor", "manipulatif", "statis"],
      jawaban: 0,
      pembahasan: "Gerak lokomotor adalah gerak berpindah tempat, seperti berjalan, berlari, dan melompat."
    },
    {
      id: "pjok3_b1_02",
      bab: 1,
      pertanyaan: "Contoh gerak dasar lokomotor dalam kehidupan sehari-hari adalah ....",
      pilihan: ["berjalan dan berlari", "membungkuk dan memutar", "menekuk lutut di tempat", "mengayun lengan di tempat"],
      jawaban: 0,
      pembahasan: "Berjalan dan berlari menyebabkan tubuh berpindah tempat sehingga termasuk gerak lokomotor."
    },
    {
      id: "pjok3_b1_03",
      bab: 1,
      pertanyaan: "Saat berjalan tegak ke depan, pandangan mata sebaiknya mengarah ke ....",
      pilihan: ["depan", "bawah terus-menerus", "samping kiri", "atas langit"],
      jawaban: 0,
      pembahasan: "Pandangan lurus ke depan menjaga keseimbangan dan menghindari rintangan saat berjalan."
    },
    {
      id: "pjok3_b1_04",
      bab: 1,
      pertanyaan: "Perbedaan utama antara berjalan dan berlari terletak pada ....",
      pilihan: ["ada saat kedua kaki melayang di udara saat berlari", "posisi kepala menunduk", "tangan tidak ikut diayun", "dilakukan sambil duduk"],
      jawaban: 0,
      pembahasan: "Saat berlari ada fase melayang di udara, sedangkan saat berjalan salah satu kaki selalu menapak tanah."
    },
    {
      id: "pjok3_b1_05",
      bab: 1,
      pertanyaan: "Gerakan menirukan katak bergerak ke depan dilakukan dengan cara ....",
      pilihan: ["meloncat dengan dua kaki", "merayap di tanah", "berjalan jinjit", "berguling ke samping"],
      jawaban: 0,
      pembahasan: "Katak bergerak berpindah tempat dengan meloncat menggunakan tumpuan dua kaki."
    },
    {
      id: "pjok3_b1_06",
      bab: 1,
      pertanyaan: "Lari zig-zag adalah berlari dengan arah ....",
      pilihan: ["berkelok-kelok", "lurus ke depan", "mundur ke belakang", "berputar di tempat"],
      jawaban: 0,
      pembahasan: "Lari zig-zag melatih kelincahan dengan bergerak berkelok-kelok melewati rintangan."
    },
    {
      id: "pjok3_b1_07",
      bab: 1,
      pertanyaan: "Saat melakukan pendaratan setelah melompat, posisi kedua lutut sebaiknya ....",
      pilihan: ["sedikit ditekuk (mengeper)", "kaku dan lurus", "dikunci rapat", "disilangkan"],
      jawaban: 0,
      pembahasan: "Lutut sedikit ditekuk saat mendarat berfungsi meredam benturan agar tidak cedera."
    },
    {
      id: "pjok3_b1_08",
      bab: 1,
      pertanyaan: "Permainan tradisional yang banyak menggunakan gerakan melompat dengan satu kaki adalah ....",
      pilihan: ["engklek (sunda manda)", "petak umpet", "congklak", "ular naga"],
      jawaban: 0,
      pembahasan: "Permainan engklek dilakukan dengan melompat menggunakan satu kaki dari satu kotak ke kotak lain."
    },
    {
      id: "pjok3_b1_09",
      bab: 1,
      pertanyaan: "Saat berlari cepat, ayunan kedua lengan berada di samping badan dengan siku ....",
      pilihan: ["ditekuk", "lurus kaku ke bawah", "diangkat ke atas kepala", "disilangkan di dada"],
      jawaban: 0,
      pembahasan: "Siku ditekuk sekitar 90 derajat dan diayun seirama dengan langkah kaki untuk menambah kecepatan."
    },
    {
      id: "pjok3_b1_10",
      bab: 1,
      pertanyaan: "Berjalan di atas balok titian bertujuan untuk melatih ....",
      pilihan: ["keseimbangan tubuh", "kekuatan otot tangan", "kelenturan leher", "kecepatan melempar"],
      jawaban: 0,
      pembahasan: "Berjalan di atas garis lurus atau balok titian melatih keseimbangan tubuh."
    },

    // =========================================================================
    // BAB 2: Gerak Dasar Non-Lokomotor (Di Tempat)
    // =========================================================================
    {
      id: "pjok3_b2_01",
      bab: 2,
      pertanyaan: "Gerakan anggota tubuh yang dilakukan tanpa berpindah tempat disebut gerak ....",
      pilihan: ["non-lokomotor", "lokomotor", "manipulatif", "atletik"],
      jawaban: 0,
      pembahasan: "Gerak non-lokomotor dilakukan di tempat tanpa berpindah posisi, seperti memutar, membungkuk, dan menekuk."
    },
    {
      id: "pjok3_b2_02",
      bab: 2,
      pertanyaan: "Berikut ini yang merupakan contoh gerak non-lokomotor adalah ....",
      pilihan: ["memutar pinggang dan menekuk lutut", "berlari mengelilingi lapangan", "melompati kardus", "berjalan cepat"],
      jawaban: 0,
      pembahasan: "Memutar pinggang dan menekuk lutut dilakukan di tempat tanpa berpindah tempat."
    },
    {
      id: "pjok3_b2_03",
      bab: 2,
      pertanyaan: "Sebelum melakukan olahraga inti, kita wajib melakukan pemanasan agar ....",
      pilihan: ["otot siap dan terhindar dari cedera", "tubuh cepat lelah", "baju cepat kotor", "langsung berkeringat banyak"],
      jawaban: 0,
      pembahasan: "Pemanasan melemaskan otot dan sendi sehingga mencegah kram atau cedera saat berolahraga."
    },
    {
      id: "pjok3_b2_04",
      bab: 2,
      pertanyaan: "Gerakan menolehkan kepala ke kiri dan ke kanan melatih kelenturan otot ....",
      pilihan: ["leher", "kaki", "perut", "jari tangan"],
      jawaban: 0,
      pembahasan: "Menoleh ke kiri dan kanan meregangkan dan melenturkan otot leher."
    },
    {
      id: "pjok3_b2_05",
      bab: 2,
      pertanyaan: "Sikap kapal terbang dilakukan dengan berdiri menggunakan .... sebagai tumpuan.",
      pilihan: ["satu kaki", "dua kaki", "kedua tangan", "lutut"],
      jawaban: 0,
      pembahasan: "Sikap kapal terbang bertumpu pada satu kaki dengan kedua lengan direntangkan ke samping."
    },
    {
      id: "pjok3_b2_06",
      bab: 2,
      pertanyaan: "Gerakan membungkukkan badan hingga ujung jari tangan menyentuh ujung kaki melatih kelenturan ....",
      pilihan: ["pinggang dan punggung", "mata", "telinga", "telapak tangan"],
      jawaban: 0,
      pembahasan: "Membungkuk ke depan meregangkan otot pinggang, punggung, dan paha belakang."
    },
    {
      id: "pjok3_b2_07",
      bab: 2,
      pertanyaan: "Mengayunkan kedua lengan ke depan dan ke belakang secara bergantian termasuk gerak ....",
      pilihan: ["non-lokomotor", "lokomotor", "manipulatif", "renang"],
      jawaban: 0,
      pembahasan: "Mengayun lengan dilakukan di tempat tanpa berpindah posisi."
    },
    {
      id: "pjok3_b2_08",
      bab: 2,
      pertanyaan: "Gerakan memutar kedua lengan ke depan dan belakang bermanfaat untuk melemaskan sendi ....",
      pilihan: ["bahu", "lutut", "pergelangan kaki", "leher"],
      jawaban: 0,
      pembahasan: "Memutar lengan melatih kelenturan dan kekuatan sendi bahu."
    },
    {
      id: "pjok3_b2_09",
      bab: 2,
      pertanyaan: "Saat melakukan gerakan menekuk satu lutut ke depan dada, pandangan mata diarahkan ke ....",
      pilihan: ["depan agar seimbang", "bawah kaki", "belakang", "pejamkan mata"],
      jawaban: 0,
      pembahasan: "Menjaga pandangan lurus ke depan membantu keseimbangan saat berdiri satu kaki."
    },
    {
      id: "pjok3_b2_10",
      bab: 2,
      pertanyaan: "Setelah selesai berolahraga, kegiatan yang sebaiknya dilakukan adalah ....",
      pilihan: ["pendinginan (cooling down)", "langsung tidur telentang", "minum air es berlebihan sekaligus", "langsung berlari kencang"],
      jawaban: 0,
      pembahasan: "Pendinginan bertujuan menurunkan denyut jantung dan melemaskan otot secara perlahan."
    },

    // =========================================================================
    // BAB 3: Gerak Dasar Manipulatif (Menggunakan Alat/Bola)
    // =========================================================================
    {
      id: "pjok3_b3_01",
      bab: 3,
      pertanyaan: "Gerak dasar yang dilakukan dengan menggunakan alat atau objek tertentu seperti bola disebut gerak ....",
      pilihan: ["manipulatif", "lokomotor", "non-lokomotor", "keseimbangan"],
      jawaban: 0,
      pembahasan: "Gerak manipulatif melibatkan penguasaan alat/objek, misalnya melempar, menangkap, menendang, dan memukul bola."
    },
    {
      id: "pjok3_b3_02",
      bab: 3,
      pertanyaan: "Contoh gerak dasar manipulatif dalam permainan sepak bola adalah ....",
      pilihan: ["menendang dan menggiring bola", "berlari tanpa bola", "meregangkan tangan", "melompat di tempat"],
      jawaban: 0,
      pembahasan: "Menendang dan menggiring bola adalah keterampilan mengolah objek (bola)."
    },
    {
      id: "pjok3_b3_03",
      bab: 3,
      pertanyaan: "Saat menangkap bola yang datang setinggi dada, posisi kedua telapak tangan membentuk ....",
      pilihan: ["mangkuk terbuka menghadap bola", "kepalan tinju", "lurus ke bawah", "diletakkan di pinggang"],
      jawaban: 0,
      pembahasan: "Membentuk mangkuk dengan jari terbuka memudahkan bola masuk dan tertangkap aman."
    },
    {
      id: "pjok3_b3_04",
      bab: 3,
      pertanyaan: "Dalam permainan bola kasti, alat yang digunakan untuk memukul bola terbuat dari ....",
      pilihan: ["kayu", "besi berat", "kaca", "batu"],
      jawaban: 0,
      pembahasan: "Pemukul bola kasti terbuat dari kayu yang ringan dan kuat."
    },
    {
      id: "pjok3_b3_05",
      bab: 3,
      pertanyaan: "Gerakan memantul-mantulkan bola ke lantai dalam permainan bola basket disebut ....",
      pilihan: ["dribbling (menggiring)", "shooting", "heading", "smash"],
      jawaban: 0,
      pembahasan: "Memantulkan bola ke lantai dengan satu tangan disebut dribbling."
    },
    {
      id: "pjok3_b3_06",
      bab: 3,
      pertanyaan: "Agar lemparan bola menyusur tanah tepat sasaran, arah ayunan tangan adalah dari ....",
      pilihan: ["belakang ke depan bawah", "atas kepala ke langit", "samping ke belakang", "dada ke atas"],
      jawaban: 0,
      pembahasan: "Lemparan menyusur tanah (menggelinding) diayunkan dari belakang ke arah bawah depan."
    },
    {
      id: "pjok3_b3_07",
      bab: 3,
      pertanyaan: "Bagian kaki yang paling sering digunakan untuk mengoper bola jarak dekat secara akurat adalah ....",
      pilihan: ["kaki bagian dalam", "tumit", "ujung jari kaki", "lutut"],
      jawaban: 0,
      pembahasan: "Kaki bagian dalam memiliki bidang permukaan luas sehingga operan bola lebih terarah."
    },
    {
      id: "pjok3_b3_08",
      bab: 3,
      pertanyaan: "Saat akan menangkap bola yang melambung tinggi, pandangan mata harus tertuju pada ....",
      pilihan: ["arah datangnya bola", "teman di samping", "garis lapangan", "sepatu sendiri"],
      jawaban: 0,
      pembahasan: "Fokus melihat arah datangnya bola memastikan waktu tangkapan tepat."
    },
    {
      id: "pjok3_b3_09",
      bab: 3,
      pertanyaan: "Permainan yang menggunakan gerak manipulatif melempar dan menangkap bola besar ke dalam ring adalah ....",
      pilihan: ["bola basket", "bulu tangkis", "tenis meja", "lari estafet"],
      jawaban: 0,
      pembahasan: "Bola basket menggunakan keterampilan melempar, menangkap, memantulkan, dan memasukkan bola ke ring."
    },
    {
      id: "pjok3_b3_10",
      bab: 3,
      pertanyaan: "Saat bermain lempar tangkap bola bersama teman, sikap yang harus dijaga adalah ....",
      pilihan: ["kerja sama dan sportivitas", "egois ingin menang sendiri", "marah jika teman gagal menangkap", "melempar sekuat tenaga ke wajah"],
      jawaban: 0,
      pembahasan: "Kerja sama, hati-hati, dan sportivitas membuat permainan aman dan menyenangkan."
    },

    // =========================================================================
    // BAB 4: Kebugaran Jasmani & Senam Lantai
    // =========================================================================
    {
      id: "pjok3_b4_01",
      bab: 4,
      pertanyaan: "Alas empuk yang digunakan untuk melakukan gerakan senam lantai agar aman adalah ....",
      pilihan: ["matras", "karpet tipis", "ubin keramik", "papan kayu"],
      jawaban: 0,
      pembahasan: "Matras berfungsi melindungi tubuh dari benturan lantai saat senam lantai."
    },
    {
      id: "pjok3_b4_02",
      bab: 4,
      pertanyaan: "Latihan push-up bermanfaat untuk melatih kekuatan otot ....",
      pilihan: ["lengan dan bahu", "leher", "betis", "jari kaki"],
      jawaban: 0,
      pembahasan: "Push-up melatih kekuatan otot lengan, bahu, dan dada."
    },
    {
      id: "pjok3_b4_03",
      bab: 4,
      pertanyaan: "Saat melakukan gerak berguling ke depan (forward roll), bagian tubuh yang pertama menyentuh matras setelah kedua tangan adalah ....",
      pilihan: ["tengkuk / bahu belakang", "dahi", "ubun-ubun kepala", "hidung"],
      jawaban: 0,
      pembahasan: "Dagu ditempelkan ke dada sehingga tengkuk/pundak belakang yang menyentuh matras, bukan ubun-ubun kepala."
    },
    {
      id: "pjok3_b4_04",
      bab: 4,
      pertanyaan: "Latihan lompat tali (skipping) bermanfaat untuk melatih kekuatan otot ....",
      pilihan: ["tungkai / kaki", "leher", "punggung", "telinga"],
      jawaban: 0,
      pembahasan: "Melompat berulang kali saat skipping memperkuat otot kaki dan daya tahan jantung."
    },
    {
      id: "pjok3_b4_05",
      bab: 4,
      pertanyaan: "Latihan sit-up bermanfaat untuk melatih kekuatan otot ....",
      pilihan: ["perut", "tangan", "betis", "leher"],
      jawaban: 0,
      pembahasan: "Gerakan bangun dari posisi tidur telentang (sit-up) melatih otot perut."
    },
    {
      id: "pjok3_b4_06",
      bab: 4,
      pertanyaan: "Sikap lilin adalah gerakan senam lantai dengan posisi kedua kaki ....",
      pilihan: ["diangkat lurus rapat ke atas", "dibuka lebar ke samping", "ditekuk menyentuh lantai", "disilangkan di depan"],
      jawaban: 0,
      pembahasan: "Pada sikap lilin, pinggang ditopang kedua tangan dan kedua kaki lurus ke atas seperti lilin."
    },
    {
      id: "pjok3_b4_07",
      bab: 4,
      pertanyaan: "Kemampuan tubuh melakukan aktivitas sehari-hari tanpa mengalami kelelahan yang berarti disebut ....",
      pilihan: ["kebugaran jasmani", "kelincahan", "kecepatan", "keseimbangan"],
      jawaban: 0,
      pembahasan: "Kebugaran jasmani membuat tubuh tetap bugar dan tidak mudah lelah."
    },
    {
      id: "pjok3_b4_08",
      bab: 4,
      pertanyaan: "Senam irama adalah gerakan senam yang dilakukan dengan mengikuti iringan ....",
      pilihan: ["musik atau hitungan", "peluit panjang saja", "suara petir", "keheningan tanpa hitungan"],
      jawaban: 0,
      pembahasan: "Senam irama memadukan gerakan tubuh dengan irama musik, ketukan, atau hitungan."
    },
    {
      id: "pjok3_b4_09",
      bab: 4,
      pertanyaan: "Gerakan berjalan seperti kepiting (merangkak terbalik) bertumpu pada ....",
      pilihan: ["kedua telapak tangan dan kedua telapak kaki", "perut dan dada", "lutut dan siku", "kepala dan bahu"],
      jawaban: 0,
      pembahasan: "Jalan kepiting bertumpu pada kedua tangan dan kedua kaki dengan perut menghadap ke atas."
    },
    {
      id: "pjok3_b4_10",
      bab: 4,
      pertanyaan: "Melakukan gerakan guling depan sebaiknya didampingi oleh ....",
      pilihan: ["guru olahraga", "adik kecil", "teman yang belum bisa", "dilakukan sendirian tanpa matras"],
      jawaban: 0,
      pembahasan: "Bimbingan guru olahraga memastikan teknik benar dan mencegah cedera leher."
    },

    // =========================================================================
    // BAB 5: Aktivitas Air (Renang & Keselamatan di Air)
    // =========================================================================
    {
      id: "pjok3_b5_01",
      bab: 5,
      pertanyaan: "Sebelum masuk ke kolam renang, kita harus melakukan .... terlebih dahulu.",
      pilihan: ["pemanasan", "makan kenyang sekali", "tidur di pinggir kolam", "berlari-lari di tepi kolam yang licin"],
      jawaban: 0,
      pembahasan: "Pemanasan mencegah kram otot saat berada di dalam air."
    },
    {
      id: "pjok3_b5_02",
      bab: 5,
      pertanyaan: "Alat bantu keselamatan bagi pemula yang belum mahir berenang adalah ....",
      pilihan: ["pelampung", "sepatu bola", "raket", "tongkat kayu"],
      jawaban: 0,
      pembahasan: "Pelampung atau ban renang membantu tubuh tetap mengapung di permukaan air."
    },
    {
      id: "pjok3_b5_03",
      bab: 5,
      pertanyaan: "Mengapa kita dilarang berlari-lari di pinggir kolam renang?",
      pilihan: ["Karena lantai licin dan berbahaya jika terpeleset", "Karena air kolam bisa tumpah", "Karena membuat kolam cepat kotor", "Karena dilarang memakai baju renang"],
      jawaban: 0,
      pembahasan: "Tepi kolam yang basah sangat licin sehingga berlari dapat menyebabkan terjatuh dan cedera."
    },
    {
      id: "pjok3_b5_04",
      bab: 5,
      pertanyaan: "Latihan pengenalan air sebelum belajar berenang contohnya adalah ....",
      pilihan: ["berjalan di kolam dangkal dan membasahi wajah", "langsung melompat ke kolam paling dalam", "menyelam selama 5 menit", "bermain dorong-dorongan teman"],
      jawaban: 0,
      pembahasan: "Pengenalan air dimulai dari kolam dangkal agar tubuh beradaptasi dengan suhu dan tekanan air."
    },
    {
      id: "pjok3_b5_05",
      bab: 5,
      pertanyaan: "Gerakan meluncur di air diawali dengan menolakkan .... pada dinding kolam.",
      pilihan: ["salah satu atau kedua telapak kaki", "kepala", "kedua tangan", "punggung"],
      jawaban: 0,
      pembahasan: "Meluncur dimulai dengan tolakan kaki di dinding kolam dan kedua lengan lurus ke depan."
    },
    {
      id: "pjok3_b5_06",
      bab: 5,
      pertanyaan: "Saat berlatih mengambil napas di dalam air, udara dibuang melalui ....",
      pilihan: ["mulut atau hidung di dalam air", "telinga", "mata", "tangan"],
      jawaban: 0,
      pembahasan: "Udara dihirup lewat mulut di atas permukaan air, lalu diembuskan perlahan di dalam air."
    },
    {
      id: "pjok3_b5_07",
      bab: 5,
      pertanyaan: "Pakaian yang paling tepat digunakan saat berenang adalah ....",
      pilihan: ["pakaian renang", "seragam sekolah", "jaket tebal", "celana jeans"],
      jawaban: 0,
      pembahasan: "Pakaian renang berbahan ringan dan elastis sehingga memudahkan gerakan di air."
    },
    {
      id: "pjok3_b5_08",
      bab: 5,
      pertanyaan: "Untuk melindungi mata dari iritasi air kolam renang, sebaiknya memakai ....",
      pilihan: ["kacamata renang", "kacamata hitam biasa", "topi kertas", "penutup telinga saja"],
      jawaban: 0,
      pembahasan: "Kacamata renang melindungi mata dari kaporit dan membantu melihat jelas di dalam air."
    },
    {
      id: "pjok3_b5_09",
      bab: 5,
      pertanyaan: "Anak-anak kelas 3 SD sebaiknya berlatih renang di kolam yang ....",
      pilihan: ["dangkal dan diawasi orang dewasa/guru", "sangat dalam", "berarus deras", "sepi tanpa pengawas"],
      jawaban: 0,
      pembahasan: "Keselamatan di air wajib diutamakan dengan memilih kolam dangkal dan dalam pengawasan."
    },
    {
      id: "pjok3_b5_10",
      bab: 5,
      pertanyaan: "Setelah selesai berenang, kita harus segera membilas tubuh menggunakan ....",
      pilihan: ["air bersih dan sabun", "air kolam lagi", "handuk kotor", "minyak kayu putih"],
      jawaban: 0,
      pembahasan: "Membilas tubuh dengan air bersih dan sabun menghilangkan sisa kaporit pada kulit dan rambut."
    },

    // =========================================================================
    // BAB 6: Budaya Hidup Sehat & Istirahat
    // =========================================================================
    {
      id: "pjok3_b6_01",
      bab: 6,
      pertanyaan: "Istirahat yang paling baik untuk memulihkan tenaga tubuh dan pikiran adalah ....",
      pilihan: ["tidur", "bermain game semalaman", "menonton televisi hingga larut", "berlari-lari"],
      jawaban: 0,
      pembahasan: "Tidur mengistirahatkan seluruh organ tubuh dan memulihkan energi."
    },
    {
      id: "pjok3_b6_02",
      bab: 6,
      pertanyaan: "Lama waktu tidur malam yang baik untuk anak usia sekolah dasar adalah sekitar ....",
      pilihan: ["8 sampai 10 jam", "2 sampai 3 jam", "15 jam", "4 jam saja"],
      jawaban: 0,
      pembahasan: "Anak usia SD membutuhkan tidur 8–10 jam per hari untuk pertumbuhan dan konsentrasi belajar."
    },
    {
      id: "pjok3_b6_03",
      bab: 6,
      pertanyaan: "Sebelum tidur malam, hal baik yang harus kita lakukan adalah ....",
      pilihan: ["menggosok gigi serta mencuci kaki dan tangan", "makan permen manis yang banyak", "memakai sepatu di tempat tidur", "bermain bola di kamar"],
      jawaban: 0,
      pembahasan: "Menggosok gigi dan mencuci kaki/tangan menjaga kebersihan tubuh selama tidur."
    },
    {
      id: "pjok3_b6_04",
      bab: 6,
      pertanyaan: "Waktu luang di sekolah saat jam istirahat sebaiknya dimanfaatkan untuk ....",
      pilihan: ["makan bekal sehat atau bermain ringan bersama teman", "tidur di lantai kelas", "bertengkar dengan teman", "membuang sampah sembarangan"],
      jawaban: 0,
      pembahasan: "Jam istirahat digunakan untuk makan sehat, minum, dan menyegarkan pikiran."
    },
    {
      id: "pjok3_b6_05",
      bab: 6,
      pertanyaan: "Makanan bergizi seimbang mengandung karbohidrat, protein, lemak, vitamin, dan mineral. Contoh sumber karbohidrat adalah ....",
      pilihan: ["nasi, jagung, dan roti", "ikan dan telur", "bayam dan kangkung", "apel dan jeruk"],
      jawaban: 0,
      pembahasan: "Nasi, jagung, roti, dan kentang adalah sumber karbohidrat sebagai penghasil tenaga."
    },
    {
      id: "pjok3_b6_06",
      bab: 6,
      pertanyaan: "Sayuran dan buah-buahan banyak mengandung .... yang menjaga daya tahan tubuh.",
      pilihan: ["vitamin dan serat", "gula buatan", "pewarna", "lemak jenuh"],
      jawaban: 0,
      pembahasan: "Vitamin dan serat pada sayur dan buah membantu pencernaan dan daya tahan tubuh."
    },
    {
      id: "pjok3_b6_07",
      bab: 6,
      pertanyaan: "Dalam sehari, kita dianjurkan minum air putih paling sedikit .... gelas.",
      pilihan: ["6 sampai 8 gelas", "1 gelas saja", "20 gelas sekaligus", "tidak perlu minum"],
      jawaban: 0,
      pembahasan: "Minum 6–8 gelas air putih per hari mencegah tubuh dari dehidrasi (kekurangan cairan)."
    },
    {
      id: "pjok3_b6_08",
      bab: 6,
      pertanyaan: "Akibat jika seseorang sering tidur terlalu larut malam (begadang) adalah ....",
      pilihan: ["mengantuk dan sulit konsentrasi di sekolah", "tubuh menjadi sangat kuat", "nilai ulangan pasti bagus", "mata menjadi lebih segar"],
      jawaban: 0,
      pembahasan: "Kurang tidur membuat tubuh lemas, mengantuk, dan sulit fokus saat belajar."
    },
    {
      id: "pjok3_b6_09",
      bab: 6,
      pertanyaan: "Pakaian yang basah karena keringat setelah berolahraga harus segera ....",
      pilihan: ["diganti dengan pakaian yang bersih dan kering", "dipakai terus sampai malam", "disimpan di dalam tas", "disetrika langsung saat dipakai"],
      jawaban: 0,
      pembahasan: "Mengganti pakaian berkeringat mencegah biang keringat, jamur kulit, dan masuk angin."
    },
    {
      id: "pjok3_b6_10",
      bab: 6,
      pertanyaan: "Menjaga kebersihan lingkungan rumah dapat dilakukan dengan cara ....",
      pilihan: ["menyapu halaman dan membuang sampah pada tempatnya", "menumpuk sampah di selokan", "membiarkan genangan air kotor", "mencoret-coret tembok"],
      jawaban: 0,
      pembahasan: "Lingkungan bersih mencegah berkembangnya nyamuk dan kuman penyakit."
    }
  ]
};

/**
 * ============================================================================
 * SISTEM PENGACAK SOAL PER SESI (ACAK SEKALI MASUK & TANPA PENGULANGAN)
 * ============================================================================
 * - Menggunakan key localStorage terpisah ("used_soal_pjok_kls3") agar
 *   riwayat soal PJOK tidak bentrok dengan mapel lain.
 * - Setiap masuk sesi, soal diacak 1 kali dan soal yang sudah muncul tidak akan
 *   keluar lagi di sesi berikutnya sampai seluruh 60 soal habis terpakai.
 */
class SesiSoalPjokManager {
  constructor(bankSoal, storageKey = "used_soal_pjok_kls3") {
    this.bankSoal = bankSoal;
    this.storageKey = storageKey;
  }

  getUsedIds() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      if (!this._memoryUsed) this._memoryUsed = [];
      return this._memoryUsed;
    }
  }

  saveUsedIds(ids) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(ids));
    } catch (e) {
      this._memoryUsed = ids;
    }
  }

  resetHistory() {
    this.saveUsedIds([]);
  }

  shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  shuffleOptions(soalObj) {
    const indexedOptions = soalObj.pilihan.map((teks, idx) => ({
      teks,
      isCorrect: idx === soalObj.jawaban
    }));
    const shuffled = this.shuffleArray(indexedOptions);
    return {
      ...soalObj,
      pilihan: shuffled.map(item => item.teks),
      jawaban: shuffled.findIndex(item => item.isCorrect)
    };
  }

  /**
   * Mengambil soal acak sekali masuk sesi & dijamin berbeda dari sesi sebelumnya.
   * @param {number} jumlahSoal - Jumlah soal per sesi (default: 10)
   * @param {number|null} filterBab - Opsional: 1-6 untuk bab tertentu, null untuk semua bab
   * @param {boolean} acakPilihan - Default true, ikut mengacak posisi A/B/C/D
   */
  mulaiSesiBaru(jumlahSoal = 10, filterBab = null, acakPilihan = true) {
    let kandidatSoal = this.bankSoal;

    if (filterBab !== null) {
      kandidatSoal = kandidatSoal.filter(s => s.bab === filterBab);
    }

    let usedIds = this.getUsedIds();
    let soalTersedia = kandidatSoal.filter(s => !usedIds.includes(s.id));

    // Jika sisa soal belum terpakai kurang dari jumlahSoal, reset riwayat bab tersebut
    if (soalTersedia.length < jumlahSoal) {
      const kandidatIds = new Set(kandidatSoal.map(s => s.id));
      usedIds = usedIds.filter(id => !kandidatIds.has(id));
      soalTersedia = [...kandidatSoal];
    }

    const soalTerpilih = this.shuffleArray(soalTersedia).slice(0, jumlahSoal);

    // Simpan ID soal yang baru dipakai agar sesi berikutnya tidak mengulang soal yang sama
    const newUsedIds = [...usedIds, ...soalTerpilih.map(s => s.id)];
    this.saveUsedIds(newUsedIds);

    return acakPilihan
      ? soalTerpilih.map(s => this.shuffleOptions(s))
      : soalTerpilih;
  }
}

const sesiPjokKls3 = new SesiSoalPjokManager(MAPEL_PJOK_KLS3.bankSoal);

/**
 * Helper function sekali panggil saat masuk sesi kuis PJOK:
 * Contoh: const soalSesiIni = getSoalSesiPjok(10);
 */
function getSoalSesiPjok(jumlahSoal = 10, bab = null) {
  return sesiPjokKls3.mulaiSesiBaru(jumlahSoal, bab, true);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    MAPEL_PJOK_KLS3,
    SesiSoalPjokManager,
    sesiPjokKls3,
    getSoalSesiPjok
  };
} else if (typeof window !== "undefined") {
  window.MAPEL_PJOK_KLS3 = MAPEL_PJOK_KLS3;
  window.sesiPjokKls3 = sesiPjokKls3;
  window.getSoalSesiPjok = getSoalSesiPjok;
}
