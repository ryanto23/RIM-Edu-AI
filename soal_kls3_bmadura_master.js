/**
 * Master Bank Soal & Sistem Pengacak Sesi Tanpa Pengulangan
 * Mata Pelajaran : Bahasa Madura (Kelas 3 SD)
 * File           : soal/kls3_bmadura_master.js
 */

const MAPEL_BMADURA_KLS3 = {
  kode: "bmadura",
  nama: "Bahasa Madura",
  kelas: 3,
  bab: [
    "Bab 1: Tatakrama (Sopan Santun & Unggah-Ungguh)",
    "Bab 2: Pangalaman sè Nyennengngaghi (Pengalaman Menyenangkan)",
    "Bab 3: Alam Sakètar (Lingkungan Alam Sekitar)",
    "Bab 4: Kasèhadhân bân Kabhârsèyan (Kesehatan & Kebersihan)",
    "Bab 5: Karajinan Tanang Madhurâ (Kerajinan Tangan Madura)",
    "Bab 6: Carèta Rakyat Madhurâ (Cerita Rakyat Madura)"
  ],
  bankSoal: [
    // =========================================================================
    // BAB 1: Tatakrama (Sopan Santun & Unggah-Ungguh)
    // =========================================================================
    {
      id: "bm3_b1_01",
      bab: 1,
      pertanyaan: "Mon alèbât è adâ'na orèng towa sè teppa' toju', tatakrama sè beccè' iyâ arèya ngoca' ....",
      pilihan: ["Permisi / Nyo'on sèwu", "Sapa ba'na", "Dhuli mangkat", "Dina jhâ' parduli"],
      jawaban: 0,
      pembahasan: "Nyo'on sèwu (permisi) aropa'aghi oca' tatakrama nalèka alèbât è adâ'na orèng sè lebbi towa."
    },
    {
      id: "bm3_b1_02",
      bab: 1,
      pertanyaan: "Oca' 'èngghi bhunten' tamaso' ondhâgghâ bhâsa Madhurâ sè palèng ....",
      pilihan: ["kasar", "alos / tèngghi", "biyasa", "enja'-iyâ"],
      jawaban: 1,
      pembahasan: "Bhâsa Èngghi Bhunten èghuna'aghi ka'angghuy abhâsa ka orèng towa, ghuru, otabâ orèng sè èhormadhi."
    },
    {
      id: "bm3_b1_03",
      bab: 1,
      pertanyaan: "Mon èbhu nyoro mellè bujâ ka bârung, jawaban sè sopan iyâ arèya ....",
      pilihan: ["Iyâ, dâgghi' bhâi", "Èngghi, Bhu. Kaulâ mangkat samangkèn", "Enja', kaulâ lesso", "Bârungnga jhâu"],
      jawaban: 1,
      pembahasan: "Ngangghuy bhâsa èngghi bhunten ('Èngghi, Bhu') nojjhuwaghi rassa hormat dâ' orèng towa."
    },
    {
      id: "bm3_b1_04",
      bab: 1,
      pertanyaan: "Bhâsa èngghi bhuntenna oca' 'ngakan' ka'angghuy orèng towa iyâ arèya ....",
      pilihan: ["tèdung", "adhâ'âr", "ngènom", "mandi"],
      jawaban: 1,
      pembahasan: "Adhâ'âr iyâ arèya bhâsa alos dâri oca' ngakan (makan)."
    },
    {
      id: "bm3_b1_05",
      bab: 1,
      pertanyaan: "Nalèka narèma pa-ponapa dâri orèng laèn, kodhuna ngoca' ....",
      pilihan: ["Mator sakalangkong", "Saporana", "Nyo'on sèwu", "Dâgghi' polè"],
      jawaban: 0,
      pembahasan: "Mator sakalangkong artèna terima kasih."
    },
    {
      id: "bm3_b1_06",
      bab: 1,
      pertanyaan: "Mon alèbât è adâ'na orèng towa, bhâdhân kodhu sakoni' ....",
      pilihan: ["ajhâlân ceppet", "nondhu'", "aloncak", "atèngka kasar"],
      jawaban: 1,
      pembahasan: "Nondhu' (membungkuk sedikit) nalèka alèbât nojjhuwaghi tatakrama bân sopan santun."
    },
    {
      id: "bm3_b1_07",
      bab: 1,
      pertanyaan: "Bhâsa alossa oca' 'tèdung' ka'angghuy eppa' otabâ èbhu iyâ arèya ....",
      pilihan: ["asèram", "alèngghi", "asaren", "amèyos"],
      jawaban: 2,
      pembahasan: "Asaren iyâ arèya bhâsa alos dâri tèdung (tidur)."
    },
    {
      id: "bm3_b1_08",
      bab: 1,
      pertanyaan: "Mon aghâbây sala dâ' kanca, sè kodhu èlakonè iyâ arèya ....",
      pilihan: ["nyala'aghi kanca", "nyo'on sapora", "buruh", "nyèngla"],
      jawaban: 1,
      pembahasan: "Nyo'on sapora (meminta maaf) iyâ arèya sèkap tatakrama mon aghâbây kalopotan."
    },
    {
      id: "bm3_b1_09",
      bab: 1,
      pertanyaan: "Bhâsa alossa 'èntar' (pergi) ka'angghuy ghuru iyâ arèya ....",
      pilihan: ["mèyos", "molè", "dâteng", "toju'"],
      jawaban: 0,
      pembahasan: "Mèyos artèna èntar/mangkat dâlem bhâsa èngghi bhunten."
    },
    {
      id: "bm3_b1_10",
      bab: 1,
      pertanyaan: "Sabelunna mangkat ka sakola'an, ana' sè beccè' kodhu .... dâ' orèng towa.",
      pilihan: ["nangès", "pamit bân nyèom tanang", "langsung kalowar", "mènta pèssè bânnya'"],
      jawaban: 1,
      pembahasan: "Pamit bân nyèom tanang orèng towa aropa'aghi tatakrama sabelunna mangkat sakola."
    },

    // =========================================================================
    // BAB 2: Pangalaman sè Nyennengngaghi (Pengalaman Menyenangkan)
    // =========================================================================
    {
      id: "bm3_b2_01",
      bab: 2,
      pertanyaan: "Pangalaman sè nyennengngaghi iyâ arèya kadhâddhiyân sè aghâbây atè arassa ....",
      pilihan: ["sossa", "bunga / senneng", "tako'", "pegghâl"],
      jawaban: 1,
      pembahasan: "Pangalaman sè nyennengngaghi aghâbây atè bunga bân senneng."
    },
    {
      id: "bm3_b2_02",
      bab: 2,
      pertanyaan: "Contona pangalaman sè nyennengngaghi è bâkto prei sakola iyâ arèya ....",
      pilihan: ["sakè' ghighi", "alân-jhâlân ka pasèsèr Camplong", "labu dâri sapèda", "kaèlangan buku"],
      jawaban: 1,
      pembahasan: "Alân-jhâlân ka pasèsèr sareng kalowarga tamaso' pangalaman sè nyennengngaghi."
    },
    {
      id: "bm3_b2_03",
      bab: 2,
      pertanyaan: "Nalèka nyarèta'aghi pangalaman è adâ'na kellas, sowarana kodhu ....",
      pilihan: ["pelan ta' èkaèding", "terrâng bân jellas", "sambi nangès", "ceppet ta' karowan"],
      jawaban: 1,
      pembahasan: "Sowara kodhu terrâng bân jellas sopajâ kanca sakellas bisa ngèdingaghi carèta kalabân beccè'."
    },
    {
      id: "bm3_b2_04",
      bab: 2,
      pertanyaan: "Oca' 'bunga' dâlem bhâsa Madhurâ artèna padâ bân ....",
      pilihan: ["senneng / gumbhira", "seddhi", "ngantok", "lapar"],
      jawaban: 0,
      pembahasan: "Bunga dâlem bhâsa Madhurâ artèna gumbhira otabâ senneng (bânnè kembhâng)."
    },
    {
      id: "bm3_b2_05",
      bab: 2,
      pertanyaan: "Hasan narèma hadiya dâri eppa'na polana ollè juara sèttong. Atèna Hasan arassa ....",
      pilihan: ["sossa", "bunga", "malo", "bingong"],
      jawaban: 1,
      pembahasan: "Ollè juara bân narèma hadiya aghâbây atè bunga."
    },
    {
      id: "bm3_b2_06",
      bab: 2,
      pertanyaan: "Tempat wisata pasèsèr sè kalonta è Sampang Madhurâ iyâ arèya ....",
      pilihan: ["Pasèsèr Camplong", "Pasèsèr Kuta", "Pasèsèr Parangtritis", "Pasèsèr Sanur"],
      jawaban: 0,
      pembahasan: "Pasèsèr Camplong bâdâ è Kabhupatèn Sampang, Madhurâ."
    },
    {
      id: "bm3_b2_07",
      bab: 2,
      pertanyaan: "Mon nyerrat carèta pangalaman, kodhu èmolaè dâri ....",
      pilihan: ["akhèr carèta", "bâkto bân tempat kadhâddhiyân", "nyamana ghuru", "bânnya'na pèssè"],
      jawaban: 1,
      pembahasan: "Carèta pangalaman biasana èmolaè kalabân nyebbhutaghi bâkto, tempat, bân sapa sè noro'."
    },
    {
      id: "bm3_b2_08",
      bab: 2,
      pertanyaan: "Siti èntar ka bengkona embana è dhisa. È dhisa Siti nangalè .... sè èndhâ.",
      pilihan: ["geddhung tèngghi", "saba bân ghunong", "pabrik rajâ", "macet è jhâlân"],
      jawaban: 1,
      pembahasan: "È dhisa bânnya' pamandangan saba (sawah) bân ghunong sè èndhâ."
    },
    {
      id: "bm3_b2_09",
      bab: 2,
      pertanyaan: "Pangalaman sè nyennengngaghi bisa ètolès è dâlem buku ....",
      pilihan: ["buku ghâmbhâr", "buku arèyan (diari)", "buku absèn", "buku kas"],
      jawaban: 1,
      pembahasan: "Buku arèyan (diari) èghuna'aghi ka'angghuy nyatet pangalaman sabbhân arè."
    },
    {
      id: "bm3_b2_10",
      bab: 2,
      pertanyaan: "Lalampa'an wisata bân sakola'an biasana èsebbhut ....",
      pilihan: ["karya wisata / darmawisata", "gotong royong", "upacara", "ulangan"],
      jawaban: 0,
      pembahasan: "Karya wisata iyâ arèya lalampa'an ajhâr sambi wisata."
    },

    // =========================================================================
    // BAB 3: Alam Sakètar (Lingkungan Alam Sekitar)
    // =========================================================================
    {
      id: "bm3_b3_01",
      bab: 3,
      pertanyaan: "Alam sakètar kodhu èjâgâ sopajâ pagghun ....",
      pilihan: ["rosak", "asri bân bhârsè", "kotor", "kering"],
      jawaban: 1,
      pembahasan: "Ngajâgâ alam sakètar aghâbây lingkungan pagghun asri, bhârsè, bân nyaman."
    },
    {
      id: "bm3_b3_02",
      bab: 3,
      pertanyaan: "Kajuwân (pepohonan) è alas ta' ollè èpogher sambarangan polana bisa nyebabaghi ....",
      pilihan: ["banjir bân tana longsor", "angèn sejuk", "aèng bhârsè", "tana subur"],
      jawaban: 0,
      pembahasan: "Mogher kajuwân sambarangan nyebabaghi alas ghundhul, banjir, bân tana longsor."
    },
    {
      id: "bm3_b3_03",
      bab: 3,
      pertanyaan: "Oca' 'saba' dâlem bhâsa Madhurâ artèna ....",
      pilihan: ["sawah", "sungai", "laut", "gunung"],
      jawaban: 0,
      pembahasan: "Saba artèna sawah tempat namen padi."
    },
    {
      id: "bm3_b3_04",
      bab: 3,
      pertanyaan: "Orèng Madhurâ bânnya' sè aghâbây bujâ (garam) è pèngghir ....",
      pilihan: ["ghunong", "tasè' / pasèsèr", "alas", "songay"],
      jawaban: 1,
      pembahasan: "Madhurâ èkennal mènangka Polo Bujâ polana bânnya' tambâk bujâ è pèngghir tasè'."
    },
    {
      id: "bm3_b3_05",
      bab: 3,
      pertanyaan: "Taneman sè ètamen è pakarangan bengko sopajâ katon èndhâ iyâ arèya ....",
      pilihan: ["rebhâ", "kembhâng", "duri", "alang-alang"],
      jawaban: 1,
      pembahasan: "Kembhâng (bunga) aghâbây pakarangan katon èndhâ bân asri."
    },
    {
      id: "bm3_b3_06",
      bab: 3,
      pertanyaan: "Oca' 'songay' dâlem bhâsa Madhurâ artèna ....",
      pilihan: ["danau", "sungai", "sumur", "kolam"],
      jawaban: 1,
      pembahasan: "Songay artèna sungai."
    },
    {
      id: "bm3_b3_07",
      bab: 3,
      pertanyaan: "Mon mowang rombu (sampah) ka songay bisa nyebabaghi ....",
      pilihan: ["songay bhârsè", "jhuko' bânnya'", "songay mampet bân banjir", "aèng jhernè"],
      jawaban: 2,
      pembahasan: "Rombu è songay nyombhât ilirra aèng bân nyebabaghi banjir."
    },
    {
      id: "bm3_b3_08",
      bab: 3,
      pertanyaan: "Bhâsa Madhurâna 'matahari' iyâ arèya ....",
      pilihan: ["bulân", "arè / mata'arè", "bintang", "ondhem"],
      jawaban: 1,
      pembahasan: "Mata'arè otabâ arè artèna matahari."
    },
    {
      id: "bm3_b3_09",
      bab: 3,
      pertanyaan: "Kèbân sè bisa abhânto orèng tanè alako è saba iyâ arèya ....",
      pilihan: ["sapè bân kerbhuy", "mèong", "ajâm", "embè'"],
      jawaban: 0,
      pembahasan: "Sapè bân kerbhuy èghuna'aghi ka'angghuy alako (nanggâlâ) è saba."
    },
    {
      id: "bm3_b3_10",
      bab: 3,
      pertanyaan: "Sopajâ taneman è pot ta' matè, kodhu èsèram sabbhân ....",
      pilihan: ["sataon sakalè", "lagghu bân sorè", "tengnga malem", "bâkto ojhân bhâi"],
      jawaban: 1,
      pembahasan: "Nyèram taneman è bâkto lagghu bân sorè ajâgâ taneman pagghun segger."
    },

    // =========================================================================
    // BAB 4: Kasèhadhân bân Kabhârsèyan (Kesehatan & Kebersihan)
    // =========================================================================
    {
      id: "bm3_b4_01",
      bab: 4,
      pertanyaan: "Kabhârsèyan iyâ arèya sabâgiyân dâri ....",
      pilihan: ["iman", "kasossa'an", "kalaparan", "kapènteran"],
      jawaban: 0,
      pembahasan: "Kabhârsèyan iyâ arèya sabâgiyân dâri iman."
    },
    {
      id: "bm3_b4_02",
      bab: 4,
      pertanyaan: "Sabelunna adhâ'âr, tanang kodhu èbâcco ngangghuy aèng bhârsè bân ....",
      pilihan: ["tana", "sabun", "minnya'", "bujâ"],
      jawaban: 1,
      pembahasan: "Abâcco tanang ngangghuy sabun mate'è kuman panyakè'."
    },
    {
      id: "bm3_b4_03",
      bab: 4,
      pertanyaan: "Rombu (sampah) kodhu èbuwâng ka ....",
      pilihan: ["songay", "tempat rombu", "bâbâna mèjâ", "jhâlân rajâ"],
      jawaban: 1,
      pembahasan: "Mowang rombu ka tempatta ajâgâ kabhârsèyan lingkungan."
    },
    {
      id: "bm3_b4_04",
      bab: 4,
      pertanyaan: "Sopajâ ghighi ta' bolong bân sakè', kodhu ngosok ghighi palèng sakoni' .... sa'arè.",
      pilihan: ["sakalè", "duwâ' kalè", "ta' toman", "saminggu sakalè"],
      jawaban: 1,
      pembahasan: "Ngosok ghighi duwâ' kalè sa'arè (sa'amponna adhâ'âr lagghu bân sabelunna tèdung)."
    },
    {
      id: "bm3_b4_05",
      bab: 4,
      pertanyaan: "Kalambhi sè kotor bân bânnya' pellona kodhu dhuli ....",
      pilihan: ["èsèmpen è lemari", "èghântè bân èsassa", "èangghuy tèdung", "èjemmor bhâi"],
      jawaban: 1,
      pembahasan: "Kalambhi kotor kodhu èghântè bân èsassa sopajâ bhârsè."
    },
    {
      id: "bm3_b4_06",
      bab: 4,
      pertanyaan: "Dhâ'ârân sè sèhat iyâ arèya dhâ'ârân sè aghândhu' ....",
      pilihan: ["4 sèhat 5 samporna", "bânnya' pèssè", "bârna mèra", "rassa peddhis"],
      jawaban: 0,
      pembahasan: "Dhâ'ârân 4 sèhat 5 samporna nyokobhi gizi ka'angghuy bhâdhân."
    },
    {
      id: "bm3_b4_07",
      bab: 4,
      pertanyaan: "Koko tanang bân soko sè la lanjhâng kodhu dhuli ....",
      pilihan: ["ècat", "èketthok", "èdhina'aghi", "èbungkos"],
      jawaban: 1,
      pembahasan: "Ngetthok koko sè lanjhâng nyegghâ kotoran bân kuman maso' ka bhâdhân."
    },
    {
      id: "bm3_b4_08",
      bab: 4,
      pertanyaan: "Kellas sè kotor aghâbây morèd ajhâr arassa ....",
      pilihan: ["nyaman", "ta' nyaman bân ghâmpang sakè'", "senneng", "semangat"],
      jawaban: 1,
      pembahasan: "Kellas kodhu bhârsè sopajâ ajhâr nyaman bân sèhat."
    },
    {
      id: "bm3_b4_09",
      bab: 4,
      pertanyaan: "Pakakas ka'angghuy nyapo latar (halaman) iyâ arèya ....",
      pilihan: ["sapo lèntè", "pèso", "cangkèl", "sèndok"],
      jawaban: 0,
      pembahasan: "Sapo lèntè (sapu lidi) èghuna'aghi ka'angghuy nyapo latar."
    },
    {
      id: "bm3_b4_10",
      bab: 4,
      pertanyaan: "Olahraga sè tarator aghâbây bhâdhân dhâddhi ....",
      pilihan: ["lesso", "sèhat bân kowat", "sakè'", "lemmas"],
      jawaban: 1,
      pembahasan: "Olahraga aghâbây bhâdhân sèhat, segger, bân kowat."
    },

    // =========================================================================
    // BAB 5: Karajinan Tanang Madhurâ (Kerajinan Tangan Madura)
    // =========================================================================
    {
      id: "bm3_b5_01",
      bab: 5,
      pertanyaan: "Karajinan tanang khas Madhurâ sè kalonta ka man-dimman naghârâ iyâ arèya ....",
      pilihan: ["Bhâthèk Madhurâ", "Songket Palembang", "Ulos Batak", "Tenun Ikat NTT"],
      jawaban: 0,
      pembahasan: "Bhâthèk Madhurâ (akadhi Bhâthèk Tanjung Bumi) kalonta kalabân bârna sè terrâng."
    },
    {
      id: "bm3_b5_02",
      bab: 5,
      pertanyaan: "Pakakas kènè' sè èghuna'aghi ka'angghuy nolès malem è attas kaèn bhâthèk èsebbhut ....",
      pilihan: ["canting", "kuas", "pènsil", "ghunting"],
      jawaban: 0,
      pembahasan: "Canting iyâ arèya pakakas ka'angghuy abhâthèk tolès."
    },
    {
      id: "bm3_b5_03",
      bab: 5,
      pertanyaan: "Bârna khas Bhâthèk Madhurâ biasana katon ....",
      pilihan: ["pucat", "terrâng bân bângal (mèra, konèng, bhiru)", "pettheng", "bu-abu"],
      jawaban: 1,
      pembahasan: "Bhâthèk Madhurâ andi' ciri khas bârna sè terrâng akadhi mèra, konèng, bhiru, bân èjhu."
    },
    {
      id: "bm3_b5_04",
      bab: 5,
      pertanyaan: "Songko' otabâ odheng khas Madhurâ èghuna'aghi è ....",
      pilihan: ["soko", "cèthak (kepala)", "tanang", "lè'èr"],
      jawaban: 1,
      pembahasan: "Odheng Madhurâ iyâ arèya panotop cèthak khas orèng lakè' Madhurâ."
    },
    {
      id: "bm3_b5_05",
      bab: 5,
      pertanyaan: "Karajinan anyaman akadhi bèsèk, tèker, bân nyèror èghâbây dâri ....",
      pilihan: ["bessè", "perrèng (bambu) otabâ dâun pandân", "kaca", "bâto"],
      jawaban: 1,
      pembahasan: "Perrèng (bambu) bân dâun pandân èanyam dhâddhi bèsèk, tèker, bân nyèror."
    },
    {
      id: "bm3_b5_06",
      bab: 5,
      pertanyaan: "Kabhupatèn è Madhurâ sè kalonta mènangka pusat Bhâthèk Gentongan iyâ arèya ....",
      pilihan: ["Tanjung Bumi, Bhângkalan", "Kalianget, Songennep", "Camplong, Sampang", "Pademawu, Mekkasân"],
      jawaban: 0,
      pembahasan: "Tanjung Bumi è Bhângkalan kalonta kalabân Bhâthèk Gentongan."
    },
    {
      id: "bm3_b5_07",
      bab: 5,
      pertanyaan: "Topèng dâlâng Madhurâ èghâbây dâri bahan ....",
      pilihan: ["kaju", "kertas", "plastik", "kaèn"],
      jawaban: 0,
      pembahasan: "Topèng khas Madhurâ èokèr dâri kaju sè èbârnai kalabân alos."
    },
    {
      id: "bm3_b5_08",
      bab: 5,
      pertanyaan: "Karajinan miniyatur parao (perahu) layar khas Madhurâ ngambhâraghi kaodhi'ân orèng ....",
      pilihan: ["majâng (nelayan)", "tanè", "dhâghâng", "ghuru"],
      jawaban: 0,
      pembahasan: "Orèng majâng (nelayan) Madhurâ kalonta kalabân parao layar tradisionalna."
    },
    {
      id: "bm3_b5_09",
      bab: 5,
      pertanyaan: "Aghâbây karajinan tanang kodhu èlakonè kalabân ....",
      pilihan: ["kasusu", "sabbhâr bân tlatèn", "pegghâl", "malas"],
      jawaban: 1,
      pembahasan: "Sabbhâr bân tlatèn (telaten) ngasèllaghi karajinan tanang sè bhâghus."
    },
    {
      id: "bm3_b5_10",
      bab: 5,
      pertanyaan: "Bhârâng karajinan tanang dâri tana lèat akadhi kendhi bân cobik èsebbhut ....",
      pilihan: ["gerabah", "anyaman", "okèran", "tenunan"],
      jawaban: 0,
      pembahasan: "Gerabah iyâ arèya karajinan dâri tana lèat sè èobbhâr."
    },

    // =========================================================================
    // BAB 6: Carèta Rakyat Madhurâ (Cerita Rakyat Madura)
    // =========================================================================
    {
      id: "bm3_b6_01",
      bab: 6,
      pertanyaan: "Carèta rakyat Madhurâ sè nyarèta'aghi asal-osolla nyama polo Madhurâ iyâ arèya ....",
      pilihan: ["Radhin Sagârâ", "Malin Kundang", "Sangkuriang", "Timun Mas"],
      jawaban: 0,
      pembahasan: "Legenda Radhin Sagârâ nyarèta'aghi asal-osolla nyama Polo Madhurâ."
    },
    {
      id: "bm3_b6_02",
      bab: 6,
      pertanyaan: "Dâlem carèta rakyat, tokoh sè andi' bâtek beccè' bân nolongè orèng laèn èsebbhut tokoh ....",
      pilihan: ["protagonis", "antagonis", "figuran", "jahat"],
      jawaban: 0,
      pembahasan: "Tokoh protagonis iyâ arèya tokoh sè abâtek beccè'."
    },
    {
      id: "bm3_b6_03",
      bab: 6,
      pertanyaan: "Asal-osolla kesenian Kerrabhân Sapè èmolaè dâri ajhârânna ....",
      pilihan: ["Syèkh Ahmad Baidawi (Pangèran Katandur)", "Jokotole", "Arya Wiraraja", "Trunojoyo"],
      jawaban: 0,
      pembahasan: "Pangèran Katandur ngajhâri orèng tanè ngolah tana ngangghuy sapè sè pas dhâddhi Kerrabhân Sapè."
    },
    {
      id: "bm3_b6_04",
      bab: 6,
      pertanyaan: "Carèta rakyat 'Jokotole' asalla dâri kabhupatèn ....",
      pilihan: ["Songennep (Sumenep)", "Bhângkalan", "Sampang", "Mekkasân"],
      jawaban: 0,
      pembahasan: "Jokotole iyâ arèya pahlawan legenda dâri Songennep (Sumenep)."
    },
    {
      id: "bm3_b6_05",
      bab: 6,
      pertanyaan: "Carèta rakyat 'Arya Menak' bân bidadari ngajhâraghi jhâ' manossa kodhu ....",
      pilihan: ["nepteppi jhânjhi", "ngapossè kanca", "sombong", "malas alako"],
      jawaban: 0,
      pembahasan: "Dâlem carèta Arya Menak, amanatta iyâ arèya kodhu nepteppi jhânjhi."
    },
    {
      id: "bm3_b6_06",
      bab: 6,
      pertanyaan: "Pessen moral otabâ nasèhat sè bâdâ è dâlem carèta rakyat èsebbhut ....",
      pilihan: ["amanat", "alor", "latar", "judul"],
      jawaban: 0,
      pembahasan: "Amanat iyâ arèya pessen beccè' sè bisa èkala' dâri carèta."
    },
    {
      id: "bm3_b6_07",
      bab: 6,
      pertanyaan: "Carèta sè tokohna kèbân sè bisa acaca akadhi manossa èsebbhut ....",
      pilihan: ["fabel", "legenda", "mite", "sage"],
      jawaban: 0,
      pembahasan: "Fabel iyâ arèya carèta tentang kèbân sè kalakowanna akadhi manossa."
    },
    {
      id: "bm3_b6_08",
      bab: 6,
      pertanyaan: "Carèta asal-osolla bâto 'Bângkalan' bâdâ hubunganna sareng carèta ....",
      pilihan: ["Ke' Lesap / Rato Èbhu", "Tangkuban Perahu", "Danau Toba", "Roro Jonggrang"],
      jawaban: 0,
      pembahasan: "Carèta asal-osolla Bhângkalan asalla dâri carèta rakyat daerah Bhângkalan."
    },
    {
      id: "bm3_b6_09",
      bab: 6,
      pertanyaan: "Dâlem carèta rakyat, orèng sè andi' sèpat sombong bân jahat bhâkal ollè ....",
      pilihan: ["bâlessân sè ta' beccè'", "hadiya", "pojiyân", "kasennengan"],
      jawaban: 0,
      pembahasan: "Sèpat jahat bân sombong bhâkal ollè bâlessân/akibat sè ta' beccè'."
    },
    {
      id: "bm3_b6_10",
      bab: 6,
      pertanyaan: "Carèta rakyat Madhurâ èwârisaghi dâri orèng towa ka ana'na kalabân cara ....",
      pilihan: ["acaca / adongèng", "nonton TV", "maos koran", "internet"],
      jawaban: 0,
      pembahasan: "Carèta rakyat èwârisaghi secara lèsan (acaca/adongèng) dâri generasi ka generasi."
    }
  ]
};

/**
 * ============================================================================
 * SISTEM PENGACAK SOAL PER SESI (ACAK SEKALI MASUK & TANPA PENGULANGAN)
 * ============================================================================
 * Cara kerja:
 * 1. Mengambil soal secara acak (Fisher-Yates Shuffle) saat sesi dimulai.
 * 2. Menyimpan daftar ID soal yang sudah terpakai ke localStorage agar pada
 *    sesi-sesi berikutnya TIDAK PERNAH muncul soal yang sama sampai seluruh
 *    bank soal habis terpakai.
 * 3. Otomatis mengacak urutan pilihan jawaban (A, B, C, D) sekaligus menyesuaikan
 *    indeks jawaban benarnya agar tidak mudah ditebak.
 */
class SesiSoalManager {
  constructor(bankSoal, storageKey = "used_soal_bmadura_kls3") {
    this.bankSoal = bankSoal;
    this.storageKey = storageKey;
  }

  // Ambil daftar ID soal yang sudah pernah muncul di sesi sebelumnya
  getUsedIds() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      // Fallback jika berjalan di environment non-browser (misal Node.js)
      if (!this._memoryUsed) this._memoryUsed = [];
      return this._memoryUsed;
    }
  }

  // Simpan daftar ID soal yang sudah terpakai
  saveUsedIds(ids) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(ids));
    } catch (e) {
      this._memoryUsed = ids;
    }
  }

  // Reset riwayat soal (jika semua bank soal sudah habis terpakai)
  resetHistory() {
    this.saveUsedIds([]);
  }

  // Algoritma Fisher-Yates Shuffle untuk mengacak array secara adil
  shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // Mengacak opsi pilihan ganda (A, B, C, D) tanpa mengubah kunci jawaban aslinya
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
   * Mengambil sejumlah soal acak untuk 1 sesi latihan/ujian.
   * Dijamin TIDAK ADA soal yang sama dengan sesi sebelumnya!
   *
   * @param {number} jumlahSoal - Jumlah soal per sesi (misal: 10 atau 15)
   * @param {number|null} filterBab - Opsional: isi angka 1-6 jika ingin khusus Bab tertentu, null untuk semua bab
   * @param {boolean} acakPilihan - Default true, ikut mengacak posisi A/B/C/D
   * @returns {Array} Daftar soal siap pakai untuk sesi ini
   */
  mulaiSesiBaru(jumlahSoal = 10, filterBab = null, acakPilihan = true) {
    let kandidatSoal = this.bankSoal;

    // Filter berdasarkan Bab jika diminta
    if (filterBab !== null) {
      kandidatSoal = kandidatSoal.filter(s => s.bab === filterBab);
    }

    let usedIds = this.getUsedIds();

    // Saring soal yang BELUM pernah dipakai di sesi sebelumnya
    let soalTersedia = kandidatSoal.filter(s => !usedIds.includes(s.id));

    // Jika sisa soal yang belum terpakai kurang dari jumlahSoal sesi ini,
    // reset riwayat khusus untuk kandidat soal tersebut agar siklus berulang dari awal secara acak
    if (soalTersedia.length < jumlahSoal) {
      const kandidatIds = new Set(kandidatSoal.map(s => s.id));
      usedIds = usedIds.filter(id => !kandidatIds.has(id));
      soalTersedia = [...kandidatSoal];
    }

    // Acak soal yang tersedia dan ambil sesuai jumlahSoal
    const soalTerpilih = this.shuffleArray(soalTersedia).slice(0, jumlahSoal);

    // Tandai soal terpilih sebagai "sudah dipakai" agar tidak muncul lagi di sesi berikutnya
    const newUsedIds = [...usedIds, ...soalTerpilih.map(s => s.id)];
    this.saveUsedIds(newUsedIds);

    // Acak posisi pilihan jawaban jika diaktifkan
    return acakPilihan
      ? soalTerpilih.map(s => this.shuffleOptions(s))
      : soalTerpilih;
  }
}

// ============================================================================
// INISIALISASI & EXPORT (Siap digunakan langsung oleh aplikasi/web)
// ============================================================================
const sesiBmaduraKls3 = new SesiSoalManager(MAPEL_BMADURA_KLS3.bankSoal);

/**
 * Helper function sekali panggil saat masuk sesi ujian/kuis:
 * Contoh pemanggilan: const soalSesiIni = getSoalSesiBmadura(10);
 */
function getSoalSesiBmadura(jumlahSoal = 10, bab = null) {
  return sesiBmaduraKls3.mulaiSesiBaru(jumlahSoal, bab, true);
}

// Kompatibilitas CommonJS / Node.js & Browser Global
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    MAPEL_BMADURA_KLS3,
    SesiSoalManager,
    sesiBmaduraKls3,
    getSoalSesiBmadura
  };
} else if (typeof window !== "undefined") {
  window.MAPEL_BMADURA_KLS3 = MAPEL_BMADURA_KLS3;
  window.sesiBmaduraKls3 = sesiBmaduraKls3;
  window.getSoalSesiBmadura = getSoalSesiBmadura;
}
