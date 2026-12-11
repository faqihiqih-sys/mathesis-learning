import type { Lesson, CourseModule, QuizQuestion, KeyTerm, CourseProject, ExamStage } from '../../types/lms';

export interface CourseExtra {
  appendLessons: Record<string, Lesson[]>;
  newModules: CourseModule[];
  examQuestions: Record<ExamStage, QuizQuestion[]>;
  glossary: KeyTerm[];
  project: CourseProject;
}

const lessonPereaksiPembatas: Lesson = {
  id: 'les-kim-4',
  title: 'Sesi 4: Pereaksi Pembatas & Persen Rendemen',
  durationMinutes: 38,
  summary:
    'Menentukan pereaksi yang habis lebih dahulu, menghitung massa produk dan sisa pereaksi, serta menilai efisiensi reaksi dengan persen rendemen.',
  keyEquation: 'mol ÷ koefisien (terkecil = pembatas)   ·   % rendemen = (hasil nyata ÷ hasil teoretis) × 100%',
  objectives: [
    'Menjelaskan konsep pereaksi pembatas dan pereaksi berlebih',
    'Menghitung massa produk dan sisa pereaksi dari data massa pereaksi',
    'Menghitung persen rendemen suatu reaksi',
  ],
  readingSections: [
    {
      heading: 'Menentukan Pereaksi Pembatas',
      body: 'Dalam praktik, pereaksi jarang dicampur tepat sesuai perbandingan koefisien. Pereaksi yang lebih dahulu habis disebut pereaksi pembatas karena ia membatasi jumlah produk yang dapat terbentuk. Cara menentukannya: ubah massa menjadi mol, lalu bagi mol setiap pereaksi dengan koefisiennya. Pereaksi dengan hasil bagi terkecil adalah pembatas. Pereaksi lain disebut pereaksi berlebih dan masih bersisa setelah reaksi selesai.',
    },
    {
      heading: 'Menghitung Produk dan Sisa Pereaksi',
      body: 'Setelah pereaksi pembatas diketahui, semua perhitungan lain mengacu padanya. Mol produk dihitung dari perbandingan koefisien produk terhadap pereaksi pembatas, lalu dikonversi ke massa dengan Mr. Sisa pereaksi berlebih diperoleh dari mol awal dikurangi mol yang bereaksi. Hukum kekekalan massa dapat dipakai untuk memeriksa: massa pereaksi awal harus sama dengan massa produk ditambah massa sisa.',
    },
    {
      heading: 'Rendemen Reaksi',
      body: 'Hasil yang diperoleh di laboratorium biasanya lebih kecil daripada hasil perhitungan karena sebagian zat hilang, reaksi tidak tuntas, atau terbentuk produk samping. Hasil perhitungan disebut rendemen teoretis, sedangkan hasil timbangan disebut rendemen nyata. Persen rendemen sama dengan hasil nyata dibagi hasil teoretis dikali 100%. Nilai ini menjadi ukuran efisiensi proses, misalnya dalam industri pupuk dan obat.',
    },
  ],
  keyTerms: [
    { term: 'Pereaksi pembatas', definition: 'Pereaksi yang habis lebih dahulu sehingga menentukan jumlah maksimum produk.' },
    { term: 'Pereaksi berlebih', definition: 'Pereaksi yang masih tersisa setelah pereaksi pembatas habis bereaksi.' },
    { term: 'Rendemen teoretis', definition: 'Massa produk maksimum yang dihitung dari pereaksi pembatas.' },
    { term: 'Persen rendemen', definition: 'Perbandingan hasil nyata terhadap hasil teoretis dalam persen.' },
  ],
  workedExample: {
    title: 'Sintesis amonia dari 28 g N₂ dan 10 g H₂',
    problem:
      'Pada reaksi N₂ + 3H₂ → 2NH₃, sebanyak 28 g N₂ direaksikan dengan 10 g H₂ (Ar N = 14, H = 1). Tentukan pereaksi pembatas, massa NH₃ yang terbentuk, dan massa pereaksi yang bersisa.',
    steps: [
      'Hitung mol: Mr N₂ = 2 × 14 = 28, sehingga n N₂ = 28 / 28 = 1 mol. Mr H₂ = 2, sehingga n H₂ = 10 / 2 = 5 mol.',
      'Bagi dengan koefisien: N₂ = 1 / 1 = 1; H₂ = 5 / 3 ≈ 1,67. Nilai terkecil dimiliki N₂, jadi N₂ adalah pereaksi pembatas.',
      'Mol NH₃ = (2/1) × 1 mol = 2 mol. Mr NH₃ = 14 + 3 = 17, sehingga massa NH₃ = 2 × 17 = 34 g.',
      'H₂ yang bereaksi = 3 × 1 mol = 3 mol, sehingga sisa H₂ = 5 − 3 = 2 mol = 2 × 2 = 4 g. Periksa: 28 + 10 = 38 g = 34 g + 4 g.',
    ],
    answer: 'Pereaksi pembatas N₂; NH₃ terbentuk 34 g; H₂ bersisa 4 g.',
  },
  quiz: {
    id: 'q-kim-4',
    prompt: 'Pada reaksi N₂ + 3H₂ → 2NH₃, sebanyak 2 mol N₂ direaksikan dengan 3 mol H₂. Pereaksi pembatas dan jumlah NH₃ yang terbentuk adalah:',
    options: [
      'N₂ dan 4 mol NH₃',
      'H₂ dan 2 mol NH₃',
      'H₂ dan 3 mol NH₃',
      'N₂ dan 2 mol NH₃',
    ],
    correctIndex: 1,
    explanation:
      'Bagi mol dengan koefisien: N₂ = 2/1 = 2; H₂ = 3/3 = 1. Hasil bagi terkecil dimiliki H₂, jadi H₂ adalah pembatas. Mol NH₃ = (2/3) × 3 = 2 mol.',
  },
  practice: [
    {
      id: 'q-kim-4-p1',
      prompt: 'Hasil teoretis suatu sintesis adalah 34 g, sedangkan hasil nyata yang ditimbang 27,2 g. Persen rendemennya adalah:',
      options: ['70%', '75%', '85%', '80%'],
      correctIndex: 3,
      explanation: '% rendemen = (27,2 / 34) × 100% = 0,8 × 100% = 80%.',
    },
    {
      id: 'q-kim-4-p2',
      prompt: 'Pada reaksi 2Na + Cl₂ → 2NaCl, sebanyak 4,6 g Na (Ar = 23) direaksikan dengan Cl₂ berlebih. Massa NaCl (Mr = 58,5) yang terbentuk adalah:',
      options: ['11,7 g', '5,85 g', '23,4 g', '58,5 g'],
      correctIndex: 0,
      explanation: 'n Na = 4,6 / 23 = 0,2 mol. Perbandingan Na : NaCl = 2 : 2, jadi n NaCl = 0,2 mol. Massa = 0,2 × 58,5 = 11,7 g.',
    },
  ],
  sandbox: {
    label: 'Massa air (Mr = 18)',
    unit: 'g',
    min: 1,
    max: 100,
    step: 1,
    defaultValue: 36,
    formulaLabel: 'n = m / Mr   ·   N = n × 6,02 × 10²³',
    mode: 'mole',
  },
};

const lessonHukumLaju: Lesson = {
  id: 'les-kim-5',
  title: 'Sesi 5: Hukum Laju, Orde Reaksi & Waktu Paruh',
  durationMinutes: 40,
  summary:
    'Menentukan orde reaksi dari data percobaan, menghitung tetapan laju, dan memakai waktu paruh pada reaksi orde satu.',
  keyEquation: 'v = k[A]ᵐ[B]ⁿ   ·   [A] = [A]₀ · e^(−kt)   ·   t½ = ln 2 / k ≈ 0,693 / k',
  objectives: [
    'Menjelaskan arti hukum laju dan orde reaksi',
    'Menentukan orde reaksi dari data percobaan',
    'Menghitung waktu paruh dan konsentrasi sisa pada reaksi orde satu',
  ],
  readingSections: [
    {
      heading: 'Hukum Laju dan Orde Reaksi',
      body: 'Hukum laju menyatakan hubungan laju reaksi dengan konsentrasi pereaksi: v = k[A]ᵐ[B]ⁿ. Pangkat m dan n disebut orde reaksi terhadap A dan B, dan hanya dapat ditentukan dari percobaan, bukan dari koefisien persamaan reaksi. Jumlah m + n adalah orde total. Tetapan laju k bergantung pada suhu dan katalis, tetapi tidak bergantung pada konsentrasi pereaksi.',
    },
    {
      heading: 'Menentukan Orde dari Data Percobaan',
      body: 'Bandingkan dua percobaan yang hanya berbeda pada satu konsentrasi. Jika konsentrasi A dilipatduakan dan laju tetap, ordenya 0; jika laju menjadi dua kali, orde 1; jika laju menjadi empat kali, orde 2. Secara umum, faktor perubahan laju sama dengan faktor perubahan konsentrasi dipangkatkan orde. Lakukan hal yang sama untuk setiap pereaksi, lalu hitung k dengan memasukkan satu data ke hukum laju.',
    },
    {
      heading: 'Waktu Paruh Reaksi Orde Satu',
      body: 'Pada reaksi orde satu, konsentrasi menurun secara eksponensial: [A] = [A]₀ · e^(−kt). Waktu paruh t½ adalah waktu yang diperlukan agar konsentrasi tinggal separuh, dan nilainya tetap: t½ = ln 2 / k ≈ 0,693 / k. Setelah n kali waktu paruh, konsentrasi tinggal (½)ⁿ dari semula. Peluruhan radioaktif dan banyak reaksi penguraian mengikuti pola ini.',
    },
  ],
  keyTerms: [
    { term: 'Hukum laju', definition: 'Persamaan yang menghubungkan laju reaksi dengan konsentrasi pereaksi berpangkat orde.' },
    { term: 'Orde reaksi', definition: 'Pangkat konsentrasi suatu pereaksi dalam hukum laju yang ditentukan dari eksperimen.' },
    { term: 'Tetapan laju (k)', definition: 'Konstanta pembanding pada hukum laju yang bergantung pada suhu dan katalis.' },
    { term: 'Waktu paruh (t½)', definition: 'Waktu yang diperlukan agar konsentrasi pereaksi menjadi separuh dari semula.' },
  ],
  workedExample: {
    title: 'Penguraian orde satu dengan k = 0,0231 s⁻¹',
    problem:
      'Suatu reaksi orde satu memiliki tetapan laju k = 0,0231 s⁻¹ dan konsentrasi awal [A]₀ = 1,0 M. Hitung waktu paruhnya dan konsentrasi A setelah 90 detik (gunakan ln 2 = 0,693).',
    steps: [
      'Hitung waktu paruh: t½ = 0,693 / k = 0,693 / 0,0231 = 30 detik.',
      'Hitung banyak waktu paruh dalam 90 detik: 90 / 30 = 3 kali waktu paruh.',
      'Konsentrasi tinggal (½)³ = 1/8 dari semula.',
      '[A] = 1,0 M × 1/8 = 0,125 M.',
    ],
    answer: 't½ = 30 detik; [A] setelah 90 detik = 0,125 M.',
  },
  quiz: {
    id: 'q-kim-5',
    prompt: 'Pada suhu tetap, konsentrasi A dilipatduakan (konsentrasi B tetap) dan laju reaksi menjadi 4 kali semula. Orde reaksi terhadap A adalah:',
    options: ['0', '1', '2', '4'],
    correctIndex: 2,
    explanation: 'Faktor laju = (faktor konsentrasi)^orde, jadi 4 = 2^orde, sehingga orde = 2.',
  },
  practice: [
    {
      id: 'q-kim-5-p1',
      prompt: 'Reaksi orde satu memiliki waktu paruh 20 detik. Jika konsentrasi awal 0,8 M, konsentrasi setelah 60 detik adalah:',
      options: ['0,1 M', '0,2 M', '0,4 M', '0,05 M'],
      correctIndex: 0,
      explanation: '60 / 20 = 3 waktu paruh, sehingga konsentrasi tinggal 0,8 × (½)³ = 0,8 / 8 = 0,1 M.',
    },
    {
      id: 'q-kim-5-p2',
      prompt: 'Hukum laju suatu reaksi adalah v = k[A]²[B]. Jika [A] dijadikan 3 kali dan [B] tetap, laju reaksi menjadi:',
      options: ['3 kali', '6 kali', '8 kali', '9 kali'],
      correctIndex: 3,
      explanation: 'Laju sebanding dengan [A]², sehingga faktor perubahan = 3² = 9 kali.',
    },
  ],
  sandbox: {
    label: 'Tetapan laju orde satu k',
    unit: '1/s',
    min: 0.05,
    max: 1,
    step: 0.05,
    defaultValue: 0.3,
    formulaLabel: '[A] = [A]₀ · e^(−kt)   ·   t½ = ln 2 / k',
    mode: 'rate',
  },
};

const lessonAtom: Lesson = {
  id: 'les-kim-6',
  title: 'Sesi 6: Struktur Atom & Tabel Periodik',
  durationMinutes: 35,
  summary:
    'Mengenali partikel penyusun atom, menuliskan konfigurasi elektron, dan membaca pola sifat unsur pada tabel periodik.',
  keyEquation: 'A = Z + n   ·   kapasitas kulit = 2n²   ·   Ar rata-rata = Σ (massa isotop × kelimpahan)',
  objectives: [
    'Menentukan jumlah proton, neutron, dan elektron dari notasi atom',
    'Menuliskan konfigurasi elektron dan menentukan golongan serta periode',
    'Menjelaskan kecenderungan jari-jari atom dan energi ionisasi dalam tabel periodik',
  ],
  readingSections: [
    {
      heading: 'Partikel Penyusun Atom',
      body: 'Atom tersusun atas inti yang berisi proton (bermuatan positif) dan neutron (netral), serta elektron (bermuatan negatif) yang mengelilingi inti. Nomor atom (Z) sama dengan jumlah proton, sedangkan nomor massa (A) adalah jumlah proton ditambah neutron. Pada atom netral, jumlah elektron sama dengan jumlah proton. Isotop adalah atom dari unsur yang sama dengan nomor massa berbeda karena jumlah neutronnya berbeda.',
    },
    {
      heading: 'Konfigurasi Elektron dan Elektron Valensi',
      body: 'Elektron menempati kulit-kulit dengan kapasitas maksimum 2n² elektron: kulit K (n = 1) menampung 2, kulit L menampung 8, dan kulit M menampung hingga 18. Untuk unsur golongan utama, kulit terluar berisi paling banyak 8 elektron. Contoh: Na (Z = 11) berkonfigurasi 2.8.1 dan Cl (Z = 17) berkonfigurasi 2.8.7. Elektron pada kulit terluar disebut elektron valensi dan menentukan sifat kimia unsur.',
    },
    {
      heading: 'Pola Keperiodikan Sifat Unsur',
      body: 'Tabel periodik menyusun unsur menurut kenaikan nomor atom. Nomor periode sama dengan jumlah kulit, dan nomor golongan utama sama dengan jumlah elektron valensi. Dari kiri ke kanan dalam satu periode, jari-jari atom mengecil, sedangkan energi ionisasi dan keelektronegatifan cenderung naik. Dari atas ke bawah dalam satu golongan, jari-jari atom membesar dan energi ionisasi cenderung menurun.',
    },
  ],
  keyTerms: [
    { term: 'Nomor atom (Z)', definition: 'Jumlah proton dalam inti atom yang menjadi identitas suatu unsur.' },
    { term: 'Nomor massa (A)', definition: 'Jumlah proton dan neutron dalam inti atom.' },
    { term: 'Isotop', definition: 'Atom-atom unsur yang sama dengan jumlah neutron berbeda.' },
    { term: 'Elektron valensi', definition: 'Elektron pada kulit terluar yang berperan dalam pembentukan ikatan.' },
  ],
  workedExample: {
    title: 'Massa atom relatif klorin dari dua isotop',
    problem:
      'Klorin alam terdiri atas 75% isotop ³⁵Cl dan 25% isotop ³⁷Cl. Nomor atom Cl = 17. Tentukan jumlah neutron tiap isotop, Ar rata-rata Cl, serta konfigurasi elektron dan letaknya dalam tabel periodik.',
    steps: [
      'Neutron = A − Z: untuk ³⁵Cl adalah 35 − 17 = 18; untuk ³⁷Cl adalah 37 − 17 = 20.',
      'Ar rata-rata = (35 × 75 + 37 × 25) / 100 = (2.625 + 925) / 100.',
      'Ar rata-rata = 3.550 / 100 = 35,5.',
      'Konfigurasi Cl (Z = 17) adalah 2.8.7: tiga kulit berarti periode 3, tujuh elektron valensi berarti golongan VIIA.',
    ],
    answer: 'Neutron 18 dan 20; Ar rata-rata Cl = 35,5; konfigurasi 2.8.7 (golongan VIIA, periode 3).',
  },
  quiz: {
    id: 'q-kim-6',
    prompt: 'Atom natrium dengan notasi ²³₁₁Na memiliki jumlah neutron sebanyak:',
    options: ['11', '23', '34', '12'],
    correctIndex: 3,
    explanation: 'Neutron = A − Z = 23 − 11 = 12.',
  },
  practice: [
    {
      id: 'q-kim-6-p1',
      prompt: 'Unsur dengan nomor atom 16 terletak pada golongan dan periode:',
      options: ['Golongan IVA, periode 2', 'Golongan VIA, periode 3', 'Golongan VIA, periode 2', 'Golongan VIIA, periode 3'],
      correctIndex: 1,
      explanation: 'Konfigurasi Z = 16 adalah 2.8.6: tiga kulit (periode 3) dan enam elektron valensi (golongan VIA).',
    },
    {
      id: 'q-kim-6-p2',
      prompt: 'Ion Mg²⁺ berasal dari atom Mg dengan nomor atom 12. Jumlah elektron pada ion tersebut adalah:',
      options: ['12', '14', '10', '8'],
      correctIndex: 2,
      explanation: 'Atom Mg netral memiliki 12 elektron. Pembentukan Mg²⁺ melepas 2 elektron sehingga tersisa 12 − 2 = 10 elektron.',
    },
  ],
};

const lessonIkatan: Lesson = {
  id: 'les-kim-7',
  title: 'Sesi 7: Ikatan Ion & Ikatan Kovalen',
  durationMinutes: 36,
  summary:
    'Membandingkan pembentukan ikatan ion dan kovalen berdasarkan aturan oktet, menentukan rumus senyawa, serta menghubungkannya dengan sifat fisik.',
  keyEquation: 'Ion: logam → kation (melepas e⁻), nonlogam → anion (menerima e⁻)   ·   Kovalen: pemakaian bersama pasangan elektron',
  objectives: [
    'Menjelaskan pembentukan ikatan ion dan ikatan kovalen menurut aturan oktet',
    'Menentukan rumus senyawa ion dan massa molekul relatifnya',
    'Membedakan sifat fisik senyawa ion dan senyawa kovalen',
  ],
  readingSections: [
    {
      heading: 'Aturan Oktet dan Ikatan Ion',
      body: 'Atom cenderung mencapai konfigurasi elektron gas mulia, yaitu delapan elektron valensi (oktet) atau dua untuk helium. Ikatan ion terbentuk ketika atom logam melepas elektron menjadi kation dan atom nonlogam menerima elektron menjadi anion. Gaya tarik elektrostatik antara ion berlawanan muatan itulah yang disebut ikatan. Contohnya NaCl, dengan Na⁺ dan Cl⁻ tersusun teratur dalam kisi kristal.',
    },
    {
      heading: 'Ikatan Kovalen dan Polaritas',
      body: 'Ikatan kovalen terbentuk dari pemakaian bersama pasangan elektron antaratom nonlogam. Pasangan yang dipakai bersama disebut pasangan elektron ikatan (PEI), sedangkan pasangan yang tidak terlibat ikatan disebut pasangan elektron bebas (PEB). Jika dua atom berbeda keelektronegatifan, elektron tertarik lebih kuat ke atom yang lebih elektronegatif sehingga ikatan bersifat polar, seperti pada H–Cl dan H₂O.',
    },
    {
      heading: 'Sifat Fisik Senyawa Ion dan Kovalen',
      body: 'Senyawa ion berwujud padat kristal, bertitik leleh tinggi, dan rapuh. Lelehan maupun larutannya menghantarkan listrik karena ion-ionnya bebas bergerak. Senyawa kovalen sederhana umumnya bertitik leleh rendah dan tidak menghantarkan listrik. Perbedaan ini bersumber dari kuatnya gaya elektrostatik antar-ion dibandingkan gaya tarik antarmolekul yang lemah pada senyawa kovalen.',
    },
  ],
  keyTerms: [
    { term: 'Aturan oktet', definition: 'Kecenderungan atom mencapai delapan elektron pada kulit terluar agar stabil.' },
    { term: 'Ikatan ion', definition: 'Gaya tarik elektrostatik antara kation dan anion hasil serah-terima elektron.' },
    { term: 'Ikatan kovalen', definition: 'Ikatan yang terbentuk karena pemakaian bersama pasangan elektron oleh dua atom.' },
    { term: 'Pasangan elektron bebas', definition: 'Pasangan elektron valensi yang tidak digunakan untuk membentuk ikatan.' },
  ],
  workedExample: {
    title: 'Senyawa dari magnesium dan klorin',
    problem:
      'Unsur Mg (Z = 12) bereaksi dengan Cl (Z = 17). Tentukan jenis ikatan, rumus senyawa, dan Mr senyawa tersebut (Ar Mg = 24, Cl = 35,5).',
    steps: [
      'Konfigurasi Mg = 2.8.2 sehingga melepas 2 elektron menjadi Mg²⁺. Konfigurasi Cl = 2.8.7 sehingga menerima 1 elektron menjadi Cl⁻.',
      'Logam dan nonlogam saling serah-terima elektron, jadi ikatannya ikatan ion.',
      'Agar muatan total nol, satu Mg²⁺ memerlukan dua Cl⁻, sehingga rumusnya MgCl₂.',
      'Mr MgCl₂ = 24 + (2 × 35,5) = 24 + 71 = 95.',
    ],
    answer: 'Ikatan ion; rumus MgCl₂; Mr = 95.',
  },
  quiz: {
    id: 'q-kim-7',
    prompt: 'Di antara senyawa berikut, yang berikatan kovalen adalah:',
    options: ['NaCl', 'CaO', 'CH₄', 'MgCl₂'],
    correctIndex: 2,
    explanation: 'CH₄ terbentuk dari atom-atom nonlogam (C dan H) yang memakai bersama pasangan elektron. Ketiga senyawa lain terdiri atas logam dan nonlogam sehingga berikatan ion.',
  },
  practice: [
    {
      id: 'q-kim-7-p1',
      prompt: 'Jumlah pasangan elektron bebas pada atom pusat N dalam molekul NH₃ adalah:',
      options: ['0', '1', '2', '3'],
      correctIndex: 1,
      explanation: 'N memiliki 5 elektron valensi. Tiga di antaranya dipakai untuk ikatan dengan 3 atom H, sehingga tersisa 2 elektron, yaitu 1 pasangan elektron bebas.',
    },
    {
      id: 'q-kim-7-p2',
      prompt: 'Unsur X (Z = 19) bereaksi dengan unsur Y (Z = 9). Jenis ikatan dan rumus senyawa yang terbentuk adalah:',
      options: ['Ion, XY', 'Ion, XY₂', 'Kovalen, XY', 'Ion, X₂Y'],
      correctIndex: 0,
      explanation: 'X (2.8.8.1) melepas 1 elektron menjadi X⁺, Y (2.7) menerima 1 elektron menjadi Y⁻. Perbandingan 1 : 1 menghasilkan senyawa ion XY.',
    },
  ],
};

const lessonAsamBasa: Lesson = {
  id: 'les-kim-8',
  title: 'Sesi 8: Asam, Basa & Perhitungan pH',
  durationMinutes: 40,
  summary:
    'Membedakan asam-basa kuat dan lemah serta menghitung pH larutan dari konsentrasi dan tetapan ionisasi.',
  keyEquation: 'pH = −log[H⁺]   ·   pOH = −log[OH⁻]   ·   pH + pOH = 14',
  objectives: [
    'Membedakan asam dan basa kuat dengan yang lemah',
    'Menghitung pH asam kuat, basa kuat, dan asam lemah',
    'Menjelaskan arti selisih satu satuan pH terhadap konsentrasi H⁺',
  ],
  readingSections: [
    {
      heading: 'Konsep Asam dan Basa',
      body: 'Menurut Arrhenius, asam melepaskan ion H⁺ dalam air, sedangkan basa melepaskan ion OH⁻. Asam kuat seperti HCl terionisasi sempurna, sementara asam lemah seperti CH₃COOH hanya terionisasi sebagian dan berada dalam kesetimbangan. Hal serupa berlaku bagi basa kuat (NaOH, Ba(OH)₂) dan basa lemah (NH₃). Kekuatan asam ditentukan oleh derajat ionisasi, bukan oleh konsentrasi larutannya.',
    },
    {
      heading: 'Skala pH',
      body: 'pH didefinisikan sebagai −log[H⁺]. Setiap penurunan satu satuan pH berarti [H⁺] naik sepuluh kali lipat. Pada 25 °C, air murni memiliki [H⁺] = [OH⁻] = 10⁻⁷ M sehingga pH = 7 (netral); pH kurang dari 7 bersifat asam dan pH lebih dari 7 bersifat basa. Hubungan pH + pOH = 14 berlaku karena Kw = [H⁺][OH⁻] = 10⁻¹⁴.',
    },
    {
      heading: 'Menghitung pH Asam dan Basa',
      body: 'Untuk asam kuat, [H⁺] = a × M dengan a adalah valensi asam (jumlah H⁺ yang dilepas). Untuk basa kuat, [OH⁻] = b × M. Untuk asam lemah monoprotik, [H⁺] = √(Ka × M), dengan Ka tetapan ionisasi asam. Setelah [H⁺] diperoleh, hitung pH = −log[H⁺]. Untuk basa, hitung pOH lebih dahulu, kemudian pH = 14 − pOH.',
    },
  ],
  keyTerms: [
    { term: 'pH', definition: 'Negatif logaritma basis 10 dari konsentrasi ion H⁺ dalam larutan.' },
    { term: 'Asam kuat', definition: 'Asam yang terionisasi sempurna dalam air.' },
    { term: 'Asam lemah', definition: 'Asam yang hanya terionisasi sebagian dan memiliki tetapan ionisasi Ka.' },
    { term: 'Kw', definition: 'Tetapan kesetimbangan air, sama dengan [H⁺][OH⁻] = 10⁻¹⁴ pada 25 °C.' },
  ],
  workedExample: {
    title: 'pH larutan basa kuat Ba(OH)₂ 0,005 M',
    problem: 'Hitung pH larutan Ba(OH)₂ 0,005 M pada suhu 25 °C.',
    steps: [
      'Tuliskan ionisasi: Ba(OH)₂ → Ba²⁺ + 2OH⁻, sehingga valensi basa b = 2.',
      '[OH⁻] = 2 × 0,005 = 0,01 M = 10⁻² M.',
      'pOH = −log 10⁻² = 2.',
      'pH = 14 − pOH = 14 − 2 = 12.',
    ],
    answer: 'pH = 12 (bersifat basa).',
  },
  quiz: {
    id: 'q-kim-8',
    prompt: 'Larutan HCl 0,001 M memiliki pH sebesar:',
    options: ['1', '2', '3', '11'],
    correctIndex: 2,
    explanation: 'HCl asam kuat bervalensi 1, sehingga [H⁺] = 0,001 = 10⁻³ M dan pH = 3.',
  },
  practice: [
    {
      id: 'q-kim-8-p1',
      prompt: 'Larutan CH₃COOH 0,001 M memiliki Ka = 10⁻⁵. Nilai pH larutan tersebut adalah:',
      options: ['4', '3', '5', '2'],
      correctIndex: 0,
      explanation: '[H⁺] = √(Ka × M) = √(10⁻⁵ × 10⁻³) = √10⁻⁸ = 10⁻⁴ M, sehingga pH = 4.',
    },
    {
      id: 'q-kim-8-p2',
      prompt: 'Dibandingkan larutan pH 5, larutan pH 3 memiliki konsentrasi H⁺ yang:',
      options: ['10 kali lebih besar', '100 kali lebih besar', '100 kali lebih kecil', '2 kali lebih besar'],
      correctIndex: 1,
      explanation: 'Selisih 2 satuan pH berarti perbedaan 10² = 100 kali. pH yang lebih rendah memiliki [H⁺] lebih besar.',
    },
  ],
  sandbox: {
    label: 'Nilai pH larutan',
    unit: 'pH',
    min: 0,
    max: 14,
    step: 0.1,
    defaultValue: 7,
    formulaLabel: 'pH = −log[H⁺]   ·   [H⁺] = 10^(−pH)',
    mode: 'ph',
  },
};

const lessonKesetimbangan: Lesson = {
  id: 'les-kim-9',
  title: 'Sesi 9: Kesetimbangan Kimia & Asas Le Chatelier',
  durationMinutes: 40,
  summary:
    'Menuliskan dan menghitung tetapan kesetimbangan Kc serta meramalkan arah pergeseran kesetimbangan akibat perubahan kondisi.',
  keyEquation: 'Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)   untuk   aA + bB ⇌ cC + dD',
  objectives: [
    'Menjelaskan ciri kesetimbangan dinamis',
    'Menuliskan ekspresi Kc dan menghitung nilainya dari data konsentrasi',
    'Meramalkan arah pergeseran kesetimbangan dengan asas Le Chatelier',
  ],
  readingSections: [
    {
      heading: 'Kesetimbangan Dinamis',
      body: 'Banyak reaksi bersifat reversibel: produk dapat kembali menjadi pereaksi. Kesetimbangan dinamis tercapai ketika laju reaksi maju sama dengan laju reaksi balik sehingga konsentrasi setiap zat tidak lagi berubah, walaupun reaksi tetap berlangsung di tingkat molekul. Kesetimbangan hanya tercapai dalam sistem tertutup dan ditandai dengan panah dua arah (⇌).',
    },
    {
      heading: 'Tetapan Kesetimbangan',
      body: 'Untuk reaksi aA + bB ⇌ cC + dD, Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ) dengan konsentrasi pada keadaan setimbang. Zat padat dan cairan murni tidak dituliskan dalam ekspresi Kc. Nilai Kc besar berarti produk dominan, sedangkan Kc kecil berarti pereaksi dominan. Hanya suhu yang dapat mengubah nilai Kc. Kuosien reaksi Q dihitung dengan rumus yang sama pada kondisi sembarang; jika Q < Kc, reaksi bergeser ke kanan.',
    },
    {
      heading: 'Asas Le Chatelier',
      body: 'Jika sistem setimbang diganggu, sistem bergeser untuk mengurangi gangguan itu. Menambah pereaksi menggeser kesetimbangan ke kanan. Menaikkan tekanan (memperkecil volume) menggeser ke sisi dengan jumlah mol gas lebih sedikit. Menaikkan suhu menggeser ke arah reaksi endoterm. Katalis mempercepat tercapainya kesetimbangan tetapi tidak menggeser posisi maupun mengubah Kc. Asas ini dipakai dalam proses Haber untuk membuat amonia.',
    },
  ],
  keyTerms: [
    { term: 'Kesetimbangan dinamis', definition: 'Keadaan ketika laju reaksi maju sama dengan laju reaksi balik sehingga konsentrasi tetap.' },
    { term: 'Tetapan kesetimbangan (Kc)', definition: 'Perbandingan hasil kali konsentrasi produk terhadap pereaksi berpangkat koefisien pada keadaan setimbang.' },
    { term: 'Asas Le Chatelier', definition: 'Prinsip bahwa sistem setimbang yang diganggu akan bergeser untuk mengurangi gangguan tersebut.' },
    { term: 'Kuosien reaksi (Q)', definition: 'Nilai ekspresi Kc yang dihitung dari konsentrasi pada sembarang waktu.' },
  ],
  workedExample: {
    title: 'Kc untuk sintesis amonia',
    problem:
      'Pada suhu tertentu, kesetimbangan N₂(g) + 3H₂(g) ⇌ 2NH₃(g) memiliki [N₂] = 0,5 M, [H₂] = 0,2 M, dan [NH₃] = 0,4 M. Hitung Kc.',
    steps: [
      'Tuliskan ekspresi: Kc = [NH₃]² / ([N₂][H₂]³).',
      'Substitusi data: Kc = (0,4)² / (0,5 × (0,2)³).',
      'Hitung pembilang: (0,4)² = 0,16. Hitung penyebut: (0,2)³ = 0,008, lalu 0,5 × 0,008 = 0,004.',
      'Kc = 0,16 / 0,004 = 40.',
    ],
    answer: 'Kc = 40 (produk dominan).',
  },
  quiz: {
    id: 'q-kim-9',
    prompt: 'Pada reaksi 2SO₂(g) + O₂(g) ⇌ 2SO₃(g) dengan ΔH < 0, tindakan yang menggeser kesetimbangan ke arah SO₃ adalah:',
    options: [
      'Menaikkan suhu sistem',
      'Memperbesar volume wadah',
      'Memperkecil volume wadah',
      'Menambahkan katalis',
    ],
    correctIndex: 2,
    explanation: 'Sisi kiri memiliki 3 mol gas dan sisi kanan 2 mol gas. Memperkecil volume (menaikkan tekanan) menggeser kesetimbangan ke sisi dengan mol gas lebih sedikit, yaitu ke SO₃. Kenaikan suhu justru menggeser ke kiri karena reaksi maju eksoterm, dan katalis tidak menggeser posisi.',
  },
  practice: [
    {
      id: 'q-kim-9-p1',
      prompt: 'Ekspresi Kc untuk reaksi CaCO₃(s) ⇌ CaO(s) + CO₂(g) adalah:',
      options: ['Kc = [CaO][CO₂] / [CaCO₃]', 'Kc = [CaCO₃] / [CO₂]', 'Kc = 1 / [CO₂]', 'Kc = [CO₂]'],
      correctIndex: 3,
      explanation: 'Zat padat tidak dituliskan dalam ekspresi Kc, sehingga hanya CO₂(g) yang tersisa: Kc = [CO₂].',
    },
    {
      id: 'q-kim-9-p2',
      prompt: 'Pada kesetimbangan H₂ + I₂ ⇌ 2HI diperoleh [H₂] = 0,2 M, [I₂] = 0,2 M, dan [HI] = 0,8 M. Nilai Kc adalah:',
      options: ['4', '16', '8', '32'],
      correctIndex: 1,
      explanation: 'Kc = [HI]² / ([H₂][I₂]) = (0,8)² / (0,2 × 0,2) = 0,64 / 0,04 = 16.',
    },
  ],
};

const lessonTermokimia: Lesson = {
  id: 'les-kim-10',
  title: 'Sesi 10: Termokimia, Kalorimetri & Hukum Hess',
  durationMinutes: 42,
  summary:
    'Menghitung kalor reaksi dari data kalorimeter, serta menentukan perubahan entalpi memakai hukum Hess dan entalpi pembentukan.',
  keyEquation: 'q = m · c · ΔT   ·   ΔH = Σ ΔHf produk − Σ ΔHf pereaksi',
  objectives: [
    'Membedakan reaksi eksoterm dan endoterm',
    'Menghitung ΔH reaksi dari data kalorimeter',
    'Menghitung ΔH reaksi dengan hukum Hess dan entalpi pembentukan standar',
  ],
  readingSections: [
    {
      heading: 'Entalpi, Eksoterm, dan Endoterm',
      body: 'Termokimia mempelajari kalor yang menyertai reaksi kimia. Perubahan entalpi (ΔH) adalah kalor reaksi pada tekanan tetap. Reaksi eksoterm melepas kalor ke lingkungan sehingga suhu sekitar naik dan ΔH bernilai negatif; reaksi endoterm menyerap kalor sehingga suhu sekitar turun dan ΔH bernilai positif. Satuan ΔH lazimnya kJ/mol untuk persamaan termokimia dengan koefisien setara.',
    },
    {
      heading: 'Kalorimetri',
      body: 'Kalor reaksi diukur dengan kalorimeter. Kalor yang diterima larutan dihitung dengan q = m · c · ΔT, dengan m massa larutan, c kalor jenis (air sekitar 4,2 J/g°C), dan ΔT perubahan suhu. Kalor reaksi sama besar tetapi berlawanan tanda dengan kalor larutan: q reaksi = −q larutan. Jika dibagi mol zat yang bereaksi, diperoleh ΔH per mol.',
    },
    {
      heading: 'Hukum Hess dan Entalpi Pembentukan',
      body: 'Hukum Hess menyatakan bahwa ΔH suatu reaksi hanya bergantung pada keadaan awal dan akhir, bukan pada lintasan. Karena itu ΔH dapat dijumlahkan dari beberapa tahap reaksi. Cara lain: ΔH reaksi = Σ ΔHf produk − Σ ΔHf pereaksi, dengan ΔHf unsur bebas bernilai nol. Cara ketiga memakai energi ikatan: ΔH = Σ energi ikatan putus − Σ energi ikatan terbentuk.',
    },
  ],
  keyTerms: [
    { term: 'Entalpi reaksi (ΔH)', definition: 'Kalor yang diserap atau dilepas reaksi pada tekanan tetap.' },
    { term: 'Reaksi eksoterm', definition: 'Reaksi yang melepas kalor ke lingkungan dengan ΔH negatif.' },
    { term: 'Kalorimeter', definition: 'Alat untuk mengukur kalor reaksi berdasarkan perubahan suhu zat penyerap kalor.' },
    { term: 'Hukum Hess', definition: 'Aturan bahwa perubahan entalpi total hanya bergantung pada keadaan awal dan akhir reaksi.' },
  ],
  workedExample: {
    title: 'Kalor penetralan HCl dan NaOH',
    problem:
      'Sebanyak 50 mL HCl 1 M dicampur dengan 50 mL NaOH 1 M dalam kalorimeter. Suhu naik dari 27,0 °C menjadi 33,0 °C. Anggap massa jenis larutan 1 g/mL dan kalor jenis larutan 4,2 J/g°C. Hitung ΔH penetralan per mol air.',
    steps: [
      'Massa larutan = 100 mL × 1 g/mL = 100 g, dan ΔT = 33,0 − 27,0 = 6,0 °C.',
      'q larutan = m · c · ΔT = 100 × 4,2 × 6,0 = 2.520 J = 2,52 kJ.',
      'Mol HCl = 1 M × 0,05 L = 0,05 mol (habis bereaksi dengan 0,05 mol NaOH), sehingga terbentuk 0,05 mol H₂O.',
      'Reaksi melepas kalor sebesar 2,52 kJ: ΔH = −2,52 kJ / 0,05 mol = −50,4 kJ/mol.',
    ],
    answer: 'ΔH penetralan = −50,4 kJ/mol (eksoterm).',
  },
  quiz: {
    id: 'q-kim-10',
    prompt: 'Sebanyak 200 g air (c = 4,2 J/g°C) dipanaskan sehingga suhunya naik 5 °C. Kalor yang diserap air adalah:',
    options: ['0,21 kJ', '4,2 kJ', '42 kJ', '840 kJ'],
    correctIndex: 1,
    explanation: 'q = m · c · ΔT = 200 × 4,2 × 5 = 4.200 J = 4,2 kJ.',
  },
  practice: [
    {
      id: 'q-kim-10-p1',
      prompt: 'Diketahui C + O₂ → CO₂ dengan ΔH = −394 kJ dan CO + ½O₂ → CO₂ dengan ΔH = −283 kJ. ΔH untuk reaksi C + ½O₂ → CO adalah:',
      options: ['+111 kJ', '−505 kJ', '−677 kJ', '−111 kJ'],
      correctIndex: 3,
      explanation: 'Balik reaksi kedua (ΔH menjadi +283) lalu jumlahkan dengan reaksi pertama: −394 + 283 = −111 kJ.',
    },
    {
      id: 'q-kim-10-p2',
      prompt: 'Untuk CH₄ + 2O₂ → CO₂ + 2H₂O(l), diketahui ΔHf CH₄ = −75, CO₂ = −394, dan H₂O(l) = −286 kJ/mol. ΔH pembakaran CH₄ adalah:',
      options: ['−891 kJ', '−605 kJ', '+891 kJ', '−1.041 kJ'],
      correctIndex: 0,
      explanation: 'ΔH = [−394 + 2(−286)] − [−75 + 2(0)] = −966 + 75 = −891 kJ.',
    },
  ],
};

export const KIMIA_EXTRA: CourseExtra = {
  appendLessons: {
    'mod-kim-1': [lessonPereaksiPembatas],
    'mod-kim-2': [lessonHukumLaju],
  },
  newModules: [
    {
      id: 'mod-kim-3',
      title: '03. Struktur Atom & Ikatan Kimia',
      lessons: [lessonAtom, lessonIkatan],
    },
    {
      id: 'mod-kim-4',
      title: '04. Asam-Basa, Kesetimbangan & Termokimia',
      lessons: [lessonAsamBasa, lessonKesetimbangan, lessonTermokimia],
    },
  ],
  examQuestions: {
    'tes-1': [
      {
        id: 'kim-t1-q3',
        prompt: 'Pada reaksi 2H₂ + O₂ → 2H₂O, sebanyak 4 g H₂ (Mr = 2) direaksikan dengan 16 g O₂ (Mr = 32). Pereaksi pembatas dan massa air yang terbentuk adalah:',
        options: ['H₂ dan 36 g', 'O₂ dan 18 g', 'O₂ dan 36 g', 'H₂ dan 18 g'],
        correctIndex: 1,
        explanation: 'n H₂ = 4/2 = 2 mol dan n O₂ = 16/32 = 0,5 mol. Hasil bagi koefisien: H₂ = 2/2 = 1; O₂ = 0,5/1 = 0,5. O₂ adalah pembatas. Mol H₂O = 2 × 0,5 = 1 mol, massanya 1 × 18 = 18 g.',
      },
      {
        id: 'kim-t1-q4',
        prompt: 'Sebanyak 6 g karbon (Ar = 12) dibakar sempurna menurut C + O₂ → CO₂ dan diperoleh 17,6 g CO₂ (Mr = 44). Persen rendemen reaksi adalah:',
        options: ['64%', '70%', '75%', '80%'],
        correctIndex: 3,
        explanation: 'n C = 6/12 = 0,5 mol, sehingga CO₂ teoretis = 0,5 × 44 = 22 g. Persen rendemen = (17,6 / 22) × 100% = 80%.',
      },
      {
        id: 'kim-t1-q5',
        prompt: 'Data percobaan: (1) [A] = 0,1 M, [B] = 0,1 M, v = 2; (2) [A] = 0,2 M, [B] = 0,1 M, v = 8; (3) [A] = 0,1 M, [B] = 0,2 M, v = 4 (satuan laju sama). Hukum laju reaksi tersebut adalah:',
        options: ['v = k[A]²[B]', 'v = k[A][B]', 'v = k[A][B]²', 'v = k[A]²[B]²'],
        correctIndex: 0,
        explanation: 'Dari (1) ke (2), [A] dua kali dan laju 4 kali, jadi orde A = 2. Dari (1) ke (3), [B] dua kali dan laju 2 kali, jadi orde B = 1. Hukum laju: v = k[A]²[B].',
      },
      {
        id: 'kim-t1-q6',
        prompt: 'Suatu reaksi orde satu memiliki waktu paruh 10 menit. Jika konsentrasi awal 0,64 M, konsentrasi setelah 40 menit adalah:',
        options: ['0,16 M', '0,08 M', '0,04 M', '0,02 M'],
        correctIndex: 2,
        explanation: '40 / 10 = 4 waktu paruh, sehingga konsentrasi tinggal (½)⁴ = 1/16 dari semula: 0,64 / 16 = 0,04 M.',
      },
    ],
    'tes-2': [
      {
        id: 'kim-t2-q3',
        prompt: 'Ion ²⁷₁₃Al³⁺ mengandung proton, neutron, dan elektron berturut-turut sebanyak:',
        options: ['13, 14, dan 13', '10, 14, dan 13', '13, 14, dan 10', '13, 27, dan 10'],
        correctIndex: 2,
        explanation: 'Proton = Z = 13. Neutron = 27 − 13 = 14. Atom netral memiliki 13 elektron; ion Al³⁺ melepas 3 elektron sehingga tersisa 10.',
      },
      {
        id: 'kim-t2-q4',
        prompt: 'Unsur dengan nomor atom 20 terletak pada golongan dan periode:',
        options: ['Golongan IIA, periode 4', 'Golongan IIA, periode 3', 'Golongan VIIIA, periode 4', 'Golongan IVA, periode 2'],
        correctIndex: 0,
        explanation: 'Konfigurasi elektron Z = 20 adalah 2.8.8.2: empat kulit (periode 4) dan dua elektron valensi (golongan IIA).',
      },
      {
        id: 'kim-t2-q5',
        prompt: 'Jumlah pasangan elektron bebas pada atom oksigen dalam molekul H₂O adalah:',
        options: ['0', '1', '3', '2'],
        correctIndex: 3,
        explanation: 'O memiliki 6 elektron valensi. Dua dipakai berikatan dengan dua atom H, sisanya 4 elektron membentuk 2 pasangan elektron bebas.',
      },
      {
        id: 'kim-t2-q6',
        prompt: 'Unsur Al (Z = 13) bereaksi dengan O (Z = 8). Rumus senyawa ion yang terbentuk adalah:',
        options: ['AlO', 'Al₂O₃', 'Al₃O₂', 'AlO₃'],
        correctIndex: 1,
        explanation: 'Al melepas 3 elektron menjadi Al³⁺ dan O menerima 2 elektron menjadi O²⁻. Agar netral diperlukan 2 Al³⁺ (+6) dan 3 O²⁻ (−6), yaitu Al₂O₃.',
      },
    ],
    'ujian-akhir': [
      {
        id: 'kim-fin-q3',
        prompt: 'Sebanyak 5,85 g NaCl (Mr = 58,5) dilarutkan dalam air hingga volume larutan 500 mL. Molaritas larutan tersebut adalah:',
        options: ['0,1 M', '0,2 M', '0,5 M', '2,0 M'],
        correctIndex: 1,
        explanation: 'n NaCl = 5,85 / 58,5 = 0,1 mol. M = n / V = 0,1 mol / 0,5 L = 0,2 M.',
      },
      {
        id: 'kim-fin-q4',
        prompt: 'Larutan NaOH 0,001 M pada 25 °C memiliki pH sebesar:',
        options: ['3', '8', '10', '11'],
        correctIndex: 3,
        explanation: 'NaOH basa kuat bervalensi 1, sehingga [OH⁻] = 10⁻³ M, pOH = 3, dan pH = 14 − 3 = 11.',
      },
      {
        id: 'kim-fin-q5',
        prompt: 'Pada reaksi N₂ + 3H₂ ⇌ 2NH₃ dengan ΔH = −92 kJ, suhu sistem kesetimbangan dinaikkan. Akibatnya:',
        options: [
          'Kesetimbangan bergeser ke kiri, NH₃ berkurang, dan Kc mengecil',
          'Kesetimbangan bergeser ke kanan dan NH₃ bertambah',
          'Kesetimbangan tidak bergeser, hanya lajunya yang naik',
          'Kesetimbangan bergeser ke kanan dan Kc membesar',
        ],
        correctIndex: 0,
        explanation: 'Reaksi maju eksoterm (ΔH negatif). Kenaikan suhu menggeser kesetimbangan ke arah endoterm, yaitu ke kiri, sehingga NH₃ berkurang. Karena suhu berubah, nilai Kc juga mengecil.',
      },
      {
        id: 'kim-fin-q6',
        prompt: 'Pembakaran 1 mol metana melepas kalor 891 kJ. Kalor yang dilepas pada pembakaran 0,5 mol metana adalah:',
        options: ['89,1 kJ', '891 kJ', '445,5 kJ', '1.782 kJ'],
        correctIndex: 2,
        explanation: 'Kalor sebanding dengan mol: 0,5 × 891 kJ = 445,5 kJ.',
      },
      {
        id: 'kim-fin-q7',
        prompt: 'Sifat berikut yang khas untuk senyawa ion adalah:',
        options: [
          'Titik leleh rendah dan mudah menguap',
          'Berwujud gas pada suhu kamar',
          'Padatannya menghantarkan listrik dengan baik',
          'Lelehannya menghantarkan listrik',
        ],
        correctIndex: 3,
        explanation: 'Dalam lelehan, ion-ion bebas bergerak sehingga dapat menghantarkan listrik. Padatan ion tidak menghantarkan karena ion terikat pada kisi, dan titik lelehnya tinggi.',
      },
      {
        id: 'kim-fin-q8',
        prompt: 'Sebanyak 11,5 g Na (Ar = 23) direaksikan dengan Cl₂ berlebih menurut 2Na + Cl₂ → 2NaCl. Massa NaCl (Mr = 58,5) yang terbentuk adalah:',
        options: ['11,7 g', '29,25 g', '58,5 g', '14,6 g'],
        correctIndex: 1,
        explanation: 'n Na = 11,5 / 23 = 0,5 mol. Perbandingan Na : NaCl = 1 : 1, sehingga n NaCl = 0,5 mol dan massanya 0,5 × 58,5 = 29,25 g.',
      },
      {
        id: 'kim-fin-q9',
        prompt: 'Sebanyak 10 mL HCl 0,1 M diencerkan dengan air hingga volume 1.000 mL. pH larutan setelah pengenceran adalah:',
        options: ['3', '1', '2', '4'],
        correctIndex: 0,
        explanation: 'M₂ = (M₁ · V₁) / V₂ = (0,1 × 10) / 1.000 = 0,001 M = 10⁻³ M. HCl asam kuat, sehingga pH = 3.',
      },
      {
        id: 'kim-fin-q10',
        prompt: 'Pada reaksi reversibel yang telah mencapai kesetimbangan, penambahan katalis akan:',
        options: [
          'Menggeser kesetimbangan ke arah produk',
          'Menaikkan nilai tetapan kesetimbangan Kc',
          'Mempercepat tercapainya kesetimbangan tanpa mengubah Kc',
          'Menurunkan jumlah mol seluruh zat',
        ],
        correctIndex: 2,
        explanation: 'Katalis menurunkan energi aktivasi reaksi maju dan balik sama besar, sehingga kesetimbangan dicapai lebih cepat. Posisi kesetimbangan dan nilai Kc tidak berubah.',
      },
    ],
  },
  glossary: [
    { term: 'Mol', definition: 'Satuan jumlah zat yang mengandung 6,02 × 10²³ partikel.' },
    { term: 'Nomor atom', definition: 'Jumlah proton dalam inti yang menentukan identitas unsur.' },
    { term: 'Isotop', definition: 'Atom-atom unsur sama dengan jumlah neutron berbeda.' },
    { term: 'Elektron valensi', definition: 'Elektron kulit terluar yang menentukan sifat kimia dan pembentukan ikatan.' },
    { term: 'Ikatan ion', definition: 'Ikatan karena tarik-menarik elektrostatik antara kation dan anion.' },
    { term: 'Ikatan kovalen', definition: 'Ikatan karena pemakaian bersama pasangan elektron antaratom nonlogam.' },
    { term: 'Pereaksi pembatas', definition: 'Pereaksi yang habis lebih dahulu dan menentukan jumlah produk maksimum.' },
    { term: 'Persen rendemen', definition: 'Perbandingan hasil nyata terhadap hasil teoretis dalam persen.' },
    { term: 'Molaritas', definition: 'Jumlah mol zat terlarut dalam satu liter larutan.' },
    { term: 'Orde reaksi', definition: 'Pangkat konsentrasi pereaksi dalam hukum laju yang ditentukan dari percobaan.' },
    { term: 'Waktu paruh', definition: 'Waktu yang diperlukan agar konsentrasi pereaksi tinggal separuh.' },
    { term: 'pH', definition: 'Ukuran keasaman larutan, yaitu −log[H⁺].' },
    { term: 'Kesetimbangan dinamis', definition: 'Keadaan ketika laju reaksi maju dan balik sama besar sehingga konsentrasi tetap.' },
    { term: 'Tetapan kesetimbangan (Kc)', definition: 'Nilai perbandingan konsentrasi produk terhadap pereaksi pada keadaan setimbang.' },
    { term: 'Entalpi reaksi (ΔH)', definition: 'Kalor yang diserap atau dilepas suatu reaksi pada tekanan tetap.' },
  ],
  project: {
    title: 'Proyek Akhir: Rancangan Penetralan Limbah Asam Laboratorium',
    brief:
      'Laboratorium sekolah memiliki 5 liter limbah HCl 0,1 M yang harus dinetralkan sebelum dibuang. Kamu diminta menyusun laporan teknis yang menghitung kebutuhan basa, memprediksi pH di setiap tahap, dan menilai kalor yang dilepas agar prosedur aman dilakukan.',
    deliverables: [
      'Tabel perhitungan mol HCl dan volume NaOH 0,2 M (atau massa NaOH padat, Mr = 40) yang diperlukan untuk menetralkan limbah',
      'Perhitungan pH awal limbah, pH setelah diencerkan 10 kali, dan pH jika NaOH ditambahkan berlebih 1 mL',
      'Estimasi kalor penetralan memakai ΔH = −57 kJ/mol dan kenaikan suhu larutan (c = 4,2 J/g°C)',
      'Prosedur kerja bernomor beserta pertimbangan keselamatan, ditutup dengan refleksi satu paragraf tentang sumber galat',
    ],
    rubric: [
      { id: 'r1', criterion: 'Ketepatan stoikiometri', description: 'Konversi mol, perbandingan koefisien, dan volume atau massa NaOH dihitung benar dengan satuan yang konsisten.', points: 30 },
      { id: 'r2', criterion: 'Perhitungan pH', description: 'pH awal, setelah pengenceran, dan setelah kelebihan basa dihitung benar dengan langkah yang runtut.', points: 25 },
      { id: 'r3', criterion: 'Analisis termokimia', description: 'Kalor dan kenaikan suhu dihitung dengan q = m · c · ΔT dan dikaitkan dengan ΔH penetralan secara benar.', points: 20 },
      { id: 'r4', criterion: 'Prosedur dan keselamatan', description: 'Langkah kerja logis, dapat diulang, dan memuat perlengkapan serta penanganan limbah yang tepat.', points: 15 },
      { id: 'r5', criterion: 'Kejelasan laporan dan refleksi', description: 'Laporan sistematis, bahasa baku, dan refleksi menyebut sumber galat dengan alasan ilmiah.', points: 10 },
    ],
  },
};
