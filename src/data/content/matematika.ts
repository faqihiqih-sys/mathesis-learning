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

export const MATEMATIKA_EXTRA: CourseExtra = {
  appendLessons: {
    'mod-mat-1': [
      {
        id: 'les-mat-3',
        title: 'Sesi 3: Fungsi Kuadrat & Grafik Parabola',
        durationMinutes: 35,
        summary:
          'Menganalisis fungsi kuadrat melalui arah parabola, titik puncak, sumbu simetri, dan diskriminan untuk menentukan banyaknya akar real.',
        keyEquation: 'f(x) = ax² + bx + c;  xₚ = −b/(2a);  D = b² − 4ac',
        objectives: [
          'Menjelaskan pengaruh koefisien a, b, dan c terhadap bentuk grafik parabola.',
          'Menghitung titik puncak, sumbu simetri, dan titik potong grafik dengan sumbu koordinat.',
          'Menggunakan diskriminan untuk menentukan banyaknya akar real suatu persamaan kuadrat.',
        ],
        readingSections: [
          {
            heading: 'Bentuk Umum dan Arah Parabola',
            body: 'Grafik fungsi kuadrat f(x) = ax² + bx + c berbentuk parabola dengan a ≠ 0. Jika a > 0 parabola terbuka ke atas dan memiliki nilai minimum; jika a < 0 terbuka ke bawah dan memiliki nilai maksimum. Semakin besar |a|, parabola semakin sempit. Konstanta c menunjukkan titik potong grafik dengan sumbu y, sebab f(0) = c.',
          },
          {
            heading: 'Titik Puncak dan Sumbu Simetri',
            body: 'Parabola simetris terhadap garis tegak x = −b/(2a), yang disebut sumbu simetri. Absis titik puncak adalah xₚ = −b/(2a), sedangkan ordinatnya diperoleh dengan mensubstitusikan xₚ ke fungsi, yaitu yₚ = f(xₚ) = −D/(4a). Titik puncak memberikan nilai ekstrem fungsi, sehingga sangat berguna pada soal laba maksimum, biaya minimum, atau lintasan benda yang dilempar.',
          },
          {
            heading: 'Diskriminan dan Akar-Akar',
            body: 'Akar persamaan ax² + bx + c = 0 dirumuskan x = (−b ± √D) / (2a) dengan D = b² − 4ac. Jika D > 0 terdapat dua akar real berbeda dan grafik memotong sumbu x di dua titik. Jika D = 0 terdapat satu akar kembar dan grafik menyinggung sumbu x. Jika D < 0 tidak ada akar real sehingga grafik tidak menyentuh sumbu x.',
          },
        ],
        keyTerms: [
          { term: 'Parabola', definition: 'Kurva simetris berbentuk U atau U terbalik yang menjadi grafik fungsi kuadrat.' },
          { term: 'Titik puncak', definition: 'Titik ekstrem parabola, yaitu titik terendah jika a > 0 dan titik tertinggi jika a < 0.' },
          { term: 'Diskriminan', definition: 'Nilai D = b² − 4ac yang menentukan banyaknya akar real persamaan kuadrat.' },
          { term: 'Sumbu simetri', definition: 'Garis tegak x = −b/(2a) yang membagi parabola menjadi dua bagian yang saling mencerminkan.' },
        ],
        workedExample: {
          title: 'Menganalisis f(x) = x² − 6x + 5',
          problem:
            'Tentukan titik potong dengan sumbu x dan sumbu y, sumbu simetri, serta titik puncak grafik f(x) = x² − 6x + 5.',
          steps: [
            'Koefisien a = 1, b = −6, c = 5. Karena a > 0, parabola terbuka ke atas.',
            'Diskriminan D = (−6)² − 4(1)(5) = 36 − 20 = 16 > 0, jadi ada dua akar real.',
            'Akar: x = (6 ± √16) / 2 = (6 ± 4) / 2, sehingga x = 5 atau x = 1. Titik potong sumbu y adalah (0, 5).',
            'Sumbu simetri x = −(−6)/(2·1) = 3, dan yₚ = 3² − 6·3 + 5 = 9 − 18 + 5 = −4. Pemeriksaan: −D/(4a) = −16/4 = −4.',
          ],
          answer:
            'Memotong sumbu x di (1, 0) dan (5, 0), memotong sumbu y di (0, 5), sumbu simetri x = 3, titik puncak (3, −4) sebagai titik minimum.',
        },
        quiz: {
          id: 'q-mat-3',
          prompt: 'Titik puncak grafik f(x) = 2x² − 8x + 3 adalah:',
          options: ['(−2, 27)', '(4, 3)', '(2, −5)', '(2, 3)'],
          correctIndex: 2,
          explanation:
            'xₚ = −b/(2a) = 8/4 = 2. Lalu yₚ = 2(2²) − 8(2) + 3 = 8 − 16 + 3 = −5. Jadi titik puncaknya (2, −5).',
        },
        practice: [
          {
            id: 'q-mat-3-p1',
            prompt: 'Persamaan kuadrat x² + 4x + 7 = 0 memiliki:',
            options: [
              'tidak ada akar real',
              'dua akar real berbeda',
              'satu akar real kembar',
              'dua akar real berlawanan tanda',
            ],
            correctIndex: 0,
            explanation:
              'D = 4² − 4(1)(7) = 16 − 28 = −12 < 0, sehingga persamaan tidak memiliki akar real.',
          },
          {
            id: 'q-mat-3-p2',
            prompt: 'Nilai maksimum fungsi f(x) = −x² + 6x − 5 adalah:',
            options: ['−5', '3', '9', '4'],
            correctIndex: 3,
            explanation:
              'Karena a < 0, fungsi punya nilai maksimum di xₚ = −6/(2·(−1)) = 3. Nilainya f(3) = −9 + 18 − 5 = 4.',
          },
        ],
        sandbox: {
          label: 'Koefisien a pada y = a·x²',
          unit: '',
          min: -3,
          max: 3,
          step: 0.25,
          defaultValue: 1,
          formulaLabel: 'y = a·x²  (a > 0 terbuka ke atas, a < 0 terbuka ke bawah)',
          mode: 'function',
        },
      },
    ],
    'mod-mat-2': [
      {
        id: 'les-mat-4',
        title: 'Sesi 4: Aturan Rantai & Garis Singgung',
        durationMinutes: 40,
        summary:
          'Menurunkan fungsi komposisi dengan aturan rantai dan menggunakan turunan untuk menyusun persamaan garis singgung kurva.',
        keyEquation: 'd/dx f(g(x)) = f′(g(x)) · g′(x);  y − y₀ = f′(x₀)(x − x₀)',
        objectives: [
          'Mengenali fungsi komposisi dan menentukan fungsi luar serta fungsi dalamnya.',
          'Menghitung turunan fungsi komposisi menggunakan aturan rantai.',
          'Menyusun persamaan garis singgung kurva di suatu titik menggunakan gradien f′(x₀).',
        ],
        readingSections: [
          {
            heading: 'Fungsi Komposisi',
            body: 'Fungsi komposisi terbentuk ketika keluaran satu fungsi menjadi masukan fungsi lain, ditulis f(g(x)). Contohnya (3x + 1)⁵: fungsi dalam g(x) = 3x + 1 dan fungsi luar f(u) = u⁵. Mengenali kedua lapisan ini adalah langkah pertama sebelum menurunkan, karena aturan pangkat biasa saja tidak cukup untuk bentuk seperti ini.',
          },
          {
            heading: 'Aturan Rantai',
            body: 'Aturan rantai menyatakan bahwa turunan fungsi komposisi adalah turunan fungsi luar (dengan fungsi dalam dibiarkan) dikalikan turunan fungsi dalam. Dalam notasi Leibniz, dy/dx = dy/du · du/dx. Untuk (3x + 1)⁵ diperoleh 5(3x + 1)⁴ · 3 = 15(3x + 1)⁴. Kesalahan yang umum adalah lupa mengalikan dengan turunan fungsi dalam.',
          },
          {
            heading: 'Garis Singgung dan Titik Stasioner',
            body: 'Gradien garis singgung kurva y = f(x) di titik x₀ sama dengan f′(x₀). Persamaan garis singgungnya adalah y − f(x₀) = f′(x₀)(x − x₀). Titik dengan f′(x) = 0 disebut titik stasioner, yaitu tempat garis singgung mendatar dan kandidat nilai maksimum atau minimum. Simulasi di bawah memperlihatkan gradien berubah mengikuti posisi titik singgung.',
          },
        ],
        keyTerms: [
          { term: 'Fungsi komposisi', definition: 'Fungsi yang dibentuk dengan memasukkan hasil suatu fungsi sebagai masukan fungsi lain, ditulis f(g(x)).' },
          { term: 'Aturan rantai', definition: 'Aturan yang menyatakan turunan f(g(x)) sama dengan f′(g(x)) dikalikan g′(x).' },
          { term: 'Garis singgung', definition: 'Garis yang menyentuh kurva di satu titik dengan gradien sama dengan turunan fungsi di titik tersebut.' },
          { term: 'Titik stasioner', definition: 'Titik pada kurva tempat turunan pertama bernilai nol.' },
        ],
        workedExample: {
          title: 'Garis singgung pada f(x) = (x² + 1)³',
          problem: 'Tentukan persamaan garis singgung kurva f(x) = (x² + 1)³ di titik dengan x = 1.',
          steps: [
            'Hitung nilai fungsi: f(1) = (1 + 1)³ = 8, sehingga titik singgungnya (1, 8).',
            'Terapkan aturan rantai dengan u = x² + 1: f′(x) = 3(x² + 1)² · 2x = 6x(x² + 1)².',
            'Gradien: f′(1) = 6 · 1 · (2)² = 6 · 4 = 24.',
            'Persamaan garis: y − 8 = 24(x − 1), sehingga y = 24x − 24 + 8 = 24x − 16.',
          ],
          answer: 'Persamaan garis singgungnya y = 24x − 16 (gradien 24, melalui titik (1, 8)).',
        },
        quiz: {
          id: 'q-mat-4',
          prompt: 'Turunan dari f(x) = (2x − 5)⁴ adalah:',
          options: ['4(2x − 5)³', '8(2x − 5)³', '8(2x − 5)⁴', '2x(2x − 5)³'],
          correctIndex: 1,
          explanation:
            'Fungsi luar u⁴ diturunkan menjadi 4u³, lalu dikalikan turunan fungsi dalam (2x − 5)′ = 2. Hasilnya 4(2x − 5)³ · 2 = 8(2x − 5)³.',
        },
        practice: [
          {
            id: 'q-mat-4-p1',
            prompt: 'Turunan dari f(x) = √(4x + 1) adalah:',
            options: ['1 / (2√(4x + 1))', '4 / √(4x + 1)', '2√(4x + 1)', '2 / √(4x + 1)'],
            correctIndex: 3,
            explanation:
              'Tulis f(x) = (4x + 1)^(1/2). Maka f′(x) = ½(4x + 1)^(−1/2) · 4 = 2 / √(4x + 1).',
          },
          {
            id: 'q-mat-4-p2',
            prompt: 'Gradien garis singgung kurva y = (x − 2)³ di titik x = 3 adalah:',
            options: ['3', '1', '9', '0'],
            correctIndex: 0,
            explanation:
              'y′ = 3(x − 2)² · 1. Di x = 3 diperoleh 3(1)² = 3.',
          },
        ],
        sandbox: {
          label: 'Titik singgung x pada f(x) = x²/2',
          unit: '',
          min: -3,
          max: 3,
          step: 0.25,
          defaultValue: 1,
          formulaLabel: 'Gradien garis singgung: f′(x) = x',
          mode: 'derivative',
        },
      },
    ],
  },
  newModules: [
    {
      id: 'mod-mat-3',
      title: '03. Eksponen, Trigonometri & Barisan',
      lessons: [
        {
          id: 'les-mat-5',
          title: 'Sesi 5: Eksponen & Logaritma',
          durationMinutes: 35,
          summary:
            'Menggunakan sifat-sifat eksponen dan logaritma untuk menyederhanakan bentuk bilangan dan menyelesaikan masalah pertumbuhan eksponensial.',
          keyEquation: 'ᵃlog b = c ⇔ aᶜ = b;  ᵃlog(xy) = ᵃlog x + ᵃlog y',
          objectives: [
            'Menerapkan sifat-sifat eksponen untuk menyederhanakan bentuk pangkat.',
            'Menjelaskan hubungan logaritma sebagai invers dari eksponen.',
            'Menghitung nilai logaritma dan menyelesaikan persoalan pertumbuhan majemuk dengan sifat logaritma.',
          ],
          readingSections: [
            {
              heading: 'Sifat-Sifat Eksponen',
              body: 'Untuk a ≠ 0 berlaku aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ / aⁿ = aᵐ⁻ⁿ, dan (aᵐ)ⁿ = aᵐⁿ. Selain itu a⁰ = 1, a⁻ⁿ = 1/aⁿ, dan a^(1/n) adalah akar pangkat n dari a. Misalnya 27^(2/3) = (∛27)² = 3² = 9. Menguasai sifat ini membuat bentuk pangkat yang rumit dapat disederhanakan tanpa kalkulator.',
            },
            {
              heading: 'Logaritma sebagai Invers Eksponen',
              body: 'Logaritma menjawab pertanyaan: pangkat berapa yang harus dikenakan pada basis agar menghasilkan suatu bilangan. Secara formal ᵃlog b = c berarti aᶜ = b, dengan syarat a > 0, a ≠ 1, dan b > 0. Contohnya ²log 8 = 3 karena 2³ = 8, dan ¹⁰log 1000 = 3. Logaritma tidak terdefinisi untuk argumen nol atau negatif.',
            },
            {
              heading: 'Sifat Logaritma dan Pertumbuhan Eksponensial',
              body: 'Sifat utamanya: log(xy) = log x + log y, log(x/y) = log x − log y, dan log xⁿ = n · log x. Sifat terakhir memungkinkan kita menurunkan pangkat, sehingga persamaan seperti 1,08ᵗ = 2 dapat diselesaikan dengan t = log 2 / log 1,08. Pola ini muncul pada bunga majemuk A = A₀(1 + r)ᵗ dan pertumbuhan populasi.',
            },
          ],
          keyTerms: [
            { term: 'Eksponen', definition: 'Bilangan pangkat yang menyatakan berapa kali suatu basis dikalikan dengan dirinya sendiri.' },
            { term: 'Logaritma', definition: 'Pangkat yang harus dikenakan pada basis untuk menghasilkan bilangan tertentu.' },
            { term: 'Basis', definition: 'Bilangan pokok yang dipangkatkan pada eksponen atau yang menjadi dasar suatu logaritma.' },
            { term: 'Pertumbuhan eksponensial', definition: 'Pertumbuhan yang naik dengan faktor pengali tetap pada setiap satuan waktu.' },
          ],
          workedExample: {
            title: 'Waktu penggandaan modal',
            problem:
              'Modal Rp10.000.000 ditabung dengan bunga majemuk 8% per tahun. Berapa tahun (bilangan bulat) paling sedikit agar saldo mencapai Rp20.000.000 atau lebih?',
            steps: [
              'Model saldo: A = 10.000.000 · (1,08)ᵗ. Syarat: (1,08)ᵗ ≥ 2.',
              'Ambil logaritma: t · log 1,08 ≥ log 2, sehingga t ≥ log 2 / log 1,08 ≈ 0,3010 / 0,0334 ≈ 9,006.',
              'Periksa t = 9: 1,08⁹ ≈ 1,9990, jadi saldo ≈ Rp19.990.046 (masih di bawah 20 juta).',
              'Periksa t = 10: 1,08¹⁰ ≈ 2,1589, jadi saldo ≈ Rp21.589.250 (sudah memenuhi).',
            ],
            answer: 'Paling sedikit 10 tahun (perhitungan kontinu memberi t ≈ 9,006 tahun, tetapi bunga dibayar per tahun).',
          },
          quiz: {
            id: 'q-mat-5',
            prompt: 'Nilai dari ²log 16 + ³log 9 adalah:',
            options: ['4', '5', '8', '6'],
            correctIndex: 3,
            explanation:
              '²log 16 = 4 karena 2⁴ = 16, dan ³log 9 = 2 karena 3² = 9. Jumlahnya 4 + 2 = 6.',
          },
          practice: [
            {
              id: 'q-mat-5-p1',
              prompt: 'Nilai x yang memenuhi 2^(x+1) = 32 adalah:',
              options: ['4', '3', '5', '15'],
              correctIndex: 0,
              explanation:
                '32 = 2⁵, sehingga x + 1 = 5 dan x = 4.',
            },
            {
              id: 'q-mat-5-p2',
              prompt: 'Nilai dari log 5 + log 20 (basis 10) adalah:',
              options: ['100', '25', '2', '1'],
              correctIndex: 2,
              explanation:
                'log 5 + log 20 = log(5 × 20) = log 100 = 2.',
            },
          ],
        },
        {
          id: 'les-mat-6',
          title: 'Sesi 6: Trigonometri Dasar',
          durationMinutes: 40,
          summary:
            'Menggunakan perbandingan trigonometri, lingkaran satuan, ukuran radian, serta aturan kosinus untuk menyelesaikan masalah segitiga.',
          keyEquation: 'sin²θ + cos²θ = 1;  c² = a² + b² − 2ab·cos C',
          objectives: [
            'Menentukan sinus, kosinus, dan tangen pada segitiga siku-siku serta sudut istimewa.',
            'Mengonversi ukuran sudut antara derajat dan radian dan menjelaskan lingkaran satuan.',
            'Menerapkan aturan kosinus untuk menghitung sisi segitiga sembarang.',
          ],
          readingSections: [
            {
              heading: 'Perbandingan Trigonometri',
              body: 'Pada segitiga siku-siku, sin θ = sisi depan / sisi miring, cos θ = sisi samping / sisi miring, dan tan θ = sisi depan / sisi samping. Nilai sudut istimewa perlu dihafal: sin 30° = ½, sin 45° = ½√2, sin 60° = ½√3, sedangkan cos 60° = ½, cos 45° = ½√2, cos 30° = ½√3, dan tan 45° = 1.',
            },
            {
              heading: 'Lingkaran Satuan dan Radian',
              body: 'Pada lingkaran berjari-jari 1, titik pada sudut θ berkoordinat (cos θ, sin θ), sehingga berlaku identitas sin²θ + cos²θ = 1. Ukuran radian mengaitkan sudut dengan panjang busur: π radian = 180°. Nilai sinus positif di kuadran I dan II, kosinus positif di kuadran I dan IV, dan sin(180° − θ) = sin θ.',
            },
            {
              heading: 'Aturan Sinus dan Kosinus',
              body: 'Untuk segitiga sembarang dengan sisi a, b, c dan sudut berhadapan A, B, C berlaku aturan sinus a/sin A = b/sin B = c/sin C. Jika dua sisi dan sudut apitnya diketahui, gunakan aturan kosinus c² = a² + b² − 2ab·cos C. Bila C = 90° maka cos C = 0 dan aturan ini kembali menjadi teorema Pythagoras.',
            },
          ],
          keyTerms: [
            { term: 'Sinus', definition: 'Perbandingan sisi depan sudut terhadap sisi miring pada segitiga siku-siku.' },
            { term: 'Kosinus', definition: 'Perbandingan sisi samping sudut terhadap sisi miring pada segitiga siku-siku.' },
            { term: 'Radian', definition: 'Satuan sudut yang besarnya sama dengan panjang busur dibagi jari-jari, dengan π rad = 180°.' },
            { term: 'Aturan kosinus', definition: 'Rumus c² = a² + b² − 2ab·cos C untuk menghitung sisi segitiga dari dua sisi dan sudut apitnya.' },
          ],
          workedExample: {
            title: 'Panjang sisi dengan aturan kosinus',
            problem:
              'Pada segitiga ABC diketahui sisi a = 7 cm, b = 8 cm, dan sudut C = 60° (sudut apit kedua sisi tersebut). Hitung panjang sisi c.',
            steps: [
              'Gunakan aturan kosinus: c² = a² + b² − 2ab·cos C.',
              'Substitusi: c² = 7² + 8² − 2(7)(8)·cos 60° = 49 + 64 − 112 · ½.',
              'Hitung: c² = 113 − 56 = 57.',
              'Akarkan: c = √57 ≈ 7,55 cm.',
            ],
            answer: 'Panjang sisi c = √57 ≈ 7,55 cm.',
          },
          quiz: {
            id: 'q-mat-6',
            prompt: 'Nilai dari sin 60° · cos 30° adalah:',
            options: ['3/4', '1/2', '½√3', '1'],
            correctIndex: 0,
            explanation:
              'sin 60° = ½√3 dan cos 30° = ½√3. Hasil kalinya (½√3)² = 3/4.',
          },
          practice: [
            {
              id: 'q-mat-6-p1',
              prompt: 'Sudut 150° bila dinyatakan dalam radian sama dengan:',
              options: ['2π/3', '5π/6', '3π/4', '5π/4'],
              correctIndex: 1,
              explanation:
                '150° × π/180° = 150π/180 = 5π/6 radian.',
            },
            {
              id: 'q-mat-6-p2',
              prompt: 'Jika sin θ = 3/5 dengan θ sudut lancip, maka cos θ sama dengan:',
              options: ['3/4', '5/3', '3/5', '4/5'],
              correctIndex: 3,
              explanation:
                'Dari sin²θ + cos²θ = 1 diperoleh cos²θ = 1 − 9/25 = 16/25. Karena θ lancip, cos θ = 4/5.',
            },
          ],
        },
        {
          id: 'les-mat-7',
          title: 'Sesi 7: Barisan & Deret',
          durationMinutes: 35,
          summary:
            'Membedakan barisan dan deret aritmetika serta geometri, menghitung suku ke-n, jumlah n suku, dan jumlah deret geometri tak hingga.',
          keyEquation: 'Uₙ = a + (n−1)b;  Sₙ = n/2·(a + Uₙ);  Uₙ = a·rⁿ⁻¹;  S∞ = a/(1 − r)',
          objectives: [
            'Menentukan suku ke-n barisan aritmetika dan geometri.',
            'Menghitung jumlah n suku pertama deret aritmetika.',
            'Menentukan kekonvergenan dan jumlah deret geometri tak hingga.',
          ],
          readingSections: [
            {
              heading: 'Barisan Aritmetika',
              body: 'Barisan aritmetika memiliki selisih tetap antar suku berurutan yang disebut beda b. Dengan suku pertama a, suku ke-n adalah Uₙ = a + (n − 1)b. Contohnya barisan 2, 5, 8, 11, ... memiliki a = 2 dan b = 3, sehingga U₁₀ = 2 + 9 · 3 = 29. Barisan ini naik jika b > 0 dan turun jika b < 0.',
            },
            {
              heading: 'Deret Aritmetika',
              body: 'Deret adalah jumlah suku-suku barisan. Untuk deret aritmetika, Sₙ = n/2 · (a + Uₙ) = n/2 · (2a + (n − 1)b). Rumus ini berasal dari pasangan suku pertama dan terakhir yang selalu berjumlah sama. Karena itu jumlah 1 + 2 + ... + 100 = 100/2 · (1 + 100) = 5.050, cerita terkenal tentang masa kecil Gauss.',
            },
            {
              heading: 'Barisan dan Deret Geometri',
              body: 'Barisan geometri memiliki rasio tetap r antar suku: Uₙ = a · rⁿ⁻¹ dan Sₙ = a(rⁿ − 1)/(r − 1) untuk r ≠ 1. Jika |r| < 1, jumlah tak hingga konvergen ke S∞ = a/(1 − r), misalnya 1 + ½ + ¼ + ... = 2. Jika |r| ≥ 1, deret tak hingga divergen dan tidak memiliki jumlah berhingga.',
            },
          ],
          keyTerms: [
            { term: 'Beda (b)', definition: 'Selisih tetap antara dua suku berurutan pada barisan aritmetika.' },
            { term: 'Rasio (r)', definition: 'Hasil bagi tetap antara dua suku berurutan pada barisan geometri.' },
            { term: 'Deret', definition: 'Jumlah suku-suku dari suatu barisan.' },
            { term: 'Deret konvergen', definition: 'Deret tak hingga yang jumlahnya mendekati nilai berhingga, yaitu deret geometri dengan |r| < 1.' },
          ],
          workedExample: {
            title: 'Deret aritmetika dari dua suku',
            problem:
              'Pada barisan aritmetika diketahui U₃ = 11 dan U₇ = 23. Tentukan suku pertama, beda, U₁₀, dan jumlah 10 suku pertama.',
            steps: [
              'Selisih U₇ − U₃ = 4b = 23 − 11 = 12, sehingga b = 3.',
              'Dari U₃ = a + 2b = 11 diperoleh a = 11 − 6 = 5.',
              'U₁₀ = a + 9b = 5 + 27 = 32.',
              'S₁₀ = 10/2 · (a + U₁₀) = 5 · (5 + 32) = 5 · 37 = 185.',
            ],
            answer: 'a = 5, b = 3, U₁₀ = 32, dan S₁₀ = 185.',
          },
          quiz: {
            id: 'q-mat-7',
            prompt: 'Suku ke-8 barisan geometri 3, 6, 12, 24, ... adalah:',
            options: ['768', '192', '384', '24'],
            correctIndex: 2,
            explanation:
              'a = 3 dan r = 2, sehingga U₈ = 3 · 2⁷ = 3 · 128 = 384.',
          },
          practice: [
            {
              id: 'q-mat-7-p1',
              prompt: 'Jumlah deret geometri tak hingga 12 + 6 + 3 + 1,5 + ... adalah:',
              options: ['36', '18', 'tidak berhingga', '24'],
              correctIndex: 3,
              explanation:
                'a = 12 dan r = ½ (|r| < 1), maka S∞ = 12 / (1 − ½) = 12 / 0,5 = 24.',
            },
            {
              id: 'q-mat-7-p2',
              prompt: 'Jumlah 20 suku pertama deret 2 + 5 + 8 + 11 + ... adalah:',
              options: ['610', '590', '1.220', '620'],
              correctIndex: 0,
              explanation:
                'a = 2, b = 3, U₂₀ = 2 + 19 · 3 = 59. Maka S₂₀ = 20/2 · (2 + 59) = 10 · 61 = 610.',
            },
          ],
        },
      ],
    },
    {
      id: 'mod-mat-4',
      title: '04. Matriks Lanjut & Integral',
      lessons: [
        {
          id: 'les-mat-8',
          title: 'Sesi 8: Invers Matriks, Sistem Persamaan & Rotasi',
          durationMinutes: 40,
          summary:
            'Mengalikan matriks, mencari invers matriks 2×2, menyelesaikan sistem persamaan linear dengan invers, dan memahami rotasi sebagai transformasi matriks.',
          keyEquation: 'A⁻¹ = 1/det(A) · [[d, −b], [−c, a]];  AX = B ⇒ X = A⁻¹B',
          objectives: [
            'Menghitung hasil kali dua matriks dan menjelaskan mengapa perkalian matriks tidak komutatif.',
            'Menentukan invers matriks 2×2 dan menggunakannya untuk menyelesaikan sistem persamaan linear.',
            'Menjelaskan matriks rotasi dan sifat determinannya.',
          ],
          readingSections: [
            {
              heading: 'Perkalian Matriks',
              body: 'Matriks berordo m×n dapat dikalikan dengan matriks n×p dan hasilnya berordo m×p. Setiap elemen hasil diperoleh dari jumlah perkalian elemen suatu baris matriks pertama dengan elemen suatu kolom matriks kedua yang bersesuaian. Perkalian matriks pada umumnya tidak komutatif, yaitu AB ≠ BA, sehingga urutan faktor harus selalu dijaga. Matriks identitas I bersifat AI = IA = A.',
            },
            {
              heading: 'Invers Matriks 2×2',
              body: 'Invers A⁻¹ memenuhi A·A⁻¹ = I. Untuk A = [[a, b], [c, d]] dengan det(A) = ad − bc ≠ 0, A⁻¹ = (1/det A) · [[d, −b], [−c, a]]. Artinya elemen diagonal utama ditukar, elemen diagonal sekunder diberi tanda berlawanan, lalu semuanya dibagi determinan. Matriks dengan determinan nol disebut singular dan tidak memiliki invers.',
            },
            {
              heading: 'Sistem Persamaan dan Rotasi',
              body: 'Sistem persamaan linear dapat ditulis AX = B, sehingga X = A⁻¹B bila det A ≠ 0. Matriks lain yang penting adalah rotasi R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]], yang memutar titik sebesar θ berlawanan arah jarum jam terhadap titik asal. Determinannya cos²θ + sin²θ = 1, sehingga rotasi mempertahankan luas dan bentuk bangun.',
            },
          ],
          keyTerms: [
            { term: 'Matriks identitas', definition: 'Matriks persegi dengan diagonal utama bernilai 1 dan elemen lain 0, yang tidak mengubah matriks lain ketika dikalikan.' },
            { term: 'Invers matriks', definition: 'Matriks A⁻¹ yang bila dikalikan dengan A menghasilkan matriks identitas.' },
            { term: 'Matriks singular', definition: 'Matriks persegi dengan determinan nol sehingga tidak memiliki invers.' },
            { term: 'Matriks rotasi', definition: 'Matriks yang memutar titik pada bidang sebesar sudut tertentu terhadap titik asal tanpa mengubah jaraknya.' },
          ],
          workedExample: {
            title: 'Menyelesaikan sistem dengan invers',
            problem: 'Selesaikan sistem 2x + y = 7 dan x + 3y = 11 menggunakan invers matriks.',
            steps: [
              'Tulis AX = B dengan A = [[2, 1], [1, 3]], X = [x, y]ᵀ, B = [7, 11]ᵀ.',
              'det A = 2·3 − 1·1 = 5, maka A⁻¹ = (1/5) · [[3, −1], [−1, 2]].',
              'Hitung X = A⁻¹B: x = (3·7 − 1·11)/5 = 10/5 = 2 dan y = (−1·7 + 2·11)/5 = 15/5 = 3.',
              'Verifikasi: 2(2) + 3 = 7 dan 2 + 3(3) = 11, keduanya benar.',
            ],
            answer: 'x = 2 dan y = 3.',
          },
          quiz: {
            id: 'q-mat-8',
            prompt: 'Invers dari matriks [[4, 3], [1, 1]] adalah:',
            options: [
              '[[1, 3], [1, 4]]',
              '[[1, −3], [−1, 4]]',
              '[[4, −3], [−1, 1]]',
              '[[−1, 3], [1, −4]]',
            ],
            correctIndex: 1,
            explanation:
              'det = 4·1 − 3·1 = 1. Maka invers = (1/1) · [[1, −3], [−1, 4]] = [[1, −3], [−1, 4]].',
          },
          practice: [
            {
              id: 'q-mat-8-p1',
              prompt: 'Matriks berikut yang tidak memiliki invers adalah:',
              options: [
                '[[1, 2], [3, 4]]',
                '[[2, 1], [1, 1]]',
                '[[2, 6], [1, 3]]',
                '[[3, 1], [2, 1]]',
              ],
              correctIndex: 2,
              explanation:
                'Determinan [[2, 6], [1, 3]] adalah 2·3 − 6·1 = 0, sehingga matriks tersebut singular. Determinan pilihan lain adalah −2, 1, dan 1.',
            },
            {
              id: 'q-mat-8-p2',
              prompt: 'Titik (2, 1) dirotasi 90° berlawanan arah jarum jam terhadap titik asal. Bayangannya adalah:',
              options: ['(1, −2)', '(−2, 1)', '(2, −1)', '(−1, 2)'],
              correctIndex: 3,
              explanation:
                'Untuk θ = 90°, cos θ = 0 dan sin θ = 1, sehingga (x, y) menjadi (−y, x). Maka (2, 1) menjadi (−1, 2).',
            },
          ],
          sandbox: {
            label: 'Sudut rotasi θ',
            unit: '°',
            min: 0,
            max: 180,
            step: 5,
            defaultValue: 45,
            formulaLabel: 'R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]],  det R = 1',
            mode: 'matrix',
          },
        },
        {
          id: 'les-mat-9',
          title: 'Sesi 9: Integral Tak Tentu & Tentu',
          durationMinutes: 40,
          summary:
            'Memahami integral sebagai antiturunan, menghitung integral fungsi pangkat, dan menerapkan integral tentu untuk luas daerah serta perpindahan.',
          keyEquation: '∫ xⁿ dx = xⁿ⁺¹/(n+1) + C;  ∫ₐᵇ f(x) dx = F(b) − F(a)',
          objectives: [
            'Menjelaskan integral tak tentu sebagai antiturunan dan peran konstanta C.',
            'Menghitung integral fungsi polinomial menggunakan aturan pangkat.',
            'Menghitung integral tentu untuk luas daerah di bawah kurva dan perpindahan dari kecepatan.',
          ],
          readingSections: [
            {
              heading: 'Integral sebagai Antiturunan',
              body: 'Integral adalah operasi kebalikan dari turunan. Fungsi F disebut antiturunan dari f jika F′(x) = f(x). Karena turunan konstanta adalah nol, hasil integral tak tentu selalu ditulis dengan konstanta integrasi C. Untuk n ≠ −1 berlaku ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C, dan integral bersifat linear sehingga suku-suku dapat diintegralkan satu per satu.',
            },
            {
              heading: 'Integral Tentu dan Luas Daerah',
              body: 'Integral tentu dari a sampai b dihitung dengan teorema dasar kalkulus: ∫ₐᵇ f(x) dx = F(b) − F(a), dengan F antiturunan f. Konstanta C saling menghilangkan sehingga tidak perlu ditulis. Bila f(x) ≥ 0 pada [a, b], nilai integral sama dengan luas daerah di bawah kurva. Bila f negatif, bagian tersebut menyumbang nilai negatif dan perlu ditangani terpisah untuk luas.',
            },
            {
              heading: 'Penerapan pada Gerak',
              body: 'Karena kecepatan adalah turunan posisi, perpindahan benda dari waktu t₁ ke t₂ dihitung dengan ∫ v(t) dt dari t₁ sampai t₂. Jika v(t) = 6t + 1 m/s, perpindahan dari t = 0 sampai t = 2 adalah [3t² + t] pada batas 0 sampai 2, yaitu 12 + 2 = 14 meter. Hubungan serupa berlaku untuk percepatan terhadap kecepatan.',
            },
          ],
          keyTerms: [
            { term: 'Antiturunan', definition: 'Fungsi F yang turunannya sama dengan fungsi f yang diberikan.' },
            { term: 'Integral tak tentu', definition: 'Keluarga seluruh antiturunan suatu fungsi, ditulis dengan tambahan konstanta C.' },
            { term: 'Integral tentu', definition: 'Nilai F(b) − F(a) yang menyatakan luas bertanda di bawah kurva pada interval [a, b].' },
            { term: 'Konstanta integrasi', definition: 'Konstanta sembarang C yang muncul karena turunan konstanta bernilai nol.' },
          ],
          workedExample: {
            title: 'Luas daerah di bawah y = 3x² + 2x',
            problem:
              'Hitung luas daerah yang dibatasi kurva y = 3x² + 2x, sumbu x, serta garis x = 1 dan x = 3.',
            steps: [
              'Pada [1, 3] nilai 3x² + 2x positif, sehingga luas sama dengan integral tentunya.',
              'Cari antiturunan: F(x) = x³ + x² (karena ∫3x² dx = x³ dan ∫2x dx = x²).',
              'Hitung F(3) = 27 + 9 = 36 dan F(1) = 1 + 1 = 2.',
              'Luas = F(3) − F(1) = 36 − 2 = 34.',
            ],
            answer: 'Luas daerah tersebut adalah 34 satuan luas.',
          },
          quiz: {
            id: 'q-mat-9',
            prompt: '∫ (6x² − 4x + 1) dx sama dengan:',
            options: [
              '12x − 4 + C',
              '6x³ − 4x² + x + C',
              '2x³ − 4x² + x + C',
              '2x³ − 2x² + x + C',
            ],
            correctIndex: 3,
            explanation:
              '∫6x² dx = 2x³, ∫(−4x) dx = −2x², dan ∫1 dx = x. Jadi hasilnya 2x³ − 2x² + x + C.',
          },
          practice: [
            {
              id: 'q-mat-9-p1',
              prompt: 'Nilai ∫₀² 4x dx adalah:',
              options: ['16', '4', '8', '2'],
              correctIndex: 2,
              explanation:
                'Antiturunan 4x adalah 2x². Maka nilainya 2(2)² − 2(0)² = 8.',
            },
            {
              id: 'q-mat-9-p2',
              prompt: 'Sebuah benda berkecepatan v(t) = 6t + 1 m/s. Perpindahannya pada selang t = 0 sampai t = 2 detik adalah:',
              options: ['14 m', '13 m', '7 m', '25 m'],
              correctIndex: 0,
              explanation:
                '∫₀² (6t + 1) dt = [3t² + t] dari 0 sampai 2 = (12 + 2) − 0 = 14 meter.',
            },
          ],
        },
      ],
    },
  ],
  examQuestions: {
    'tes-1': [
      {
        id: 'mat-t1-q3',
        prompt: 'Jumlah akar-akar persamaan x² − 7x + 10 = 0 adalah:',
        options: ['−7', '5', '7', '10'],
        correctIndex: 2,
        explanation:
          'Persamaan dapat difaktorkan (x − 2)(x − 5) = 0 sehingga akarnya 2 dan 5, berjumlah 7. Hasil ini sesuai rumus jumlah akar −b/a = 7.',
      },
      {
        id: 'mat-t1-q4',
        prompt: 'Turunan dari f(x) = (3x² + 1)⁴ adalah:',
        options: [
          '4(3x² + 1)³',
          '24x(3x² + 1)³',
          '12x(3x² + 1)³',
          '24x(3x² + 1)⁴',
        ],
        correctIndex: 1,
        explanation:
          'Aturan rantai: 4(3x² + 1)³ dikalikan turunan fungsi dalam 6x, menghasilkan 24x(3x² + 1)³.',
      },
      {
        id: 'mat-t1-q5',
        prompt: 'Nilai minimum fungsi f(x) = x² − 4x + 1 adalah:',
        options: ['2', '1', '−4', '−3'],
        correctIndex: 3,
        explanation:
          'Nilai minimum terjadi di xₚ = 4/2 = 2. Nilainya f(2) = 4 − 8 + 1 = −3.',
      },
      {
        id: 'mat-t1-q6',
        prompt: 'Persamaan garis singgung kurva y = x² di titik x = 2 adalah:',
        options: ['y = 4x − 4', 'y = 2x', 'y = 4x + 4', 'y = 2x + 4'],
        correctIndex: 0,
        explanation:
          'Titik singgung (2, 4) dan gradien y′ = 2x = 4 di x = 2. Garisnya y − 4 = 4(x − 2), yaitu y = 4x − 4.',
      },
    ],
    'tes-2': [
      {
        id: 'mat-t2-q3',
        prompt: 'Nilai dari ²log 64 − ²log 4 adalah:',
        options: ['4', '2', '16', '60'],
        correctIndex: 0,
        explanation:
          '²log 64 = 6 dan ²log 4 = 2, sehingga selisihnya 4. Dapat juga ²log(64/4) = ²log 16 = 4.',
      },
      {
        id: 'mat-t2-q4',
        prompt: 'Nilai dari 27^(2/3) adalah:',
        options: ['6', '9', '18', '81'],
        correctIndex: 1,
        explanation:
          '27^(2/3) = (∛27)² = 3² = 9.',
      },
      {
        id: 'mat-t2-q5',
        prompt: 'Nilai sin 150° adalah:',
        options: ['−1/2', '½√3', '−½√3', '1/2'],
        correctIndex: 3,
        explanation:
          'Sudut 150° berada di kuadran II, dan sin(180° − 30°) = sin 30° = 1/2.',
      },
      {
        id: 'mat-t2-q6',
        prompt: 'Suku ke-10 barisan aritmetika 4, 9, 14, 19, ... adalah:',
        options: ['45', '54', '49', '50'],
        correctIndex: 2,
        explanation:
          'a = 4 dan b = 5, sehingga U₁₀ = 4 + 9 · 5 = 49.',
      },
    ],
    'ujian-akhir': [
      {
        id: 'mat-fin-q3',
        prompt: 'Persamaan x² − 4x + k = 0 memiliki akar kembar jika k sama dengan:',
        options: ['2', '4', '8', '16'],
        correctIndex: 1,
        explanation:
          'Akar kembar menuntut D = 0: 16 − 4k = 0, sehingga k = 4. Persamaannya menjadi (x − 2)² = 0.',
      },
      {
        id: 'mat-fin-q4',
        prompt: 'Nilai ∫₀³ 2x dx adalah:',
        options: ['6', '18', '9', '3'],
        correctIndex: 2,
        explanation:
          'Antiturunan 2x adalah x². Maka nilainya 3² − 0² = 9.',
      },
      {
        id: 'mat-fin-q5',
        prompt: 'Invers matriks [[2, 1], [5, 3]] adalah:',
        options: [
          '[[3, −1], [−5, 2]]',
          '[[3, 1], [5, 2]]',
          '[[2, −1], [−5, 3]]',
          '[[−3, 1], [5, −2]]',
        ],
        correctIndex: 0,
        explanation:
          'det = 2·3 − 1·5 = 1. Invers = (1/1) · [[3, −1], [−5, 2]].',
      },
      {
        id: 'mat-fin-q6',
        prompt: 'Jika f(x) = (2x + 1)³, maka nilai f′(0) adalah:',
        options: ['2', '3', '12', '6'],
        correctIndex: 3,
        explanation:
          'f′(x) = 3(2x + 1)² · 2 = 6(2x + 1)². Di x = 0 diperoleh 6 · 1 = 6.',
      },
      {
        id: 'mat-fin-q7',
        prompt: 'Dari sistem 3x + y = 10 dan x + y = 4, nilai x adalah:',
        options: ['1', '2', '3', '4'],
        correctIndex: 2,
        explanation:
          'Kurangkan persamaan kedua dari yang pertama: 2x = 6, sehingga x = 3 dan y = 1. Pemeriksaan: 3(3) + 1 = 10 dan 3 + 1 = 4.',
      },
      {
        id: 'mat-fin-q8',
        prompt: 'Jumlah deret geometri tak hingga 8 + 4 + 2 + 1 + ... adalah:',
        options: ['16', '12', '14', '32'],
        correctIndex: 0,
        explanation:
          'a = 8 dan r = ½, sehingga S∞ = 8 / (1 − ½) = 16.',
      },
      {
        id: 'mat-fin-q9',
        prompt: 'Nilai dari cos 60° + tan 45° adalah:',
        options: ['1/2', '1', '2', '3/2'],
        correctIndex: 3,
        explanation:
          'cos 60° = 1/2 dan tan 45° = 1, sehingga jumlahnya 3/2.',
      },
      {
        id: 'mat-fin-q10',
        prompt: 'Populasi 100 bakteri berlipat dua setiap jam. Banyaknya bakteri setelah 5 jam adalah:',
        options: ['500', '3.200', '1.000', '10.000'],
        correctIndex: 1,
        explanation:
          'Model N = 100 · 2ᵗ. Untuk t = 5, N = 100 · 32 = 3.200 bakteri.',
      },
    ],
  },
  glossary: [
    { term: 'Parabola', definition: 'Kurva simetris berbentuk U atau U terbalik yang menjadi grafik fungsi kuadrat.' },
    { term: 'Titik puncak', definition: 'Titik ekstrem parabola dengan absis xₚ = −b/(2a).' },
    { term: 'Diskriminan', definition: 'Nilai D = b² − 4ac yang menentukan banyaknya akar real persamaan kuadrat.' },
    { term: 'Aturan rantai', definition: 'Aturan turunan fungsi komposisi: d/dx f(g(x)) = f′(g(x)) · g′(x).' },
    { term: 'Garis singgung', definition: 'Garis yang menyentuh kurva di satu titik dengan gradien sama dengan turunan di titik itu.' },
    { term: 'Titik stasioner', definition: 'Titik tempat turunan pertama fungsi bernilai nol.' },
    { term: 'Eksponen', definition: 'Pangkat yang menyatakan banyaknya perkalian berulang suatu basis.' },
    { term: 'Logaritma', definition: 'Pangkat yang diperlukan basis untuk menghasilkan suatu bilangan, kebalikan dari eksponen.' },
    { term: 'Radian', definition: 'Satuan sudut berdasarkan panjang busur per jari-jari, dengan π rad = 180°.' },
    { term: 'Aturan kosinus', definition: 'Rumus c² = a² + b² − 2ab·cos C untuk sisi segitiga sembarang.' },
    { term: 'Deret aritmetika', definition: 'Jumlah suku-suku barisan yang selisih antar sukunya tetap.' },
    { term: 'Deret konvergen', definition: 'Deret tak hingga yang jumlahnya mendekati nilai berhingga, seperti deret geometri dengan |r| < 1.' },
    { term: 'Invers matriks', definition: 'Matriks A⁻¹ yang memenuhi A·A⁻¹ = I, ada hanya bila determinan A tidak nol.' },
    { term: 'Integral tentu', definition: 'Nilai F(b) − F(a) yang menyatakan luas bertanda di bawah kurva pada selang [a, b].' },
  ],
  project: {
    title: 'Model Matematika untuk Perencanaan Usaha Kedai Kopi',
    brief:
      'Sebuah kedai kopi kecil ingin menentukan harga jual yang memaksimalkan laba, memproyeksikan pertumbuhan pelanggan, dan merencanakan target penjualan bulanan. Kamu diminta menyusun laporan analisis yang memodelkan keadaan tersebut dengan fungsi kuadrat, turunan, eksponen, barisan, dan sistem persamaan linear. Gunakan data karangan yang masuk akal dan tunjukkan setiap langkah perhitungan.',
    deliverables: [
      'Model laba L(p) berbentuk fungsi kuadrat terhadap harga p, lengkap dengan titik puncak, akar, dan grafik.',
      'Verifikasi harga optimum menggunakan turunan L′(p) = 0 beserta tafsirannya.',
      'Proyeksi pelanggan dengan model eksponensial atau deret geometri dan penentuan waktu untuk mencapai target menggunakan logaritma.',
      'Sistem persamaan linear 2×2 untuk campuran dua produk yang diselesaikan dengan invers matriks.',
      'Laporan singkat 3–5 halaman (PDF) berisi asumsi, langkah perhitungan, dan kesimpulan.',
    ],
    rubric: [
      {
        id: 'r1',
        criterion: 'Pemodelan fungsi kuadrat',
        description:
          'Fungsi laba disusun dengan benar dari asumsi yang jelas, titik puncak dan akar dihitung tepat, serta grafik ditafsirkan.',
        points: 25,
      },
      {
        id: 'r2',
        criterion: 'Optimasi dengan turunan',
        description:
          'Turunan dihitung benar, hasil L′(p) = 0 konsisten dengan titik puncak, dan makna nilai maksimum dijelaskan.',
        points: 20,
      },
      {
        id: 'r3',
        criterion: 'Eksponen, logaritma, dan deret',
        description:
          'Model pertumbuhan dipilih dengan alasan yang jelas, perhitungan waktu menggunakan logaritma benar, dan hasil diperiksa kewajarannya.',
        points: 20,
      },
      {
        id: 'r4',
        criterion: 'Sistem persamaan dan matriks',
        description:
          'Sistem disusun dalam bentuk matriks, determinan dan invers dihitung benar, dan solusi diverifikasi dengan substitusi.',
        points: 20,
      },
      {
        id: 'r5',
        criterion: 'Kejelasan laporan',
        description:
          'Langkah runtut, notasi konsisten, asumsi dinyatakan, dan kesimpulan berupa rekomendasi yang dapat dipahami pemilik usaha.',
        points: 15,
      },
    ],
  },
};
