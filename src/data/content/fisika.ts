import type {
  Lesson,
  CourseModule,
  QuizQuestion,
  KeyTerm,
  CourseProject,
  ExamStage,
} from '../../types/lms';

export interface CourseExtra {
  appendLessons: Record<string, Lesson[]>;
  newModules: CourseModule[];
  examQuestions: Record<ExamStage, QuizQuestion[]>;
  glossary: KeyTerm[];
  project: CourseProject;
}

export const FISIKA_EXTRA: CourseExtra = {
  appendLessons: {
    'mod-fis-1': [
      {
        id: 'les-fis-4',
        title: 'Sesi 4: Kinematika & Gerak Parabola',
        durationMinutes: 40,
        summary:
          'Menganalisis gerak lurus berubah beraturan dan menguraikan gerak parabola menjadi gerak horizontal dan vertikal yang saling bebas.',
        keyEquation: 'x = v₀ cos θ · t   ·   y = v₀ sin θ · t − ½ g t²   ·   R = v₀² sin 2θ / g',
        objectives: [
          'Menjelaskan perbedaan GLB dan GLBB serta arah percepatan pada gerak vertikal.',
          'Menghitung waktu terbang, tinggi maksimum, dan jangkauan gerak parabola.',
          'Menjelaskan mengapa sudut 45° memberi jangkauan terjauh pada ketinggian awal yang sama.',
        ],
        readingSections: [
          {
            heading: 'Gerak Lurus Berubah Beraturan',
            body: 'Pada GLBB percepatan a konstan sehingga kecepatan berubah secara teratur: v = v₀ + a·t, s = v₀·t + ½·a·t², dan v² = v₀² + 2·a·s. Gerak jatuh bebas dan gerak vertikal ke atas adalah GLBB dengan a = g, yaitu 9,8 m/s² (dibulatkan 10 m/s² pada soal hitung cepat). Saat benda naik, arah percepatan berlawanan dengan kecepatan sehingga benda diperlambat; di titik tertinggi kecepatannya nol sesaat.',
          },
          {
            heading: 'Gerak Parabola: Dua Gerak yang Bebas',
            body: 'Gerak parabola tanpa hambatan udara terdiri atas dua gerak yang saling bebas. Pada sumbu horizontal tidak ada percepatan, sehingga geraknya GLB dengan kecepatan vₓ = v₀ cos θ. Pada sumbu vertikal benda mengalami percepatan gravitasi −g, sehingga geraknya GLBB dengan vᵧ = v₀ sin θ − g·t. Kedua gerak hanya dihubungkan oleh waktu t; penggabungannya menghasilkan lintasan berbentuk parabola.',
          },
          {
            heading: 'Titik Tertinggi, Waktu Terbang, dan Jangkauan',
            body: 'Waktu naik ke puncak adalah t = v₀ sin θ / g, sehingga waktu terbang total (kembali ke ketinggian awal) dua kali itu. Tinggi maksimum H = v₀² sin²θ / (2g) dan jangkauan R = v₀² sin 2θ / g. Jangkauan terbesar dicapai pada θ = 45°, dan dua sudut yang saling berkomplemen, misalnya 30° dan 60°, menghasilkan jangkauan yang sama. Di puncak, kecepatan vertikal nol tetapi kecepatan horizontal tetap.',
          },
        ],
        keyTerms: [
          { term: 'GLBB', definition: 'Gerak lurus dengan percepatan tetap sehingga kecepatan berubah secara teratur.' },
          { term: 'Gerak parabola', definition: 'Gerak benda yang dilempar miring dengan lintasan melengkung akibat percepatan gravitasi.' },
          { term: 'Waktu terbang', definition: 'Selang waktu sejak benda meninggalkan titik tembak sampai kembali ke ketinggian awal.' },
          { term: 'Jangkauan (R)', definition: 'Jarak horizontal terjauh yang ditempuh benda pada gerak parabola.' },
        ],
        workedExample: {
          title: 'Bola yang ditendang dengan sudut 30°',
          problem:
            'Sebuah bola ditendang dengan kecepatan awal 20 m/s membentuk sudut 30° terhadap tanah datar. Ambil g = 10 m/s² dan abaikan hambatan udara. Tentukan waktu terbang, tinggi maksimum, dan jangkauan.',
          steps: [
            'Uraikan kecepatan awal: v₀ₓ = 20 cos 30° = 20 × 0,866 = 17,32 m/s dan v₀ᵧ = 20 sin 30° = 20 × 0,5 = 10 m/s.',
            'Waktu naik t = v₀ᵧ / g = 10 / 10 = 1 s, sehingga waktu terbang total = 2 × 1 = 2 s.',
            'Tinggi maksimum H = v₀ᵧ² / (2g) = 10² / (2 × 10) = 5 m.',
            'Jangkauan R = v₀ₓ × t_total = 17,32 × 2 = 34,64 m; pemeriksaan: v₀² sin 2θ / g = 400 × 0,866 / 10 = 34,64 m.',
          ],
          answer: 'Waktu terbang 2 s, tinggi maksimum 5 m, dan jangkauan ≈ 34,6 m.',
        },
        quiz: {
          id: 'q-fis-4',
          prompt:
            'Bola dilempar vertikal ke atas dengan kecepatan awal 20 m/s (g = 10 m/s²). Berapakah tinggi maksimum yang dicapai bola?',
          options: ['10 m', '40 m', '20 m', '200 m'],
          correctIndex: 2,
          explanation:
            'Di puncak v = 0, sehingga 0 = v₀² − 2gH dan H = v₀² / (2g) = 400 / 20 = 20 m. Pemeriksaan: waktu naik 2 s, H = 20·2 − ½·10·2² = 40 − 20 = 20 m.',
        },
        practice: [
          {
            id: 'q-fis-4-p1',
            prompt:
              'Sebuah mobil mulai bergerak dari diam dengan percepatan tetap 2 m/s² selama 5 s. Berapa jarak yang ditempuhnya?',
            options: ['10 m', '25 m', '50 m', '5 m'],
            correctIndex: 1,
            explanation:
              's = v₀t + ½at² = 0 + ½ × 2 × 5² = 25 m. Jawaban 10 m adalah kecepatan akhir (v = a·t), bukan jarak.',
          },
          {
            id: 'q-fis-4-p2',
            prompt:
              'Pada titik tertinggi lintasan gerak parabola (tanpa hambatan udara), pernyataan yang benar adalah ...',
            options: [
              'Kecepatan total nol dan percepatan nol',
              'Kecepatan horizontal nol dan percepatan g ke atas',
              'Kecepatan vertikal maksimum dan percepatan nol',
              'Kecepatan vertikal nol, percepatan g ke bawah',
            ],
            correctIndex: 3,
            explanation:
              'Di puncak hanya komponen vertikal yang nol; komponen horizontal v₀ cos θ tetap, dan percepatan gravitasi g ke bawah bekerja sepanjang lintasan.',
          },
        ],
        sandbox: {
          label: 'Sudut tembak θ',
          unit: '°',
          min: 5,
          max: 85,
          step: 1,
          defaultValue: 45,
          formulaLabel: 'R = v₀² sin 2θ / g   (v₀ = 20 m/s, g = 9,8 m/s²)',
          mode: 'projectile',
        },
      },
      {
        id: 'les-fis-5',
        title: 'Sesi 5: Gesekan, Bidang Miring & Daya',
        durationMinutes: 40,
        summary:
          'Menerapkan hukum Newton pada benda dengan gaya gesek dan bidang miring, lalu menghitung usaha serta daya mekanik.',
        keyEquation: 'fₖ = μₖ N   ·   a = g (sin θ − μₖ cos θ)   ·   P = W / t = F · v',
        objectives: [
          'Membedakan gaya gesek statis dan kinetis serta menentukan gaya normal.',
          'Menghitung percepatan benda pada bidang datar kasar dan bidang miring.',
          'Menghitung usaha dan daya rata-rata suatu gaya.',
        ],
        readingSections: [
          {
            heading: 'Gaya Gesek Statis dan Kinetis',
            body: 'Gaya gesek muncul pada bidang kontak dua benda dan arahnya melawan kecenderungan gerak. Gesekan statis menahan benda yang masih diam; besarnya menyesuaikan gaya luar hingga batas maksimum fₛ = μₛ N. Setelah benda bergerak, bekerja gesekan kinetis fₖ = μₖ N yang nilainya tetap. Umumnya μₛ > μₖ, sehingga mendorong benda yang sudah bergerak terasa lebih ringan. Pada bidang datar tanpa gaya vertikal lain, N = m g.',
          },
          {
            heading: 'Benda pada Bidang Miring',
            body: 'Pada bidang miring bersudut θ, berat benda diuraikan menjadi komponen sejajar bidang m g sin θ yang menggerakkan benda turun, dan komponen tegak lurus bidang m g cos θ yang diimbangi gaya normal, sehingga N = m g cos θ. Gesekan kinetis fₖ = μₖ m g cos θ melawan gerak turun. Dari hukum II Newton diperoleh a = g (sin θ − μₖ cos θ); pada bidang licin a = g sin θ dan tidak bergantung pada massa.',
          },
          {
            heading: 'Usaha oleh Gesekan dan Daya',
            body: 'Gaya gesek kinetis selalu berlawanan dengan perpindahan, sehingga usahanya negatif: W = −fₖ · s, dan energi mekanik berubah menjadi kalor. Daya adalah laju melakukan usaha: P = W / t, dengan satuan watt (1 W = 1 J/s). Untuk gaya tetap yang searah dengan kecepatan v berlaku P = F · v. Mesin berdaya lebih besar melakukan usaha yang sama dalam waktu lebih singkat.',
          },
        ],
        keyTerms: [
          { term: 'Gaya normal', definition: 'Gaya tegak lurus bidang kontak yang diberikan permukaan pada benda.' },
          { term: 'Koefisien gesek', definition: 'Bilangan tanpa satuan (μ) yang membandingkan gaya gesek dengan gaya normal.' },
          { term: 'Gesekan kinetis', definition: 'Gaya gesek yang bekerja pada benda yang sedang bergerak relatif terhadap permukaan.' },
          { term: 'Daya', definition: 'Usaha yang dilakukan per satuan waktu, diukur dalam watt.' },
        ],
        workedExample: {
          title: 'Balok ditarik di lantai kasar',
          problem:
            'Balok bermassa 10 kg diam di lantai datar kasar dengan μₖ = 0,2. Balok ditarik gaya horizontal tetap 50 N selama 4 s (g = 10 m/s²). Tentukan percepatan, jarak tempuh, usaha gaya tarik, dan daya rata-ratanya.',
          steps: [
            'Gaya normal N = m g = 10 × 10 = 100 N, sehingga gesekan kinetis fₖ = μₖ N = 0,2 × 100 = 20 N.',
            'Resultan gaya horizontal ΣF = F − fₖ = 50 − 20 = 30 N, jadi a = ΣF / m = 30 / 10 = 3 m/s².',
            'Setelah t = 4 s: v = a·t = 12 m/s dan jarak s = ½ a t² = ½ × 3 × 16 = 24 m.',
            'Usaha gaya tarik W = F · s = 50 × 24 = 1.200 J, daya rata-rata P = W / t = 1.200 / 4 = 300 W.',
            'Pemeriksaan energi: usaha gesek = −20 × 24 = −480 J, usaha total = 720 J sama dengan Ek = ½ × 10 × 12² = 720 J.',
          ],
          answer: 'a = 3 m/s², s = 24 m, usaha gaya tarik 1.200 J, dan daya rata-rata 300 W.',
        },
        quiz: {
          id: 'q-fis-5',
          prompt:
            'Balok 5 kg meluncur di lantai datar kasar dengan μₖ = 0,4 tanpa gaya lain (g = 10 m/s²). Berapa besar perlambatannya?',
          options: ['4 m/s²', '2 m/s²', '0,4 m/s²', '20 m/s²'],
          correctIndex: 0,
          explanation:
            'Satu-satunya gaya horizontal adalah gesekan fₖ = μₖ m g, sehingga a = μₖ g = 0,4 × 10 = 4 m/s² (arah berlawanan gerak). Massa tidak memengaruhi hasil.',
        },
        practice: [
          {
            id: 'q-fis-5-p1',
            prompt:
              'Sebuah mesin mengangkat beban 200 kg setinggi 15 m dalam waktu 20 s (g = 10 m/s²). Berapa daya rata-rata mesin?',
            options: ['150 W', '600 W', '3.000 W', '1.500 W'],
            correctIndex: 3,
            explanation:
              'W = m g h = 200 × 10 × 15 = 30.000 J, maka P = W / t = 30.000 / 20 = 1.500 W.',
          },
          {
            id: 'q-fis-5-p2',
            prompt:
              'Balok meluncur pada bidang miring licin dengan sudut 30° (g = 10 m/s²). Berapa percepatannya?',
            options: ['10 m/s²', '8,7 m/s²', '5 m/s²', '2,5 m/s²'],
            correctIndex: 2,
            explanation:
              'Pada bidang licin a = g sin θ = 10 × sin 30° = 10 × 0,5 = 5 m/s². Nilai 8,7 m/s² akan muncul jika keliru memakai cos 30°.',
          },
        ],
      },
    ],
    'mod-fis-2': [
      {
        id: 'les-fis-6',
        title: 'Sesi 6: Momentum, Impuls & Tumbukan',
        durationMinutes: 40,
        summary:
          'Menghubungkan impuls dengan perubahan momentum, menerapkan kekekalan momentum, dan membedakan jenis tumbukan.',
        keyEquation: 'p = m v   ·   I = F Δt = Δp   ·   Σp sebelum = Σp sesudah',
        objectives: [
          'Menjelaskan hubungan impuls dan perubahan momentum.',
          'Menghitung kecepatan akhir pada tumbukan dengan hukum kekekalan momentum.',
          'Membedakan tumbukan lenting sempurna, lenting sebagian, dan tidak lenting sama sekali.',
        ],
        readingSections: [
          {
            heading: 'Momentum dan Impuls',
            body: 'Momentum p = m v adalah besaran vektor yang searah dengan kecepatan, bersatuan kg·m/s. Impuls I = F · Δt adalah hasil kali gaya rata-rata dengan lamanya gaya bekerja, bersatuan N·s. Teorema impuls–momentum menyatakan I = Δp = m v₂ − m v₁. Karena itu, memperpanjang waktu tumbukan (seperti pada airbag atau matras) memperkecil gaya rata-rata untuk perubahan momentum yang sama.',
          },
          {
            heading: 'Hukum Kekekalan Momentum',
            body: 'Pada sistem terisolasi, yaitu resultan gaya luar nol, momentum total tidak berubah: m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′. Gaya antarbenda saat tumbukan sama besar dan berlawanan arah (hukum III Newton) dengan lama kerja yang sama, sehingga impulsnya saling meniadakan. Perhatikan tanda: tetapkan satu arah sebagai positif, dan kecepatan yang berlawanan arah bernilai negatif.',
          },
          {
            heading: 'Jenis Tumbukan dan Koefisien Restitusi',
            body: 'Momentum selalu kekal pada tumbukan, tetapi energi kinetik tidak selalu. Tumbukan lenting sempurna menjaga energi kinetik (e = 1). Tumbukan tidak lenting sama sekali membuat kedua benda menyatu dengan kecepatan sama (e = 0) dan kehilangan energi kinetik terbesar. Tumbukan lenting sebagian berada di antaranya (0 < e < 1), dengan e = −(v₂′ − v₁′) / (v₂ − v₁).',
          },
        ],
        keyTerms: [
          { term: 'Momentum', definition: 'Hasil kali massa dan kecepatan benda, besaran vektor bersatuan kg·m/s.' },
          { term: 'Impuls', definition: 'Hasil kali gaya rata-rata dengan selang waktu kerjanya, sama dengan perubahan momentum.' },
          { term: 'Koefisien restitusi', definition: 'Perbandingan kecepatan relatif menjauh dengan kecepatan relatif mendekat saat tumbukan.' },
          { term: 'Tumbukan tidak lenting sama sekali', definition: 'Tumbukan yang membuat kedua benda menyatu dan bergerak dengan kecepatan sama.' },
        ],
        workedExample: {
          title: 'Dua gerbong yang bergandengan',
          problem:
            'Gerbong 2.000 kg bergerak 3 m/s menumbuk gerbong 1.000 kg yang diam di rel datar, lalu keduanya menyatu. Tentukan kecepatan gabungan dan energi kinetik yang hilang.',
          steps: [
            'Momentum sebelum tumbukan: p = 2.000 × 3 + 1.000 × 0 = 6.000 kg·m/s.',
            'Setelah menyatu, massa total 3.000 kg: v′ = p / m_total = 6.000 / 3.000 = 2 m/s.',
            'Energi kinetik awal = ½ × 2.000 × 3² = 9.000 J; energi kinetik akhir = ½ × 3.000 × 2² = 6.000 J.',
            'Energi yang hilang = 9.000 − 6.000 = 3.000 J (menjadi panas dan deformasi).',
          ],
          answer: 'Kecepatan gabungan 2 m/s dan energi kinetik yang hilang 3.000 J.',
        },
        quiz: {
          id: 'q-fis-6',
          prompt:
            'Bola 0,4 kg yang diam ditendang dengan gaya rata-rata 100 N selama 0,05 s. Berapa kecepatan bola sesaat setelah ditendang?',
          options: ['2 m/s', '5 m/s', '50 m/s', '12,5 m/s'],
          correctIndex: 3,
          explanation:
            'Impuls I = F·Δt = 100 × 0,05 = 5 N·s. Karena I = m Δv dan bola awalnya diam, v = I / m = 5 / 0,4 = 12,5 m/s.',
        },
        practice: [
          {
            id: 'q-fis-6-p1',
            prompt:
              'Peluru 20 g bergerak 300 m/s menembus dan tertanam dalam balok 1,98 kg yang diam di bidang licin. Berapa kecepatan balok bersama peluru?',
            options: ['3 m/s', '6 m/s', '1,5 m/s', '30 m/s'],
            correctIndex: 0,
            explanation:
              'Momentum awal = 0,02 × 300 = 6 kg·m/s. Massa total 0,02 + 1,98 = 2,00 kg, maka v′ = 6 / 2 = 3 m/s.',
          },
          {
            id: 'q-fis-6-p2',
            prompt:
              'Bola A bergerak 5 m/s menumbuk bola B yang identik dan diam secara lenting sempurna dalam satu garis lurus. Keadaan setelah tumbukan adalah ...',
            options: [
              'A memantul −5 m/s dan B bergerak 5 m/s',
              'A dan B masing-masing bergerak 2,5 m/s',
              'A berhenti dan B bergerak 5 m/s',
              'A tetap 5 m/s dan B bergerak 5 m/s',
            ],
            correctIndex: 2,
            explanation:
              'Untuk massa sama dan tumbukan lenting sempurna, kecepatan dipertukarkan: A berhenti, B bergerak 5 m/s. Pilihan pertama melanggar kekekalan momentum, pilihan keempat menambah momentum, dan pilihan kedua kehilangan energi kinetik.',
          },
        ],
        sandbox: {
          label: 'Gaya dorong F pada benda 5 kg',
          unit: 'N',
          min: 1,
          max: 50,
          step: 1,
          defaultValue: 20,
          formulaLabel: 'a = F / m (m = 5 kg), sehingga Δv = (F · Δt) / m',
          mode: 'newton',
        },
      },
    ],
  },
  newModules: [
    {
      id: 'mod-fis-3',
      title: '03. Getaran & Gelombang Bunyi',
      lessons: [
        {
          id: 'les-fis-7',
          title: 'Sesi 7: Gerak Harmonik Sederhana',
          durationMinutes: 38,
          summary:
            'Mempelajari gaya pemulih, periode pegas dan bandul, serta energi pada getaran harmonik.',
          keyEquation: 'T = 2π√(m/k)   ·   ω = √(k/m)   ·   E = ½ k A²',
          objectives: [
            'Menjelaskan syarat terjadinya gerak harmonik sederhana.',
            'Menghitung periode dan frekuensi pegas serta bandul sederhana.',
            'Menghitung kelajuan maksimum dan energi total getaran.',
          ],
          readingSections: [
            {
              heading: 'Gaya Pemulih dan Hukum Hooke',
              body: 'Gerak harmonik sederhana (GHS) adalah gerak bolak-balik di sekitar titik setimbang yang disebabkan gaya pemulih sebanding dengan simpangan dan berlawanan arahnya: F = −k x. Pada pegas, k adalah konstanta pegas (N/m); pegas yang lebih kaku memiliki k lebih besar. Simpangan dapat dinyatakan y = A sin(ω t), dengan A amplitudo (simpangan maksimum) dan ω = 2π f frekuensi sudut dalam rad/s.',
            },
            {
              heading: 'Periode Pegas dan Bandul',
              body: 'Periode pegas T = 2π√(m/k) bertambah jika massa lebih besar dan berkurang jika pegas lebih kaku, serta tidak bergantung pada amplitudo. Bandul sederhana dengan simpangan sudut kecil (di bawah sekitar 15°) memiliki T = 2π√(L/g), bergantung pada panjang tali dan percepatan gravitasi, bukan pada massa beban. Frekuensi f = 1/T dan ω = 2π/T.',
            },
            {
              heading: 'Energi pada Gerak Harmonik',
              body: 'Energi mekanik total GHS tetap: E = ½ k A². Di simpangan x, energi potensial pegas ½ k x² dan energi kinetik ½ k (A² − x²). Di titik setimbang (x = 0) energi seluruhnya kinetik dan kelajuan maksimum v_maks = ω A; di simpangan terjauh (x = ±A) kelajuan nol dan energi seluruhnya potensial. Kelajuan di sembarang x adalah v = ω√(A² − x²).',
            },
          ],
          keyTerms: [
            { term: 'Amplitudo', definition: 'Simpangan terbesar benda yang bergetar diukur dari titik setimbang.' },
            { term: 'Periode', definition: 'Waktu yang diperlukan untuk satu getaran penuh.' },
            { term: 'Gaya pemulih', definition: 'Gaya yang selalu mengarah ke titik setimbang dan sebanding dengan simpangan.' },
            { term: 'Frekuensi sudut', definition: 'Laju perubahan fase getaran, ω = 2π f dalam rad/s.' },
          ],
          workedExample: {
            title: 'Balok pada pegas horizontal',
            problem:
              'Balok 0,5 kg terhubung ke pegas dengan k = 200 N/m pada lantai licin dan digetarkan dengan amplitudo 0,1 m. Tentukan ω, periode, frekuensi, kelajuan maksimum, dan energi total.',
            steps: [
              'Frekuensi sudut ω = √(k/m) = √(200 / 0,5) = √400 = 20 rad/s.',
              'Periode T = 2π / ω = 2π / 20 ≈ 0,314 s dan frekuensi f = 1/T ≈ 3,18 Hz.',
              'Kelajuan maksimum (di titik setimbang) v_maks = ω A = 20 × 0,1 = 2 m/s.',
              'Energi total E = ½ k A² = ½ × 200 × 0,1² = 1 J; pemeriksaan: ½ m v_maks² = ½ × 0,5 × 2² = 1 J.',
            ],
            answer: 'ω = 20 rad/s, T ≈ 0,31 s, f ≈ 3,18 Hz, v_maks = 2 m/s, dan E = 1 J.',
          },
          quiz: {
            id: 'q-fis-7',
            prompt:
              'Benda bermassa 2 kg digantung pada pegas berkonstanta 50 N/m. Berapakah periode getarannya?',
            options: ['0,63 s', '1,26 s', '2,51 s', '6,28 s'],
            correctIndex: 1,
            explanation:
              'T = 2π√(m/k) = 2π√(2/50) = 2π × 0,2 = 1,257 s ≈ 1,26 s.',
          },
          practice: [
            {
              id: 'q-fis-7-p1',
              prompt:
                'Bandul sederhana sepanjang 2,5 m berayun dengan sudut kecil di tempat bergravitasi g = 10 m/s². Berapa periodenya?',
              options: ['1,57 s', '0,50 s', '6,28 s', '3,14 s'],
              correctIndex: 3,
              explanation:
                'T = 2π√(L/g) = 2π√(2,5/10) = 2π × 0,5 = π ≈ 3,14 s.',
            },
            {
              id: 'q-fis-7-p2',
              prompt:
                'Massa beban pada pegas dijadikan 4 kali semula (k tetap). Periode getaran menjadi ...',
              options: ['4 kali semula', '½ kali semula', '2 kali semula', 'Tetap sama'],
              correctIndex: 2,
              explanation:
                'Karena T ∝ √m, massa 4 kali membuat periode √4 = 2 kali semula.',
            },
          ],
          sandbox: {
            label: 'Konstanta pegas k',
            unit: 'N/m',
            min: 10,
            max: 200,
            step: 10,
            defaultValue: 50,
            formulaLabel: 'T = 2π√(m/k)   (m = 1 kg)',
            mode: 'spring',
          },
        },
        {
          id: 'les-fis-8',
          title: 'Sesi 8: Gelombang Bunyi, Intensitas & Efek Doppler',
          durationMinutes: 40,
          summary:
            'Menghitung intensitas dan taraf intensitas bunyi, memahami gema, serta menerapkan efek Doppler.',
          keyEquation: 'I = P / (4π r²)   ·   TI = 10 log₁₀(I / I₀),  I₀ = 10⁻¹² W/m²',
          objectives: [
            'Menjelaskan sifat bunyi sebagai gelombang longitudinal dan menghitung jarak dari gema.',
            'Menghitung intensitas dan taraf intensitas bunyi pada jarak tertentu.',
            'Menerapkan efek Doppler untuk sumber atau pendengar yang bergerak.',
          ],
          readingSections: [
            {
              heading: 'Bunyi sebagai Gelombang Longitudinal',
              body: 'Bunyi adalah gelombang longitudinal yang merambat melalui medium berupa rapatan dan renggangan partikel; bunyi tidak merambat di ruang hampa. Cepat rambat bunyi di udara sekitar 340 m/s (suhu ruang), dan manusia mendengar frekuensi 20 Hz sampai 20.000 Hz. Gema terjadi akibat pantulan bunyi, sehingga jarak dinding d = v · t / 2 dengan t adalah selang waktu pergi-pulang.',
            },
            {
              heading: 'Intensitas dan Taraf Intensitas',
              body: 'Intensitas bunyi adalah daya per satuan luas, I = P / A; untuk sumber titik A = 4π r², sehingga I berbanding terbalik dengan r². Taraf intensitas TI = 10 log₁₀(I / I₀) dalam desibel (dB), dengan I₀ = 10⁻¹² W/m². Intensitas 10 kali lebih besar menambah 10 dB, jarak 10 kali lebih jauh mengurangi 20 dB, dan N sumber identik menambah 10 log N dB.',
            },
            {
              heading: 'Efek Doppler',
              body: 'Efek Doppler adalah perubahan frekuensi yang diterima pendengar akibat gerak relatif antara sumber dan pendengar. Dengan v cepat rambat bunyi: f_p = f_s (v ± v_p) / (v ∓ v_s). Tanda + pada v_p bila pendengar mendekati sumber, dan tanda − pada v_s bila sumber mendekati pendengar; keduanya menaikkan frekuensi. Bila saling menjauh, tanda dibalik dan frekuensi yang terdengar lebih rendah.',
            },
          ],
          keyTerms: [
            { term: 'Intensitas bunyi', definition: 'Daya bunyi yang menembus tegak lurus satu satuan luas permukaan, dalam W/m².' },
            { term: 'Taraf intensitas', definition: 'Ukuran logaritmik kekerasan bunyi dalam desibel relatif terhadap ambang pendengaran.' },
            { term: 'Efek Doppler', definition: 'Perubahan frekuensi yang terdengar akibat gerak relatif sumber dan pendengar.' },
            { term: 'Resonansi', definition: 'Peristiwa ikut bergetarnya benda karena menerima getaran berfrekuensi sama dengan frekuensi alaminya.' },
          ],
          workedExample: {
            title: 'Intensitas bunyi dari sumber titik',
            problem:
              'Pada jarak 2 m dari sumber bunyi titik, intensitas bunyi 10⁻⁶ W/m². Tentukan taraf intensitas di jarak itu, taraf intensitas di jarak 20 m, dan daya sumber.',
            steps: [
              'Di r = 2 m: TI = 10 log(10⁻⁶ / 10⁻¹²) = 10 log 10⁶ = 60 dB.',
              'Jarak menjadi 10 kali, maka intensitas turun 10² = 100 kali: I = 10⁻⁸ W/m².',
              'Di r = 20 m: TI = 10 log(10⁻⁸ / 10⁻¹²) = 10 log 10⁴ = 40 dB.',
              'Daya sumber P = I · 4π r² = 10⁻⁶ × 4π × 2² = 16π × 10⁻⁶ ≈ 5,03 × 10⁻⁵ W.',
            ],
            answer: 'TI di 2 m = 60 dB, TI di 20 m = 40 dB, dan daya sumber ≈ 5,03 × 10⁻⁵ W.',
          },
          quiz: {
            id: 'q-fis-8',
            prompt:
              'Satu mesin menghasilkan taraf intensitas 50 dB di suatu titik. Berapa taraf intensitas bila 100 mesin identik bekerja bersamaan?',
            options: ['70 dB', '52 dB', '150 dB', '120 dB'],
            correctIndex: 0,
            explanation:
              'TI_total = TI₁ + 10 log N = 50 + 10 log 100 = 50 + 20 = 70 dB. Taraf intensitas bersifat logaritmik, bukan dikalikan atau dijumlahkan langsung.',
          },
          practice: [
            {
              id: 'q-fis-8-p1',
              prompt:
                'Ambulans berfrekuensi sirene 700 Hz mendekati pendengar yang diam dengan kelajuan 20 m/s. Cepat rambat bunyi 340 m/s. Berapa frekuensi yang didengar?',
              options: ['661 Hz', '700 Hz', '744 Hz', '800 Hz'],
              correctIndex: 2,
              explanation:
                'Sumber mendekati: f_p = f_s · v / (v − v_s) = 700 × 340 / 320 = 743,75 ≈ 744 Hz. Nilai 661 Hz akan diperoleh bila ambulans menjauh.',
            },
            {
              id: 'q-fis-8-p2',
              prompt:
                'Gema suatu teriakan terdengar 2 s setelah teriakan, dengan cepat rambat bunyi 340 m/s. Berapa jarak ke dinding pemantul?',
              options: ['170 m', '680 m', '1.360 m', '340 m'],
              correctIndex: 3,
              explanation:
                'Bunyi menempuh jarak pergi-pulang, sehingga d = v · t / 2 = 340 × 2 / 2 = 340 m.',
            },
          ],
        },
      ],
    },
    {
      id: 'mod-fis-4',
      title: '04. Fluida & Termodinamika Dasar',
      lessons: [
        {
          id: 'les-fis-9',
          title: 'Sesi 9: Fluida Statis — Tekanan, Pascal & Archimedes',
          durationMinutes: 38,
          summary:
            'Menghitung tekanan hidrostatik, gaya pada dongkrak hidrolik, dan gaya apung pada benda dalam fluida.',
          keyEquation: 'P = P₀ + ρ g h   ·   F₁/A₁ = F₂/A₂   ·   F_A = ρ_f g V_tercelup',
          objectives: [
            'Menghitung tekanan hidrostatik dan tekanan mutlak pada kedalaman tertentu.',
            'Menerapkan hukum Pascal pada dongkrak hidrolik.',
            'Menentukan gaya apung dan kondisi terapung, melayang, atau tenggelam.',
          ],
          readingSections: [
            {
              heading: 'Tekanan Hidrostatik',
              body: 'Tekanan adalah gaya per satuan luas: P = F/A dengan satuan pascal (1 Pa = 1 N/m²). Di dalam fluida diam, tekanan akibat berat fluida di atasnya adalah Pₕ = ρ g h, bergantung pada massa jenis ρ, percepatan gravitasi g, dan kedalaman h, bukan pada bentuk bejana. Tekanan mutlak P = P₀ + ρ g h, dengan tekanan atmosfer P₀ ≈ 1,0 × 10⁵ Pa dan massa jenis air tawar 1.000 kg/m³.',
            },
            {
              heading: 'Hukum Pascal dan Dongkrak Hidrolik',
              body: 'Hukum Pascal menyatakan bahwa tekanan yang diberikan pada fluida tertutup diteruskan sama besar ke segala arah. Pada dongkrak hidrolik, tekanan di penampang kecil sama dengan tekanan di penampang besar, sehingga F₁/A₁ = F₂/A₂. Gaya kecil pada penampang sempit menghasilkan gaya besar pada penampang lebar, tetapi usaha tidak bertambah karena penampang kecil harus bergerak lebih jauh.',
            },
            {
              heading: 'Hukum Archimedes dan Mengapung',
              body: 'Benda yang tercelup sebagian atau seluruhnya dalam fluida mengalami gaya apung ke atas sebesar berat fluida yang dipindahkan: F_A = ρ_f g V_tercelup. Benda tenggelam jika massa jenisnya lebih besar daripada fluida, melayang jika sama, dan terapung jika lebih kecil. Pada benda terapung F_A sama dengan berat benda, sehingga bagian volume tercelup = ρ_benda / ρ_fluida. Berat semu = berat − F_A.',
            },
          ],
          keyTerms: [
            { term: 'Tekanan hidrostatik', definition: 'Tekanan yang ditimbulkan oleh berat kolom fluida diam di atas suatu titik, Pₕ = ρ g h.' },
            { term: 'Hukum Pascal', definition: 'Tekanan pada fluida tertutup diteruskan sama besar ke seluruh bagian fluida dan dinding wadah.' },
            { term: 'Gaya apung', definition: 'Gaya ke atas pada benda dalam fluida yang besarnya sama dengan berat fluida yang dipindahkan.' },
            { term: 'Massa jenis', definition: 'Massa zat per satuan volume, ρ = m / V, dalam kg/m³.' },
          ],
          workedExample: {
            title: 'Jendela kamera bawah air',
            problem:
              'Sebuah kamera bawah air berjendela seluas 0,01 m² diturunkan ke kedalaman 20 m di air tawar. Gunakan ρ = 1.000 kg/m³, g = 10 m/s², dan P₀ = 1,0 × 10⁵ Pa. Hitung tekanan mutlak dan gaya total dari air pada jendela.',
            steps: [
              'Tekanan hidrostatik Pₕ = ρ g h = 1.000 × 10 × 20 = 2,0 × 10⁵ Pa.',
              'Tekanan mutlak P = P₀ + Pₕ = 1,0 × 10⁵ + 2,0 × 10⁵ = 3,0 × 10⁵ Pa (sekitar 3 atm).',
              'Gaya pada jendela F = P × A = 3,0 × 10⁵ × 0,01 = 3.000 N.',
              'Pembanding di permukaan: P₀ × A = 1,0 × 10⁵ × 0,01 = 1.000 N, sehingga kedalaman 20 m menambah gaya sebesar 2.000 N.',
            ],
            answer: 'Tekanan mutlak 3,0 × 10⁵ Pa dan gaya total pada jendela 3.000 N.',
          },
          quiz: {
            id: 'q-fis-9',
            prompt:
              'Penampang kecil dongkrak hidrolik 10 cm² diberi gaya 100 N. Berapa gaya pada penampang besar yang luasnya 500 cm²?',
            options: ['2 N', '500 N', '5.000 N', '50.000 N'],
            correctIndex: 2,
            explanation:
              'F₂ = F₁ × (A₂/A₁) = 100 × (500/10) = 100 × 50 = 5.000 N. Satuan luas tidak perlu diubah karena perbandingan.',
          },
          practice: [
            {
              id: 'q-fis-9-p1',
              prompt:
                'Balok kayu bermassa jenis 800 kg/m³ terapung di air (1.000 kg/m³). Berapa persen volume balok yang tercelup?',
              options: ['20%', '80%', '64%', '100%'],
              correctIndex: 1,
              explanation:
                'Benda terapung: bagian tercelup = ρ_benda / ρ_fluida = 800 / 1.000 = 0,8 = 80%.',
            },
            {
              id: 'q-fis-9-p2',
              prompt:
                'Batu bermassa 2 kg dengan volume 1 × 10⁻³ m³ dicelupkan seluruhnya ke air (ρ = 1.000 kg/m³, g = 10 m/s²). Berapa berat semu batu di dalam air?',
              options: ['10 N', '20 N', '30 N', '0 N'],
              correctIndex: 0,
              explanation:
                'Berat = 2 × 10 = 20 N. Gaya apung F_A = 1.000 × 10 × 10⁻³ = 10 N. Berat semu = 20 − 10 = 10 N.',
            },
          ],
        },
        {
          id: 'les-fis-10',
          title: 'Sesi 10: Kalor & Hukum Termodinamika',
          durationMinutes: 40,
          summary:
            'Menghitung kalor pada perubahan suhu dan wujud, memahami gas ideal, serta menerapkan hukum I dan II termodinamika.',
          keyEquation: 'Q = m c ΔT   ·   P V = n R T   ·   ΔU = Q − W   ·   η = 1 − T_C / T_H',
          objectives: [
            'Menghitung kalor yang diperlukan untuk perubahan suhu dan menerapkan asas Black.',
            'Menggunakan persamaan gas ideal dengan suhu dalam kelvin.',
            'Menerapkan hukum I termodinamika dan menghitung efisiensi mesin Carnot.',
          ],
          readingSections: [
            {
              heading: 'Suhu, Kalor, dan Perubahan Wujud',
              body: 'Kalor Q adalah energi yang berpindah karena perbedaan suhu, bersatuan joule. Kalor untuk mengubah suhu zat dihitung dengan Q = m c ΔT, dengan c kalor jenis (air ≈ 4.200 J/kg·K). Saat perubahan wujud suhu tetap dan kalor dipakai untuk mengubah ikatan antarpartikel: Q = m L (kalor lebur es ≈ 3,34 × 10⁵ J/kg). Asas Black: kalor yang dilepas zat panas sama dengan kalor yang diterima zat dingin.',
            },
            {
              heading: 'Gas Ideal',
              body: 'Gas ideal memenuhi persamaan keadaan P V = n R T, dengan R = 8,31 J/(mol·K) dan suhu T dalam kelvin (T = t°C + 273). Pada tekanan tetap (isobarik) usaha gas W = P ΔV; pada volume tetap (isokhorik) W = 0; pada suhu tetap (isotermal) hasil kali P V konstan. Suhu 27 °C berarti 300 K, dan menggandakan T pada volume tetap menggandakan tekanan.',
            },
            {
              heading: 'Hukum I dan II Termodinamika',
              body: 'Hukum I termodinamika adalah kekekalan energi: ΔU = Q − W, dengan Q kalor yang diterima sistem dan W usaha yang dilakukan sistem. Hukum II menyatakan kalor tidak mengalir spontan dari benda dingin ke benda panas, dan tidak ada mesin kalor berefisiensi 100%. Efisiensi mesin η = W / Q_H; batas tertinggi (mesin Carnot) η = 1 − T_C / T_H dengan suhu dalam kelvin.',
            },
          ],
          keyTerms: [
            { term: 'Kalor jenis', definition: 'Kalor yang diperlukan untuk menaikkan suhu 1 kg zat sebesar 1 K.' },
            { term: 'Asas Black', definition: 'Pada pencampuran tanpa kehilangan kalor, kalor yang dilepas sama dengan kalor yang diterima.' },
            { term: 'Energi dalam', definition: 'Jumlah energi kinetik dan potensial seluruh partikel penyusun sistem.' },
            { term: 'Mesin Carnot', definition: 'Mesin kalor ideal yang efisiensinya merupakan batas tertinggi untuk dua reservoir suhu tertentu.' },
          ],
          workedExample: {
            title: 'Memanaskan air dengan pemanas listrik',
            problem:
              'Pemanas listrik berdaya 1.000 W memanaskan 2 kg air dari 20 °C hingga 70 °C (c air = 4.200 J/kg·K). Hitung kalor yang diperlukan dan waktunya, jika efisiensi 100% lalu jika efisiensi 80%.',
            steps: [
              'Kalor yang diperlukan Q = m c ΔT = 2 × 4.200 × (70 − 20) = 420.000 J.',
              'Efisiensi 100%: t = Q / P = 420.000 / 1.000 = 420 s = 7 menit.',
              'Efisiensi 80%: daya efektif = 0,8 × 1.000 = 800 W.',
              'Waktu t = 420.000 / 800 = 525 s ≈ 8,75 menit.',
            ],
            answer: 'Q = 420.000 J; waktu 420 s (efisiensi 100%) atau 525 s (efisiensi 80%).',
          },
          quiz: {
            id: 'q-fis-10',
            prompt:
              'Suatu gas menerima kalor 500 J dan melakukan usaha 200 J pada lingkungannya. Berapa perubahan energi dalam gas?',
            options: ['700 J', '200 J', '500 J', '300 J'],
            correctIndex: 3,
            explanation:
              'ΔU = Q − W = 500 − 200 = 300 J. Energi dalam naik karena kalor yang masuk lebih besar daripada usaha yang dilakukan gas.',
          },
          practice: [
            {
              id: 'q-fis-10-p1',
              prompt:
                'Mesin Carnot bekerja di antara reservoir bersuhu 600 K dan 300 K. Berapa efisiensi maksimumnya?',
              options: ['25%', '50%', '75%', '100%'],
              correctIndex: 1,
              explanation:
                'η = 1 − T_C / T_H = 1 − 300 / 600 = 0,5 = 50%.',
            },
            {
              id: 'q-fis-10-p2',
              prompt:
                'Sebanyak 200 g air 80 °C dicampur dengan 300 g air 20 °C tanpa kehilangan kalor. Berapa suhu akhir campuran?',
              options: ['40 °C', '50 °C', '44 °C', '56 °C'],
              correctIndex: 2,
              explanation:
                'Asas Black untuk air: T = (200 × 80 + 300 × 20) / (200 + 300) = (16.000 + 6.000) / 500 = 44 °C.',
            },
          ],
        },
      ],
    },
  ],
  examQuestions: {
    'tes-1': [
      {
        id: 'fis-t1-q3',
        prompt:
          'Batu dijatuhkan dari keadaan diam (g = 10 m/s², hambatan udara diabaikan). Berapa jarak jatuhnya setelah 3 s?',
        options: ['30 m', '45 m', '90 m', '15 m'],
        correctIndex: 1,
        explanation:
          'Jatuh bebas: h = ½ g t² = ½ × 10 × 3² = 45 m. Nilai 30 m adalah kecepatan pada t = 3 s (v = g·t).',
      },
      {
        id: 'fis-t1-q4',
        prompt:
          'Balok 8 kg di lantai datar kasar (μₖ = 0,25) ditarik gaya horizontal 30 N (g = 10 m/s²). Berapa percepatan balok?',
        options: ['0,50 m/s²', '2,50 m/s²', '1,25 m/s²', '3,75 m/s²'],
        correctIndex: 2,
        explanation:
          'Gesekan fₖ = 0,25 × 8 × 10 = 20 N. ΣF = 30 − 20 = 10 N, maka a = 10 / 8 = 1,25 m/s². Nilai 3,75 m/s² muncul bila gesekan diabaikan.',
      },
      {
        id: 'fis-t1-q5',
        prompt:
          'Motor lift mengangkat beban 300 kg setinggi 10 m dalam 15 s (g = 10 m/s²). Berapa daya rata-ratanya?',
        options: ['200 W', '450 W', '4.500 W', '2.000 W'],
        correctIndex: 3,
        explanation:
          'W = m g h = 300 × 10 × 10 = 30.000 J, P = W / t = 30.000 / 15 = 2.000 W.',
      },
      {
        id: 'fis-t1-q6',
        prompt:
          'Gerbong 1.000 kg bergerak 6 m/s menumbuk gerbong 2.000 kg yang diam, lalu keduanya menyatu. Berapa kecepatan gabungannya?',
        options: ['2 m/s', '3 m/s', '4 m/s', '6 m/s'],
        correctIndex: 0,
        explanation:
          'Kekekalan momentum: 1.000 × 6 = (1.000 + 2.000) v′, sehingga v′ = 6.000 / 3.000 = 2 m/s.',
      },
    ],
    'tes-2': [
      {
        id: 'fis-t2-q3',
        prompt:
          'Balok 1 kg bergetar pada pegas berkonstanta 100 N/m. Berapa periode getarannya?',
        options: ['0,16 s', '0,63 s', '1,57 s', '6,28 s'],
        correctIndex: 1,
        explanation:
          'T = 2π√(m/k) = 2π√(1/100) = 2π × 0,1 = 0,628 s ≈ 0,63 s.',
      },
      {
        id: 'fis-t2-q4',
        prompt:
          'Benda bergetar harmonik dengan amplitudo 0,2 m dan frekuensi sudut 5 rad/s. Berapa kelajuan maksimumnya?',
        options: ['1 m/s', '0,25 m/s', '25 m/s', '0,04 m/s'],
        correctIndex: 0,
        explanation:
          'v_maks = ω A = 5 × 0,2 = 1 m/s, dicapai saat benda melewati titik setimbang.',
      },
      {
        id: 'fis-t2-q5',
        prompt:
          'Intensitas bunyi di suatu titik 10⁻⁵ W/m² (I₀ = 10⁻¹² W/m²). Berapa taraf intensitasnya?',
        options: ['50 dB', '60 dB', '70 dB', '100 dB'],
        correctIndex: 2,
        explanation:
          'TI = 10 log(10⁻⁵ / 10⁻¹²) = 10 log 10⁷ = 70 dB.',
      },
      {
        id: 'fis-t2-q6',
        prompt:
          'Sumber bunyi diam berfrekuensi 680 Hz. Pendengar mendekati sumber dengan kelajuan 10 m/s (v bunyi = 340 m/s). Berapa frekuensi yang didengar?',
        options: ['670 Hz', '680 Hz', '690 Hz', '700 Hz'],
        correctIndex: 3,
        explanation:
          'f_p = f_s (v + v_p) / v = 680 × 350 / 340 = 700 Hz.',
      },
    ],
    'ujian-akhir': [
      {
        id: 'fis-fin-q3',
        prompt:
          'Bola ditendang dengan kecepatan awal 10 m/s pada sudut 45° (g = 10 m/s²). Berapa jangkauan horizontalnya?',
        options: ['5 m', '10 m', '14,1 m', '20 m'],
        correctIndex: 1,
        explanation:
          'R = v₀² sin 2θ / g = 100 × sin 90° / 10 = 10 m.',
      },
      {
        id: 'fis-fin-q4',
        prompt:
          'Berapa tekanan mutlak pada kedalaman 10 m di air tawar? (ρ = 1.000 kg/m³, g = 10 m/s², P₀ = 1,0 × 10⁵ Pa)',
        options: ['1,0 × 10⁵ Pa', '1,1 × 10⁵ Pa', '1,0 × 10⁶ Pa', '2,0 × 10⁵ Pa'],
        correctIndex: 3,
        explanation:
          'Pₕ = 1.000 × 10 × 10 = 1,0 × 10⁵ Pa; P = P₀ + Pₕ = 2,0 × 10⁵ Pa.',
      },
      {
        id: 'fis-fin-q5',
        prompt:
          'Berapa kalor yang diperlukan untuk menaikkan suhu 0,5 kg air dari 20 °C menjadi 60 °C? (c air = 4.200 J/kg·K)',
        options: ['84.000 J', '8.400 J', '168.000 J', '126.000 J'],
        correctIndex: 0,
        explanation:
          'Q = m c ΔT = 0,5 × 4.200 × 40 = 84.000 J.',
      },
      {
        id: 'fis-fin-q6',
        prompt:
          'Bola 0,2 kg menumbuk dinding dengan kelajuan 10 m/s dan memantul dengan kelajuan 10 m/s berlawanan arah. Berapa besar impuls yang diterima bola?',
        options: ['0 N·s', '2 N·s', '4 N·s', '20 N·s'],
        correctIndex: 2,
        explanation:
          'Δp = m(v′ − v) = 0,2 × (−10 − 10) = −4 kg·m/s; besar impuls 4 N·s. Jawaban 0 muncul bila arah diabaikan.',
      },
      {
        id: 'fis-fin-q7',
        prompt:
          'Pegas berkonstanta 400 N/m digetarkan dengan amplitudo 0,1 m. Berapa energi mekanik total getaran?',
        options: ['0,2 J', '0,5 J', '4 J', '2 J'],
        correctIndex: 3,
        explanation:
          'E = ½ k A² = ½ × 400 × 0,1² = 2 J.',
      },
      {
        id: 'fis-fin-q8',
        prompt:
          'Taraf intensitas bunyi dari sumber titik 60 dB pada jarak 1 m. Berapa taraf intensitasnya pada jarak 10 m (tanpa pantulan)?',
        options: ['50 dB', '40 dB', '6 dB', '30 dB'],
        correctIndex: 1,
        explanation:
          'Jarak 10 kali lipat membuat intensitas turun 100 kali, yaitu turun 10 log 100 = 20 dB, sehingga TI = 60 − 20 = 40 dB.',
      },
      {
        id: 'fis-fin-q9',
        prompt:
          'Benda 2 kg dijatuhkan dari diam pada ketinggian 20 m (g = 10 m/s², tanpa hambatan udara). Berapa kelajuannya tepat sebelum menyentuh tanah?',
        options: ['20 m/s', '10 m/s', '40 m/s', '200 m/s'],
        correctIndex: 0,
        explanation:
          'Kekekalan energi: m g h = ½ m v², sehingga v = √(2 g h) = √(2 × 10 × 20) = √400 = 20 m/s. Massa tidak memengaruhi hasil.',
      },
      {
        id: 'fis-fin-q10',
        prompt:
          'Mesin Carnot menyerap kalor 800 J dari reservoir 500 K dan membuang sisanya ke reservoir 400 K. Berapa usaha yang dihasilkan per siklus?',
        options: ['80 J', '120 J', '160 J', '640 J'],
        correctIndex: 2,
        explanation:
          'η = 1 − 400/500 = 0,2. W = η × Q_H = 0,2 × 800 = 160 J (kalor terbuang 640 J).',
      },
    ],
  },
  glossary: [
    { term: 'Kinematika', definition: 'Cabang mekanika yang menggambarkan gerak benda tanpa meninjau penyebabnya.' },
    { term: 'Dinamika', definition: 'Cabang mekanika yang mempelajari hubungan gaya dengan gerak benda.' },
    { term: 'Gerak parabola', definition: 'Perpaduan GLB horizontal dan GLBB vertikal yang menghasilkan lintasan melengkung.' },
    { term: 'Gaya gesek', definition: 'Gaya pada bidang sentuh yang melawan gerak atau kecenderungan gerak relatif dua benda.' },
    { term: 'Usaha', definition: 'Hasil kali gaya searah perpindahan dengan besar perpindahan, diukur dalam joule.' },
    { term: 'Daya', definition: 'Laju usaha atau laju perubahan energi, diukur dalam watt.' },
    { term: 'Impuls', definition: 'Hasil kali gaya dan selang waktu kerjanya; sama dengan perubahan momentum.' },
    { term: 'Momentum', definition: 'Hasil kali massa dan kecepatan, besaran vektor yang kekal pada sistem terisolasi.' },
    { term: 'Gerak harmonik sederhana', definition: 'Gerak bolak-balik akibat gaya pemulih yang sebanding dengan simpangan.' },
    { term: 'Frekuensi', definition: 'Jumlah getaran atau gelombang per detik, diukur dalam hertz.' },
    { term: 'Taraf intensitas', definition: 'Ukuran logaritmik kekerasan bunyi dalam desibel.' },
    { term: 'Efek Doppler', definition: 'Perubahan frekuensi yang diterima akibat gerak relatif sumber dan pendengar.' },
    { term: 'Tekanan hidrostatik', definition: 'Tekanan dalam fluida diam akibat berat kolom fluida di atasnya, ρ g h.' },
    { term: 'Gaya apung', definition: 'Gaya ke atas pada benda dalam fluida sebesar berat fluida yang dipindahkan.' },
    { term: 'Kalor jenis', definition: 'Kalor yang diperlukan untuk menaikkan suhu 1 kg zat sebesar 1 K.' },
    { term: 'Energi dalam', definition: 'Total energi kinetik dan potensial partikel penyusun suatu sistem.' },
  ],
  project: {
    title: 'Analisis Fisika Perosotan Taman Bermain',
    brief:
      'Sebuah taman kota akan memasang perosotan setinggi 2,5 m dengan panjang lintasan miring 5 m. Anda sebagai tim keselamatan diminta menganalisis gerak anak bermassa 30 kg dari puncak sampai dasar, dengan dan tanpa gesekan, serta menilai apakah kelajuan di dasar dan gaya saat berhenti masih aman. Gunakan g = 10 m/s² dan asumsikan koefisien gesek kinetis permukaan 0,2.',
    deliverables: [
      'Diagram gaya benda bebas pada bidang miring (sudut θ, berat, gaya normal, gesekan) beserta penentuan θ dari geometri.',
      'Perhitungan percepatan, waktu meluncur, dan kelajuan di dasar untuk kasus licin dan kasus μₖ = 0,2, lengkap dengan pemeriksaan melalui kekekalan energi dan usaha gesek.',
      'Analisis impuls: gaya rata-rata untuk menghentikan anak dalam 0,2 s di pasir dan dalam 1,0 s di matras, serta perbandingannya.',
      'Rekomendasi keselamatan satu halaman yang menyebut ketentuan batas kelajuan, jenis alas pendaratan, dan asumsi yang digunakan.',
    ],
    rubric: [
      {
        id: 'r1',
        criterion: 'Diagram gaya dan model fisika',
        description:
          'Diagram lengkap dan benar, sudut bidang ditentukan dari geometri, asumsi dinyatakan eksplisit.',
        points: 20,
      },
      {
        id: 'r2',
        criterion: 'Ketepatan perhitungan dinamika dan energi',
        description:
          'Percepatan, waktu, dan kelajuan benar untuk kedua kasus; hasil diverifikasi dengan metode energi; satuan konsisten.',
        points: 30,
      },
      {
        id: 'r3',
        criterion: 'Analisis impuls dan momentum',
        description:
          'Gaya rata-rata penghentian dihitung benar untuk dua alas pendaratan dan dibandingkan dengan penjelasan konsep impuls.',
        points: 20,
      },
      {
        id: 'r4',
        criterion: 'Kualitas rekomendasi dan penalaran',
        description:
          'Rekomendasi didukung angka hasil perhitungan, mempertimbangkan keterbatasan model (hambatan udara, variasi μ).',
        points: 20,
      },
      {
        id: 'r5',
        criterion: 'Kejelasan penyajian',
        description:
          'Laporan sistematis, langkah dapat ditelusuri, penulisan rapi dengan bahasa baku dan notasi yang benar.',
        points: 10,
      },
    ],
  },
};
