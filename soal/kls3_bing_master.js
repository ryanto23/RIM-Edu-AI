/**
 * Master Bank Soal & Sistem Pengacak Sesi Tanpa Pengulangan
 * Mata Pelajaran : Bahasa Inggris (Kelas 3 SD)
 * File           : soal/kls3_binggris_master.js
 */

const MAPEL_BINGGRIS_KLS3 = {
  kode: "binggris",
  nama: "Bahasa Inggris",
  kelas: 3,
  bab: [
    "Unit 1: Greetings & Introduction (Sapaan & Perkenalan)",
    "Unit 2: Numbers & Colors (Angka & Warna)",
    "Unit 3: Family & Friends (Keluarga & Teman)",
    "Unit 4: Animals & Nature (Hewan & Alam)",
    "Unit 5: Food & Drinks (Makanan & Minuman)",
    "Unit 6: Daily Activities & Hobbies (Kegiatan Sehari-hari & Hobi)"
  ],
  bankSoal: [
    // =========================================================================
    // UNIT 1: Greetings & Introduction (Sapaan & Perkenalan)
    // =========================================================================
    {
      id: "en3_u1_01",
      bab: 1,
      pertanyaan: "When you meet your teacher at 7:00 AM, you say ....",
      pilihan: ["Good morning", "Good night", "Good evening", "Good afternoon"],
      jawaban: 0,
      pembahasan: "Pukul 07.00 pagi menggunakan sapaan 'Good morning' (Selamat pagi)."
    },
    {
      id: "en3_u1_02",
      bab: 1,
      pertanyaan: "Rani: 'How are you today?'
Siti: '....'",
      pilihan: ["I am fine, thank you", "My name is Siti", "I am nine years old", "Good bye"],
      jawaban: 0,
      pembahasan: "'How are you?' menanyakan kabar, dijawab dengan 'I am fine, thank you'."
    },
    {
      id: "en3_u1_03",
      bab: 1,
      pertanyaan: "Before going to sleep at night, we say .... to our parents.",
      pilihan: ["Good night", "Good morning", "Good afternoon", "See you tomorrow morning"],
      jawaban: 0,
      pembahasan: "'Good night' digunakan saat berpisah atau hendak tidur di malam hari."
    },
    {
      id: "en3_u1_04",
      bab: 1,
      pertanyaan: "Arrange these words into a good sentence: 'name - is - My - Budi'",
      pilihan: ["My name is Budi", "Budi is name My", "Is Budi My name", "My Budi is name"],
      jawaban: 0,
      pembahasan: "Susunan kalimat perkenalan diri yang benar adalah 'My name is Budi'."
    },
    {
      id: "en3_u1_05",
      bab: 1,
      pertanyaan: "Andi: 'Nice to meet you, Edo.'
Edo: '....'",
      pilihan: ["Nice to meet you, too", "I am fine", "You are welcome", "Thank you"],
      jawaban: 0,
      pembahasan: "Ungkapan 'Nice to meet you' dibalas dengan 'Nice to meet you, too'."
    },
    {
      id: "en3_u1_06",
      bab: 1,
      pertanyaan: "When someone helps you, you should say ....",
      pilihan: ["Thank you", "I am sorry", "Good bye", "Excuse me"],
      jawaban: 0,
      pembahasan: "'Thank you' (Terima kasih) diucapkan saat menerima bantuan."
    },
    {
      id: "en3_u1_07",
      bab: 1,
      pertanyaan: "A: '.... is your name?'
B: 'My name is Aisyah.'",
      pilihan: ["What", "Where", "Who", "When"],
      jawaban: 0,
      pembahasan: "Kata tanya untuk menanyakan nama adalah 'What' (What is your name?)."
    },
    {
      id: "en3_u1_08",
      bab: 1,
      pertanyaan: "You accidentally step on your friend's foot. You say ....",
      pilihan: ["I am sorry", "Thank you", "Good luck", "You are welcome"],
      jawaban: 0,
      pembahasan: "'I am sorry' (Maafkan saya) digunakan ketika melakukan kesalahan."
    },
    {
      id: "en3_u1_09",
      bab: 1,
      pertanyaan: "We meet our friend at 2:00 PM. We say ....",
      pilihan: ["Good afternoon", "Good morning", "Good night", "Good evening"],
      jawaban: 0,
      pembahasan: "Pukul 14.00 (2:00 PM) masuk waktu siang/sore awal, sehingga menggunakan 'Good afternoon'."
    },
    {
      id: "en3_u1_10",
      bab: 1,
      pertanyaan: "'Where do you live?' in Indonesian means ....",
      pilihan: ["Di mana kamu tinggal?", "Siapa namamu?", "Berapa umurmu?", "Apa hobimu?"],
      jawaban: 0,
      pembahasan: "'Where do you live?' artinya menanyakan tempat tinggal."
    },

    // =========================================================================
    // UNIT 2: Numbers & Colors (Angka & Warna)
    // =========================================================================
    {
      id: "en3_u2_01",
      bab: 2,
      pertanyaan: "Ten plus five equals .... (10 + 5 = ...)",
      pilihan: ["fifteen", "fourteen", "fifty", "five"],
      jawaban: 0,
      pembahasan: "10 + 5 = 15. Bahasa Inggris dari 15 adalah 'fifteen'."
    },
    {
      id: "en3_u2_02",
      bab: 2,
      pertanyaan: "The color of a ripe banana is ....",
      pilihan: ["yellow", "blue", "purple", "black"],
      jawaban: 0,
      pembahasan: "Pisang yang matang berwarna kuning ('yellow')."
    },
    {
      id: "en3_u2_03",
      bab: 2,
      pertanyaan: "What number comes after nineteen?",
      pilihan: ["twenty", "eighteen", "twelve", "thirty"],
      jawaban: 0,
      pembahasan: "Setelah angka 19 (nineteen) adalah 20 ('twenty')."
    },
    {
      id: "en3_u2_04",
      bab: 2,
      pertanyaan: "The Indonesian flag has two colors. They are .... and ....",
      pilihan: ["red - white", "blue - white", "red - yellow", "green - white"],
      jawaban: 0,
      pembahasan: "Bendera Indonesia berwarna merah ('red') dan putih ('white')."
    },
    {
      id: "en3_u2_05",
      bab: 2,
      pertanyaan: "Twenty minus seven is .... (20 - 7 = ...)",
      pilihan: ["thirteen", "thirty", "three", "seventeen"],
      jawaban: 0,
      pembahasan: "20 - 7 = 13. Bahasa Inggris dari 13 adalah 'thirteen'."
    },
    {
      id: "en3_u2_06",
      bab: 2,
      pertanyaan: "The color of the clear sky during the day is ....",
      pilihan: ["blue", "brown", "grey", "orange"],
      jawaban: 0,
      pembahasan: "Langit cerah di siang hari berwarna biru ('blue')."
    },
    {
      id: "en3_u2_07",
      bab: 2,
      pertanyaan: "How do you write '28' in English?",
      pilihan: ["Twenty-eight", "Twenty-six", "Eighty-two", "Eighteen"],
      jawaban: 0,
      pembahasan: "28 dalam bahasa Inggris ditulis 'Twenty-eight'."
    },
    {
      id: "en3_u2_08",
      bab: 2,
      pertanyaan: "Leaves on the trees are usually ....",
      pilihan: ["green", "pink", "purple", "white"],
      jawaban: 0,
      pembahasan: "Daun di pepohonan umumnya berwarna hijau ('green')."
    },
    {
      id: "en3_u2_09",
      bab: 2,
      pertanyaan: "We have .... fingers on both hands.",
      pilihan: ["ten", "five", "eight", "twelve"],
      jawaban: 0,
      pembahasan: "Kita memiliki 10 ('ten') jari pada kedua tangan."
    },
    {
      id: "en3_u2_10",
      bab: 2,
      pertanyaan: "If we mix red and yellow, we get ....",
      pilihan: ["orange", "green", "blue", "black"],
      jawaban: 0,
      pembahasan: "Campuran warna merah dan kuning menghasilkan warna jingga ('orange')."
    },

    // =========================================================================
    // UNIT 3: Family & Friends (Keluarga & Teman)
    // =========================================================================
    {
      id: "en3_u3_01",
      bab: 3,
      pertanyaan: "My father's father is my ....",
      pilihan: ["grandfather", "uncle", "brother", "cousin"],
      jawaban: 0,
      pembahasan: "Ayah dari ayah kita adalah kakek ('grandfather')."
    },
    {
      id: "en3_u3_02",
      bab: 3,
      pertanyaan: "Mrs. Rina is my mother's sister. She is my ....",
      pilihan: ["aunt", "grandmother", "sister", "niece"],
      jawaban: 0,
      pembahasan: "Saudara perempuan dari ibu adalah bibi/tante ('aunt')."
    },
    {
      id: "en3_u3_03",
      bab: 3,
      pertanyaan: "Mr. Ahmad is my parent. He is a man. He is my ....",
      pilihan: ["father", "mother", "sister", "aunt"],
      jawaban: 0,
      pembahasan: "Orang tua laki-laki adalah ayah ('father')."
    },
    {
      id: "en3_u3_04",
      bab: 3,
      pertanyaan: "The son of my uncle is my ....",
      pilihan: ["cousin", "brother", "nephew", "grandfather"],
      jawaban: 0,
      pembahasan: "Anak dari paman atau bibi disebut sepupu ('cousin')."
    },
    {
      id: "en3_u3_05",
      bab: 3,
      pertanyaan: "'Saudara perempuan' in English is ....",
      pilihan: ["sister", "brother", "mother", "daughter"],
      jawaban: 0,
      pembahasan: "'Sister' berarti saudara perempuan, sedangkan 'brother' saudara laki-laki."
    },
    {
      id: "en3_u3_06",
      bab: 3,
      pertanyaan: "My mother's brother is my ....",
      pilihan: ["uncle", "grandfather", "father", "brother"],
      jawaban: 0,
      pembahasan: "Saudara laki-laki dari ibu adalah paman ('uncle')."
    },
    {
      id: "en3_u3_07",
      bab: 3,
      pertanyaan: "Dina and I study in the same class. She is my ....",
      pilihan: ["classmate", "teacher", "mother", "aunt"],
      jawaban: 0,
      pembahasan: "Teman satu kelas disebut 'classmate'."
    },
    {
      id: "en3_u3_08",
      bab: 3,
      pertanyaan: "Father and mother are our ....",
      pilihan: ["parents", "grandparents", "children", "cousins"],
      jawaban: 0,
      pembahasan: "Ayah dan ibu adalah orang tua ('parents')."
    },
    {
      id: "en3_u3_09",
      bab: 3,
      pertanyaan: "My mother's mother is my ....",
      pilihan: ["grandmother", "aunt", "sister", "mother"],
      jawaban: 0,
      pembahasan: "Ibu dari ibu kita adalah nenek ('grandmother')."
    },
    {
      id: "en3_u3_10",
      bab: 3,
      pertanyaan: "Budi is a boy. He is Mr. Hasan's ....",
      pilihan: ["son", "daughter", "sister", "mother"],
      jawaban: 0,
      pembahasan: "Anak laki-laki disebut 'son'."
    },

    // =========================================================================
    // UNIT 4: Animals & Nature (Hewan & Alam)
    // =========================================================================
    {
      id: "en3_u4_01",
      bab: 4,
      pertanyaan: "An animal that has a long trunk and big ears is an ....",
      pilihan: ["elephant", "ant", "rabbit", "cat"],
      jawaban: 0,
      pembahasan: "Hewan yang memiliki belalai panjang dan telinga lebar adalah gajah ('elephant')."
    },
    {
      id: "en3_u4_02",
      bab: 4,
      pertanyaan: "A bird can .... high in the sky using its wings.",
      pilihan: ["fly", "swim", "crawl", "hop"],
      jawaban: 0,
      pembahasan: "Burung terbang ('fly') di langit menggunakan sayapnya."
    },
    {
      id: "en3_u4_03",
      bab: 4,
      pertanyaan: "This animal likes to eat carrots and has long ears. It is a ....",
      pilihan: ["rabbit", "tiger", "snake", "crocodile"],
      jawaban: 0,
      pembahasan: "Kelinci ('rabbit') suka makan wortel dan bertelinga panjang."
    },
    {
      id: "en3_u4_04",
      bab: 4,
      pertanyaan: "Fish live in the ....",
      pilihan: ["water", "tree", "sky", "desert"],
      jawaban: 0,
      pembahasan: "Ikan hidup di dalam air ('water')."
    },
    {
      id: "en3_u4_05",
      bab: 4,
      pertanyaan: "'Kupu-kupu' in English is ....",
      pilihan: ["butterfly", "dragonfly", "mosquito", "bee"],
      jawaban: 0,
      pembahasan: "Kupu-kupu dalam bahasa Inggris adalah 'butterfly'."
    },
    {
      id: "en3_u4_06",
      bab: 4,
      pertanyaan: "The sun shines brightly during the ....",
      pilihan: ["day", "night", "midnight", "rain"],
      jawaban: 0,
      pembahasan: "Matahari bersinar terang pada siang hari ('day')."
    },
    {
      id: "en3_u4_07",
      bab: 4,
      pertanyaan: "A .... has a very long neck to reach high leaves.",
      pilihan: ["giraffe", "lion", "monkey", "duck"],
      jawaban: 0,
      pembahasan: "Jerapah ('giraffe') memiliki leher yang sangat panjang."
    },
    {
      id: "en3_u4_08",
      bab: 4,
      pertanyaan: "We see the moon and .... in the sky at night.",
      pilihan: ["stars", "sun", "rainbow", "clouds"],
      jawaban: 0,
      pembahasan: "Pada malam hari kita melihat bulan dan bintang-bintang ('stars')."
    },
    {
      id: "en3_u4_09",
      bab: 4,
      pertanyaan: "A cow gives us .... to drink.",
      pilihan: ["milk", "honey", "eggs", "wool"],
      jawaban: 0,
      pembahasan: "Sapi menghasilkan susu ('milk') untuk diminum."
    },
    {
      id: "en3_u4_10",
      bab: 4,
      pertanyaan: "'Mountain' in Indonesian means ....",
      pilihan: ["gunung", "laut", "sungai", "hutan"],
      jawaban: 0,
      pembahasan: "'Mountain' berarti gunung."
    },

    // =========================================================================
    // UNIT 5: Food & Drinks (Makanan & Minuman)
    // =========================================================================
    {
      id: "en3_u5_01",
      bab: 5,
      pertanyaan: "I am hungry. I want to eat a plate of ....",
      pilihan: ["fried rice", "orange juice", "mineral water", "hot tea"],
      jawaban: 0,
      pembahasan: "Jika lapar ('hungry'), kita makan sepiring nasi goreng ('fried rice')."
    },
    {
      id: "en3_u5_02",
      bab: 5,
      pertanyaan: "I am thirsty. I need a glass of ....",
      pilihan: ["water", "bread", "cake", "noodle"],
      jawaban: 0,
      pembahasan: "Jika haus ('thirsty'), kita membutuhkan segelas air ('water')."
    },
    {
      id: "en3_u5_03",
      bab: 5,
      pertanyaan: "'Roti' in English is ....",
      pilihan: ["bread", "rice", "meat", "egg"],
      jawaban: 0,
      pembahasan: "Roti dalam bahasa Inggris adalah 'bread'."
    },
    {
      id: "en3_u5_04",
      bab: 5,
      pertanyaan: "We eat .... in the morning before going to school.",
      pilihan: ["breakfast", "lunch", "dinner", "supper"],
      jawaban: 0,
      pembahasan: "Makan pagi atau sarapan disebut 'breakfast'."
    },
    {
      id: "en3_u5_05",
      bab: 5,
      pertanyaan: "Sate Madura is made from .... or goat meat.",
      pilihan: ["chicken", "fruit", "vegetable", "candy"],
      jawaban: 0,
      pembahasan: "Sate Madura terbuat dari daging ayam ('chicken') atau daging kambing."
    },
    {
      id: "en3_u5_06",
      bab: 5,
      pertanyaan: "Apple, banana, and watermelon are kinds of ....",
      pilihan: ["fruits", "drinks", "vegetables", "snacks"],
      jawaban: 0,
      pembahasan: "Apel, pisang, dan semangka adalah jenis buah-buahan ('fruits')."
    },
    {
      id: "en3_u5_07",
      bab: 5,
      pertanyaan: "Do you like ice cream? Yes, I ....",
      pilihan: ["do", "does", "am", "is"],
      jawaban: 0,
      pembahasan: "Pertanyaan 'Do you...?' dijawab dengan 'Yes, I do'."
    },
    {
      id: "en3_u5_08",
      bab: 5,
      pertanyaan: "Carrot, spinach, and tomato are ....",
      pilihan: ["vegetables", "drinks", "cakes", "candies"],
      jawaban: 0,
      pembahasan: "Wortel, bayam, dan tomat termasuk sayuran ('vegetables')."
    },
    {
      id: "en3_u5_09",
      bab: 5,
      pertanyaan: "'Susu' in English is ....",
      pilihan: ["milk", "tea", "coffee", "juice"],
      jawaban: 0,
      pembahasan: "Susu dalam bahasa Inggris adalah 'milk'."
    },
    {
      id: "en3_u5_10",
      bab: 5,
      pertanyaan: "Candy and chocolate taste ....",
      pilihan: ["sweet", "salty", "spicy", "bitter"],
      jawaban: 0,
      pembahasan: "Permen dan cokelat rasanya manis ('sweet')."
    },

    // =========================================================================
    // UNIT 6: Daily Activities & Hobbies (Kegiatan Sehari-hari & Hobi)
    // =========================================================================
    {
      id: "en3_u6_01",
      bab: 6,
      pertanyaan: "Every morning, I .... my teeth before breakfast.",
      pilihan: ["brush", "wash", "comb", "read"],
      jawaban: 0,
      pembahasan: "Menggosok gigi dalam bahasa Inggris adalah 'brush my teeth'."
    },
    {
      id: "en3_u6_02",
      bab: 6,
      pertanyaan: "Dani likes to kick a ball on the field. His hobby is ....",
      pilihan: ["playing football", "swimming", "singing", "drawing"],
      jawaban: 0,
      pembahasan: "Menendang bola di lapangan adalah hobi bermain sepak bola ('playing football')."
    },
    {
      id: "en3_u6_03",
      bab: 6,
      pertanyaan: "We go to the library to .... books.",
      pilihan: ["read", "cook", "sleep", "swim"],
      jawaban: 0,
      pembahasan: "Kita pergi ke perpustakaan untuk membaca ('read') buku."
    },
    {
      id: "en3_u6_04",
      bab: 6,
      pertanyaan: "Lina has a beautiful voice. Her hobby is ....",
      pilihan: ["singing", "cycling", "fishing", "running"],
      jawaban: 0,
      pembahasan: "Memiliki suara merdu berkaitan dengan hobi menyanyi ('singing')."
    },
    {
      id: "en3_u6_05",
      bab: 6,
      pertanyaan: "I .... up at 5 o'clock every morning.",
      pilihan: ["wake", "sleep", "eat", "go"],
      jawaban: 0,
      pembahasan: "Bangun tidur di pagi hari adalah 'wake up'."
    },
    {
      id: "en3_u6_06",
      bab: 6,
      pertanyaan: "Riko likes riding a bicycle. His hobby is ....",
      pilihan: ["cycling", "reading", "cooking", "painting"],
      jawaban: 0,
      pembahasan: "Mengendarai sepeda disebut bersepeda ('cycling')."
    },
    {
      id: "en3_u6_07",
      bab: 6,
      pertanyaan: "Mother is in the kitchen. She is .... dinner for us.",
      pilihan: ["cooking", "studying", "playing", "sleeping"],
      jawaban: 0,
      pembahasan: "Di dapur ibu sedang memasak ('cooking') makan malam."
    },
    {
      id: "en3_u6_08",
      bab: 6,
      pertanyaan: "Students .... lessons at school with their teacher.",
      pilihan: ["study", "sleep", "cook", "fish"],
      jawaban: 0,
      pembahasan: "Siswa belajar ('study') pelajaran di sekolah bersama guru."
    },
    {
      id: "en3_u6_09",
      bab: 6,
      pertanyaan: "Sinta likes using pencils and crayons on paper. Her hobby is ....",
      pilihan: ["drawing", "swimming", "dancing", "singing"],
      jawaban: 0,
      pembahasan: "Menggunakan pensil dan krayon di kertas adalah hobi menggambar ('drawing')."
    },
    {
      id: "en3_u6_10",
      bab: 6,
      pertanyaan: "'Berenang' in English is ....",
      pilihan: ["swimming", "running", "jumping", "walking"],
      jawaban: 0,
      pembahasan: "Berenang dalam bahasa Inggris adalah 'swimming'."
    }
  ]
};

/**
 * ============================================================================
 * SISTEM PENGACAK SOAL PER SESI (ACAK SEKALI MASUK & TANPA PENGULANGAN)
 * ============================================================================
 * - Menggunakan key localStorage terpisah ("used_soal_binggris_kls3") agar
 *   tidak bentrok dengan mata pelajaran lain.
 * - Setiap masuk sesi, soal diacak 1 kali dan soal yang sudah muncul tidak akan
 *   keluar lagi di sesi berikutnya sampai seluruh 60 soal habis terpakai.
 */
class SesiSoalBinggrisManager {
  constructor(bankSoal, storageKey = "used_soal_binggris_kls3") {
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
   * @param {number|null} filterBab - Opsional: 1-6 untuk unit tertentu, null untuk semua unit
   * @param {boolean} acakPilihan - Default true, ikut mengacak posisi A/B/C/D
   */
  mulaiSesiBaru(jumlahSoal = 10, filterBab = null, acakPilihan = true) {
    let kandidatSoal = this.bankSoal;

    if (filterBab !== null) {
      kandidatSoal = kandidatSoal.filter(s => s.bab === filterBab);
    }

    let usedIds = this.getUsedIds();
    let soalTersedia = kandidatSoal.filter(s => !usedIds.includes(s.id));

    // Jika sisa soal belum terpakai kurang dari jumlahSoal, reset riwayat unit tersebut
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

const sesiBinggrisKls3 = new SesiSoalBinggrisManager(MAPEL_BINGGRIS_KLS3.bankSoal);

/**
 * Helper function sekali panggil saat masuk sesi kuis Bahasa Inggris:
 * Contoh: const soalSesiIni = getSoalSesiBinggris(10);
 */
function getSoalSesiBinggris(jumlahSoal = 10, bab = null) {
  return sesiBinggrisKls3.mulaiSesiBaru(jumlahSoal, bab, true);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    MAPEL_BINGGRIS_KLS3,
    SesiSoalBinggrisManager,
    sesiBinggrisKls3,
    getSoalSesiBinggris
  };
} else if (typeof window !== "undefined") {
  window.MAPEL_BINGGRIS_KLS3 = MAPEL_BINGGRIS_KLS3;
  window.sesiBinggrisKls3 = sesiBinggrisKls3;
  window.getSoalSesiBinggris = getSoalSesiBinggris;
}
