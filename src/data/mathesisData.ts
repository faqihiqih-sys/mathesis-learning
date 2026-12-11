import { LEGACY_ENRICHMENT } from './content/legacy';
import { IT_EXTRA } from './content/it';
import { FISIKA_EXTRA } from './content/fisika';
import { KIMIA_EXTRA } from './content/kimia';
import { MATEMATIKA_EXTRA } from './content/matematika';
import type {
  Course,
  CourseModule,
  ExamStage,
  KeyTerm,
  CourseProject,
  Lesson,
  QuizQuestion,
  CourseDiscipline,
  DisciplinePillar,
  FaqItem,
  JournalArticle,
  LearningSpaceItem,
  ScholarStory,
  ShowcaseCategoryItem,
} from '../types/lms';

export const IMAGES = {
  heroLibrary:
    'https://images.pexels.com/photos/6424590/pexels-photo-6424590.jpeg?auto=compress&cs=tinysrgb&w=1600',
  courseLogic:
    'https://images.pexels.com/photos/35342390/pexels-photo-35342390.jpeg?auto=compress&cs=tinysrgb&w=1200',
  courseMath:
    'https://images.pexels.com/photos/6256072/pexels-photo-6256072.jpeg?auto=compress&cs=tinysrgb&w=1200',
  courseDesign:
    'https://images.pexels.com/photos/9628813/pexels-photo-9628813.jpeg?auto=compress&cs=tinysrgb&w=1200',
  courseAi:
    'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=1200',
  learningSpaces:
    'https://images.pexels.com/photos/9300727/pexels-photo-9300727.jpeg?auto=compress&cs=tinysrgb&w=1400',
  studyStudents:
    'https://images.pexels.com/photos/12902873/pexels-photo-12902873.jpeg?auto=compress&cs=tinysrgb&w=1200',
  seminarGroup:
    'https://images.pexels.com/photos/7988745/pexels-photo-7988745.jpeg?auto=compress&cs=tinysrgb&w=1200',
  nightArchive:
    'https://images.pexels.com/photos/35342390/pexels-photo-35342390.jpeg?auto=compress&cs=tinysrgb&w=1200',
  courtyardCampus:
    'https://images.pexels.com/photos/36706825/pexels-photo-36706825.jpeg?auto=compress&cs=tinysrgb&w=1200',
  atriumOverhead:
    'https://images.pexels.com/photos/9300727/pexels-photo-9300727.jpeg?auto=compress&cs=tinysrgb&w=1200',
  lectureHall:
    'https://images.pexels.com/photos/9300765/pexels-photo-9300765.jpeg?auto=compress&cs=tinysrgb&w=1200',
  historicLongRoom:
    'https://images.pexels.com/photos/36706825/pexels-photo-36706825.jpeg?auto=compress&cs=tinysrgb&w=1200',
  stacksCorridor:
    'https://images.pexels.com/photos/8532833/pexels-photo-8532833.jpeg?auto=compress&cs=tinysrgb&w=1200',
  brickLibrary:
    'https://images.pexels.com/photos/6549598/pexels-photo-6549598.jpeg?auto=compress&cs=tinysrgb&w=1200',
  teachingLab:
    'https://images.pexels.com/photos/34007243/pexels-photo-34007243.jpeg?auto=compress&cs=tinysrgb&w=1200',
  bookBrowsing:
    'https://images.pexels.com/photos/33936499/pexels-photo-33936499.jpeg?auto=compress&cs=tinysrgb&w=1200',
  studyTerrace:
    'https://images.pexels.com/photos/6281713/pexels-photo-6281713.jpeg?auto=compress&cs=tinysrgb&w=1200',
  collabLibrary:
    'https://images.pexels.com/photos/12899167/pexels-photo-12899167.jpeg?auto=compress&cs=tinysrgb&w=1200',
  stoneFacade:
    'https://images.pexels.com/photos/8532833/pexels-photo-8532833.jpeg?auto=compress&cs=tinysrgb&w=1200',
  brickCourtyard:
    'https://images.pexels.com/photos/6281713/pexels-photo-6281713.jpeg?auto=compress&cs=tinysrgb&w=1200',
  lectureExterior:
    'https://images.pexels.com/photos/22690748/pexels-photo-22690748.jpeg?auto=compress&cs=tinysrgb&w=1200',
} as const;

export const DISCIPLINES: CourseDiscipline[] = [
  'All',
  'IT',
  'Fisika',
  'Kimia',
  'Matematika',
];

const BASE_COURSES: Course[] = [
  {
    id: 'course-it',
    slug: 'it-arsitektur-sistem',
    title: 'Kelas IT & Rekayasa Sistem',
    subtitle: 'Logika Pemrograman, Basis Data, Jaringan & Optimasi Alur',
    faculty: 'Laboratorium Rekayasa Perangkat Lunak & Sistem',
    location: 'Ruang Praktikum IT',
    discipline: 'IT',
    level: 'Dasar — Lanjutan',
    durationWeeks: 10,
    cohortSize: 24,
    prerequisites: 'Pemahaman dasar penggunaan komputer, logika sehari-hari, dan ketelitian membaca alur kerja.',
    outcomes: [
      'Merancang algoritma terstruktur dengan kompleksitas waktu dan ruang yang terukur',
      'Memahami relasi basis data, indeksasi, serta transaksi ACID pada aplikasi web',
      'Menganalisis komunikasi jaringan HTTP/TCP, keamanan API, dan evaluasi Tes 1, Tes 2, serta Ujian Akhir',
    ],
    heroImage: IMAGES.courseAi,
    previewFrames: [
      IMAGES.courseAi,
      IMAGES.collabLibrary,
      IMAGES.learningSpaces,
      IMAGES.courseLogic,
      IMAGES.seminarGroup,
      IMAGES.heroLibrary,
    ],
    overview:
      'Kelas IT lengkap dengan sesi materi bertahap, simulasi parameter pemrosesan, latihan soal harian, Tes 1, Tes 2, dan Ujian Akhir.',
    instructor: {
      name: 'Budi Santoso, S.T.',
      role: 'Instruktur Rekayasa Sistem & Basis Data',
      bio: 'Praktisi pengembangan aplikasi web, arsitektur API, dan optimasi basis data relasional.',
    },
    modules: [
      {
        id: 'mod-it-1',
        title: '01. Algoritma, Struktur Data & Logika Eksekusi',
        lessons: [
          {
            id: 'les-it-1',
            title: 'Sesi 1: Kompleksitas Waktu, Rekurensi & Pencarian',
            durationMinutes: 35,
            summary:
              'Mempelajari cara mengukur pertumbuhan jumlah operasi algoritma menggunakan notasi asimtotik dan pencarian biner.',
            keyEquation: 'T(n) = T(n/2) + O(1)  ⇒  O(log n)',
            readingSections: [
              {
                heading: 'Mengapa Kompleksitas Penting di Produksi',
                body: 'Algoritma O(n²) mungkin terasa cepat pada 50 data uji, tetapi menjadi lambat drastis ketika data mencapai ratusan ribu baris pada layanan aktif.',
              },
              {
                heading: 'Pencarian Biner pada Data Terurut',
                body: 'Setiap langkah membelah ruang pencarian menjadi dua bagian sehingga 1.000.000 data dapat ditelusuri hanya dalam sekitar 20 langkah perbandingan.',
              },
            ],
            quiz: {
              id: 'q-it-1',
              prompt: 'Berapa kompleksitas waktu terburuk pencarian biner pada array terurut berukuran n?',
              options: [
                'O(1) waktu konstan',
                'O(log n) waktu logaritmik',
                'O(n) waktu linear',
                'O(n log n) waktu linearitmik',
              ],
              correctIndex: 1,
              explanation:
                'Pencarian biner membagi ukuran masalah menjadi setengahnya di setiap iterasi sehingga kompleksitasnya O(log n).',
            },
            sandbox: {
              label: 'Jumlah Elemen Array (n)',
              unit: 'elemen',
              min: 8,
              max: 1024,
              step: 8,
              defaultValue: 256,
              formulaLabel: 'Langkah maks = ⌈log₂ n⌉',
              mode: 'binary-search',
            },
          },
          {
            id: 'les-it-2',
            title: 'Sesi 2: Basis Data Relasional, Normalisasi & Transaksi',
            durationMinutes: 40,
            summary:
              'Menyusun skema tabel agar bebas duplikasi berlebih serta menjaga konsistensi data saat terjadi proses tulis bersamaan.',
            keyEquation: 'ACID: Atomicity · Consistency · Isolation · Durability',
            readingSections: [
              {
                heading: 'Kunci Primer, Kunci Asing & Indeks',
                body: 'Relasi antar-tabel dijaga melalui foreign key, sedangkan indeks mempercepat pencarian baris tanpa memindai seluruh isi tabel.',
              },
              {
                heading: 'Atomicity pada Transaksi',
                body: 'Jika salah satu langkah pada transaksi gagal (misalnya update stok berhasil namun pencatatan riwayat gagal), seluruh perubahan harus dibatalkan (rollback).',
              },
            ],
            quiz: {
              id: 'q-it-2',
              prompt: 'Sifat transaksi basis data yang memastikan seluruh perubahan dibatalkan jika terjadi kegagalan di tengah proses disebut:',
              options: [
                'Durability',
                'Atomicity',
                'Denormalization',
                'Sharding',
              ],
              correctIndex: 1,
              explanation:
                'Atomicity menjamin transaksi bersifat "semua berhasil atau tidak sama sekali" sehingga status data tetap konsisten.',
            },
          },
        ],
      },
      {
        id: 'mod-it-2',
        title: '02. Jaringan Web, API & Keamanan Aplikasi',
        lessons: [
          {
            id: 'les-it-3',
            title: 'Sesi 3: Protokol HTTP, Status Code & Validasi Input',
            durationMinutes: 36,
            summary:
              'Memahami siklus request-response klien dan server, kode status HTTP, serta pencegahan input tidak valid pada endpoint.',
            keyEquation: '2xx Sukses · 4xx Kesalahan Klien · 5xx Kesalahan Server',
            readingSections: [
              {
                heading: 'Membedakan Error Klien dan Server',
                body: 'Kode 400/401/403/404 menunjukkan permintaan atau autentikasi dari sisi klien bermasalah, sedangkan 500 menandakan gangguan pada sisi server.',
              },
            ],
            quiz: {
              id: 'q-it-3',
              prompt: 'Kode status HTTP mana yang paling tepat untuk permintaan dengan format data tidak valid dari pengguna?',
              options: [
                '201 Created',
                '400 Bad Request',
                '404 Not Found',
                '502 Bad Gateway',
              ],
              correctIndex: 1,
              explanation:
                '400 Bad Request menandakan server tidak dapat memproses permintaan karena sintaks atau validasi data input tidak sesuai.',
            },
          },
        ],
      },
    ],
    exams: [
      {
        id: 'exam-it-tes1',
        stage: 'tes-1',
        title: 'Tes 1 — Algoritma & Logika Dasar',
        subtitle: 'Evaluasi awal pemahaman kompleksitas, alur kontrol, dan struktur data dasar.',
        passingScore: 70,
        durationMinutes: 20,
        questions: [
          {
            id: 'it-t1-q1',
            prompt: 'Pada array berukuran 1.024 elemen yang sudah terurut, berapa langkah maksimum pencarian biner?',
            options: [
              '10 langkah',
              '64 langkah',
              '512 langkah',
              '1.024 langkah',
            ],
            correctIndex: 0,
            explanation:
              'Karena 2¹⁰ = 1.024, pencarian biner membutuhkan paling banyak 10 langkah perbandingan.',
          },
          {
            id: 'it-t1-q2',
            prompt: 'Apa risiko utama dari perulangan bersarang (nested loop) dua lapis terhadap array berukuran n?',
            options: [
              'Memori selalu habis seketika',
              'Jumlah operasi tumbuh sebanding n² saat data membesar',
              'Nilai variabel tidak bisa diubah',
              'Program tidak dapat dikompilasi',
            ],
            correctIndex: 1,
            explanation:
              'Dua perulangan independen berukuran n menghasilkan n × n = n² iterasi pada kasus terburuk.',
          },
        ],
      },
      {
        id: 'exam-it-tes2',
        stage: 'tes-2',
        title: 'Tes 2 — Basis Data & Alur API',
        subtitle: 'Evaluasi tengah modul untuk normalisasi data, transaksi ACID, dan status HTTP.',
        passingScore: 75,
        durationMinutes: 25,
        questions: [
          {
            id: 'it-t2-q1',
            prompt: 'Mengapa normalisasi tabel penting dalam perancangan basis data relasional?',
            options: [
              'Menghapus seluruh relasi antar-tabel',
              'Mengurangi redundansi data dan risiko inkonsistensi saat pembaruan',
              'Menonaktifkan validasi tipe kolom',
              'Membuat semua kolom menjadi teks bebas',
            ],
            correctIndex: 1,
            explanation:
              'Normalisasi memecah data berulang ke tabel terpisah yang terhubung relasi sehingga pembaruan lebih aman dan konsisten.',
          },
          {
            id: 'it-t2-q2',
            prompt: 'Kode status HTTP 401 umumnya menandakan:',
            options: [
              'Data berhasil dihapus',
              'Kredensial autentikasi belum valid atau belum dikirim',
              'Halaman dipindahkan permanen',
              'Koneksi basis data terputus',
            ],
            correctIndex: 1,
            explanation:
              '401 Unauthorized menunjukkan permintaan belum memiliki kredensial autentikasi yang sah.',
          },
        ],
      },
      {
        id: 'exam-it-final',
        stage: 'ujian-akhir',
        title: 'Ujian Akhir — Komprehensif Sistem IT',
        subtitle: 'Ujian penutup mencakup algoritma, basis data relasional, dan keandalan layanan web.',
        passingScore: 75,
        durationMinutes: 40,
        questions: [
          {
            id: 'it-fin-q1',
            prompt: 'Saat endpoint API mengalami lonjakan trafik baca pada data yang jarang berubah, strategi paling efektif adalah:',
            options: [
              'Menghapus semua indeks pada tabel',
              'Menerapkan caching respons/query dan pagination yang terukur',
              'Mengirim seluruh isi database pada setiap request',
              'Menonaktifkan HTTPS',
            ],
            correctIndex: 1,
            explanation:
              'Caching dan pagination mengurangi beban query berulang serta menjaga ukuran payload tetap ringan.',
          },
          {
            id: 'it-fin-q2',
            prompt: 'Pada transaksi pembayaran dua langkah (potong saldo + buat pesanan), mekanisme yang menjaga keduanya sinkron adalah:',
            options: [
              'Transaksi atomik dengan commit/rollback',
              'Mengabaikan pesan error jaringan',
              'Menyimpan saldo hanya di localStorage browser',
              'Menggunakan delay acak tanpa validasi',
            ],
            correctIndex: 0,
            explanation:
              'Transaksi atomik memastikan kedua langkah berhasil bersama atau dibatalkan bersama jika salah satu gagal.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-fisika',
    slug: 'fisika-mekanika-gelombang',
    title: 'Kelas Fisika Terapan',
    subtitle: 'Mekanika Newton, Energi, Impuls & Gelombang',
    faculty: 'Laboratorium Fisika & Dinamika Sistem',
    location: 'Ruang Praktikum Fisika',
    discipline: 'Fisika',
    level: 'Dasar — Menengah',
    durationWeeks: 10,
    cohortSize: 22,
    prerequisites: 'Pemahaman dasar aljabar, satuan SI, dan grafik fungsi.',
    outcomes: [
      'Menganalisis gaya, percepatan, usaha, dan kekekalan energi mekanik',
      'Menghitung momentum, impuls, serta tumbukan lenting dan tidak lenting',
      'Memahami parameter gelombang serta menyelesaikan Tes 1, Tes 2, dan Ujian Akhir',
    ],
    heroImage: IMAGES.teachingLab,
    previewFrames: [
      IMAGES.teachingLab,
      'https://images.pexels.com/photos/29494931/pexels-photo-29494931.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/4398314/pexels-photo-4398314.jpeg?auto=compress&cs=tinysrgb&w=1200',
      IMAGES.lectureExterior,
      IMAGES.bookBrowsing,
      IMAGES.learningSpaces,
    ],
    overview:
      'Kelas Fisika lengkap dengan sesi materi konsep dan rumus utama, simulasi visual parameter, Tes 1, Tes 2, dan Ujian Akhir.',
    instructor: {
      name: 'Dr. Hendra Wijaya, M.Si.',
      role: 'Pengampu Mekanika & Gelombang',
      bio: 'Pengajar fisika dasar dan terapan dengan pendekatan visualisasi gerak serta analisis energi.',
    },
    modules: [
      {
        id: 'mod-fis-1',
        title: '01. Kinematika, Hukum Newton & Energi',
        lessons: [
          {
            id: 'les-fis-1',
            title: 'Sesi 1: Hukum Gerak Newton & Percepatan',
            durationMinutes: 35,
            summary:
              'Menghubungkan resultan gaya, massa benda, dan percepatan serta memahami aksi-reaksi pada sistem benda.',
            keyEquation: 'ΣF = m · a   (Satuan: N = kg · m/s²)',
            readingSections: [
              {
                heading: 'Resultan Gaya dan Percepatan',
                body: 'Jika resultan gaya pada benda tidak nol, benda mengalami percepatan searah resultan gaya tersebut dan berbanding terbalik dengan massanya.',
              },
              {
                heading: 'Hukum III Newton (Aksi-Reaksi)',
                body: 'Gaya aksi dan reaksi bekerja pada dua benda yang berbeda, sama besar, dan berlawanan arah.',
              },
            ],
            quiz: {
              id: 'q-fis-1',
              prompt: 'Sebuah benda bermassa 4 kg diberi resultan gaya 12 N. Berapakah percepatannya?',
              options: [
                '0,33 m/s²',
                '3 m/s²',
                '8 m/s²',
                '48 m/s²',
              ],
              correctIndex: 1,
              explanation:
                'Berdasarkan ΣF = m · a, maka a = ΣF / m = 12 / 4 = 3 m/s².',
            },
            sandbox: {
              label: 'Gaya Total F (m = 5 kg)',
              unit: 'N',
              min: 1,
              max: 50,
              step: 1,
              defaultValue: 20,
              formulaLabel: 'ΣF = m · a  ⇒  a = F / m',
              mode: 'newton',
            },
          },
          {
            id: 'les-fis-2',
            title: 'Sesi 2: Usaha, Energi Kinetik & Kekekalan Energi',
            durationMinutes: 38,
            summary:
              'Menghubungkan perpindahan akibat gaya dengan perubahan energi kinetik dan energi potensial.',
            keyEquation: 'Ek = ½ m v²   ·   Ep = m g h',
            readingSections: [
              {
                heading: 'Konversi Energi Mekanik',
                body: 'Pada sistem konservatif tanpa gesekan berarti, jumlah energi potensial dan energi kinetik bersifat kekal.',
              },
            ],
            quiz: {
              id: 'q-fis-2',
              prompt: 'Jika kecepatan benda dijadikan dua kali lipat dengan massa tetap, energi kinetiknya menjadi:',
              options: [
                '2 kali semula',
                '4 kali semula',
                'Setengahnya',
                'Tetap sama',
              ],
              correctIndex: 1,
              explanation:
                'Karena Ek = ½ m v², kuadrat kecepatan (2² = 4) membuat energi kinetik menjadi 4 kali lipat.',
            },
          },
        ],
      },
      {
        id: 'mod-fis-2',
        title: '02. Momentum, Impuls & Gelombang',
        lessons: [
          {
            id: 'les-fis-3',
            title: 'Sesi 3: Cepat Rambat, Frekuensi & Panjang Gelombang',
            durationMinutes: 34,
            summary:
              'Mempelajari hubungan frekuensi, periode, panjang gelombang, dan cepat rambat gelombang.',
            keyEquation: 'v = λ · f = λ / T',
            readingSections: [
              {
                heading: 'Hubungan Frekuensi dan Panjang Gelombang',
                body: 'Pada medium dengan cepat rambat tetap, semakin besar frekuensi gelombang maka semakin pendek panjang gelombangnya.',
              },
            ],
            quiz: {
              id: 'q-fis-3',
              prompt: 'Gelombang memiliki panjang gelombang 2 m dan frekuensi 15 Hz. Berapakah cepat rambatnya?',
              options: [
                '7,5 m/s',
                '17 m/s',
                '30 m/s',
                '60 m/s',
              ],
              correctIndex: 2,
              explanation:
                'Menggunakan v = λ · f, diperoleh v = 2 m × 15 Hz = 30 m/s.',
            },
          },
        ],
      },
    ],
    exams: [
      {
        id: 'exam-fis-tes1',
        stage: 'tes-1',
        title: 'Tes 1 — Kinematika & Hukum Newton',
        subtitle: 'Uji pemahaman gaya, percepatan, dan hukum gerak dasar.',
        passingScore: 70,
        durationMinutes: 20,
        questions: [
          {
            id: 'fis-t1-q1',
            prompt: 'Ketika resultan gaya pada benda sama dengan nol, keadaan gerak benda adalah:',
            options: [
              'Selalu dipercepat beraturan',
              'Diam atau bergerak lurus beraturan (GLB)',
              'Selalu melingkar beraturan',
              'Massanya menjadi nol',
            ],
            correctIndex: 1,
            explanation:
              'Hukum I Newton menyatakan benda dengan ΣF = 0 tetap diam atau bergerak lurus beraturan.',
          },
          {
            id: 'fis-t1-q2',
            prompt: 'Gaya 20 N bekerja pada massa 5 kg. Percepatan yang timbul adalah:',
            options: [
              '0,25 m/s²',
              '4 m/s²',
              '25 m/s²',
              '100 m/s²',
            ],
            correctIndex: 1,
            explanation:
              'a = F / m = 20 / 5 = 4 m/s².',
          },
        ],
      },
      {
        id: 'exam-fis-tes2',
        stage: 'tes-2',
        title: 'Tes 2 — Usaha, Energi & Gelombang',
        subtitle: 'Evaluasi energi mekanik dan besaran gelombang.',
        passingScore: 75,
        durationMinutes: 25,
        questions: [
          {
            id: 'fis-t2-q1',
            prompt: 'Benda bermassa 2 kg bergerak dengan kelajuan 3 m/s. Berapa energi kinetiknya?',
            options: [
              '3 Joule',
              '6 Joule',
              '9 Joule',
              '18 Joule',
            ],
            correctIndex: 2,
            explanation:
              'Ek = ½ × 2 × 3² = 1 × 9 = 9 Joule.',
          },
          {
            id: 'fis-t2-q2',
            prompt: 'Periode gelombang berfrekuensi 50 Hz adalah:',
            options: [
              '0,02 sekon',
              '0,2 sekon',
              '5 sekon',
              '50 sekon',
            ],
            correctIndex: 0,
            explanation:
              'T = 1 / f = 1 / 50 = 0,02 sekon.',
          },
        ],
      },
      {
        id: 'exam-fis-final',
        stage: 'ujian-akhir',
        title: 'Ujian Akhir — Fisika Terapan',
        subtitle: 'Evaluasi menyeluruh dinamika gaya, energi, dan gelombang.',
        passingScore: 75,
        durationMinutes: 35,
        questions: [
          {
            id: 'fis-fin-q1',
            prompt: 'Energi potensial gravitasi benda bermassa 3 kg pada ketinggian 10 m (g = 10 m/s²) adalah:',
            options: [
              '30 Joule',
              '130 Joule',
              '300 Joule',
              '3.000 Joule',
            ],
            correctIndex: 2,
            explanation:
              'Ep = m · g · h = 3 × 10 × 10 = 300 Joule.',
          },
          {
            id: 'fis-fin-q2',
            prompt: 'Jika panjang gelombang bertambah sementara cepat rambat tetap, maka frekuensi akan:',
            options: [
              'Bertambah',
              'Berkurang',
              'Tetap sama',
              'Menjadi negatif',
            ],
            correctIndex: 1,
            explanation:
              'Karena f = v / λ, kenaikan λ saat v tetap membuat frekuensi f mengecil.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-kimia',
    slug: 'kimia-stoikiometri-kesetimbangan',
    title: 'Kelas Kimia Dasar & Analitik',
    subtitle: 'Struktur Atom, Stoikiometri, Larutan & Laju Reaksi',
    faculty: 'Laboratorium Kimia & Analisis Zat',
    location: 'Ruang Praktikum Kimia',
    discipline: 'Kimia',
    level: 'Dasar — Menengah',
    durationWeeks: 10,
    cohortSize: 22,
    prerequisites: 'Pemahaman dasar operasi pecahan, perbandingan, dan satuan massa.',
    outcomes: [
      'Menghitung jumlah mol, massa molar, dan perbandingan stoikiometri reaksi',
      'Menentukan konsentrasi larutan (molaritas) dan pengenceran zat',
      'Menganalisis faktor laju reaksi serta menyelesaikan Tes 1, Tes 2, dan Ujian Akhir',
    ],
    heroImage: IMAGES.courseDesign,
    previewFrames: [
      IMAGES.courseDesign,
      'https://images.pexels.com/photos/3735712/pexels-photo-3735712.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/39849842/pexels-photo-39849842.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7722957/pexels-photo-7722957.jpeg?auto=compress&cs=tinysrgb&w=1200',
      IMAGES.stacksCorridor,
      IMAGES.learningSpaces,
    ],
    overview:
      'Kelas Kimia lengkap dengan sesi materi stoikiometri, larutan, dan kinetika reaksi, dilengkapi Tes 1, Tes 2, dan Ujian Akhir.',
    instructor: {
      name: 'Apt. Ratna Kusuma, M.Si.',
      role: 'Pengampu Kimia Dasar & Stoikiometri',
      bio: 'Pengajar kimia kuantitatif dan analisis larutan dengan fokus pada ketelitian perhitungan mol.',
    },
    modules: [
      {
        id: 'mod-kim-1',
        title: '01. Konsep Mol & Stoikiometri Reaksi',
        lessons: [
          {
            id: 'les-kim-1',
            title: 'Sesi 1: Hubungan Mol, Massa Molar & Jumlah Partikel',
            durationMinutes: 35,
            summary:
              'Mengonversi massa zat menjadi mol menggunakan massa molar (Mr/Ar) dan menghubungkannya dengan jumlah partikel.',
            keyEquation: 'n = m / Mr   ·   N = n · L',
            readingSections: [
              {
                heading: 'Mol sebagai Penghubung Kuantitas Zat',
                body: 'Perbandingan koefisien pada persamaan reaksi yang sudah setara menunjukkan perbandingan jumlah mol zat yang bereaksi.',
              },
              {
                heading: 'Menyetarakan Persamaan Reaksi',
                body: 'Jumlah atom setiap unsur di ruas kiri dan kanan harus sama agar hukum kekekalan massa terpenuhi.',
              },
            ],
            quiz: {
              id: 'q-kim-1',
              prompt: 'Jika massa zat 18 gram dan massa molar (Mr) zat tersebut 18 g/mol, berapa jumlah molnya?',
              options: [
                '0,5 mol',
                '1,0 mol',
                '2,0 mol',
                '18,0 mol',
              ],
              correctIndex: 1,
              explanation:
                'n = m / Mr = 18 / 18 = 1,0 mol.',
            },
            sandbox: {
              label: 'Massa Zat (Mr = 18)',
              unit: 'gram',
              min: 1,
              max: 100,
              step: 1,
              defaultValue: 36,
              formulaLabel: 'n = m / Mr   ·   N = n · L',
              mode: 'mole',
            },
          },
          {
            id: 'les-kim-2',
            title: 'Sesi 2: Molaritas Larutan & Pengenceran',
            durationMinutes: 32,
            summary:
              'Menghitung molaritas larutan berdasarkan mol zat terlarut dan volume larutan serta rumus pengenceran.',
            keyEquation: 'M = n / V   ·   M₁ · V₁ = M₂ · V₂',
            readingSections: [
              {
                heading: 'Satuan Volume pada Molaritas',
                body: 'Pastikan volume larutan dinyatakan dalam liter (L) saat menghitung molaritas M dalam mol/L.',
              },
            ],
            quiz: {
              id: 'q-kim-2',
              prompt: 'Sebanyak 0,4 mol zat terlarut dilarutkan hingga volume larutan 2 liter. Molaritas larutannya adalah:',
              options: [
                '0,2 M',
                '0,8 M',
                '2,0 M',
                '5,0 M',
              ],
              correctIndex: 0,
              explanation:
                'M = n / V = 0,4 mol / 2 L = 0,2 M.',
            },
          },
        ],
      },
      {
        id: 'mod-kim-2',
        title: '02. Laju Reaksi & Kesetimbangan Kimia',
        lessons: [
          {
            id: 'les-kim-3',
            title: 'Sesi 3: Faktor-Faktor yang Mempengaruhi Laju Reaksi',
            durationMinutes: 30,
            summary:
              'Membahas pengaruh luas permukaan, konsentrasi, suhu, dan katalis terhadap laju reaksi kimia.',
            keyEquation: 'v = −Δ[Pereaksi]/Δt = +Δ[Produk]/Δt',
            readingSections: [
              {
                heading: 'Tumbukan Efektif dan Energi Aktivasi',
                body: 'Kenaikan suhu meningkatkan energi kinetik partikel sehingga lebih banyak tumbukan melampaui energi aktivasi.',
              },
            ],
            quiz: {
              id: 'q-kim-3',
              prompt: 'Penambahan katalis pada reaksi kimia bekerja dengan cara:',
              options: [
                'Menaikkan energi aktivasi secara drastis',
                'Menyediakan jalur reaksi dengan energi aktivasi lebih rendah',
                'Mengubah nilai tetapan kesetimbangan mutlak zat',
                'Menghabiskan pereaksi tanpa sisa',
              ],
              correctIndex: 1,
              explanation:
                'Katalis mempercepat reaksi dengan menurunkan energi aktivasi melalui jalur alternatif tanpa ikut habis bereaksi.',
            },
          },
        ],
      },
    ],
    exams: [
      {
        id: 'exam-kim-tes1',
        stage: 'tes-1',
        title: 'Tes 1 — Mol & Stoikiometri',
        subtitle: 'Evaluasi perhitungan mol, massa molar, dan perbandingan reaksi.',
        passingScore: 70,
        durationMinutes: 20,
        questions: [
          {
            id: 'kim-t1-q1',
            prompt: 'Massa 2 mol zat dengan Mr = 44 g/mol adalah:',
            options: [
              '22 gram',
              '44 gram',
              '88 gram',
              '132 gram',
            ],
            correctIndex: 2,
            explanation:
              'm = n × Mr = 2 × 44 = 88 gram.',
          },
          {
            id: 'kim-t1-q2',
            prompt: 'Pada reaksi setara 2H₂ + O₂ → 2H₂O, perbandingan mol H₂ terhadap O₂ yang bereaksi adalah:',
            options: [
              '1 : 2',
              '2 : 1',
              '2 : 2',
              '1 : 1',
            ],
            correctIndex: 1,
            explanation:
              'Perbandingan koefisien H₂ : O₂ adalah 2 : 1.',
          },
        ],
      },
      {
        id: 'exam-kim-tes2',
        stage: 'tes-2',
        title: 'Tes 2 — Konsentrasi & Pengenceran',
        subtitle: 'Evaluasi molaritas dan pengenceran larutan.',
        passingScore: 75,
        durationMinutes: 25,
        questions: [
          {
            id: 'kim-t2-q1',
            prompt: 'Larutan 100 mL dengan konsentrasi 1,0 M diencerkan menjadi 500 mL. Konsentrasi akhirnya adalah:',
            options: [
              '0,2 M',
              '0,5 M',
              '2,0 M',
              '5,0 M',
            ],
            correctIndex: 0,
            explanation:
              'M₂ = (M₁ · V₁) / V₂ = (1,0 × 100) / 500 = 0,2 M.',
          },
          {
            id: 'kim-t2-q2',
            prompt: 'Jumlah mol dalam 250 mL larutan 0,4 M adalah:',
            options: [
              '0,01 mol',
              '0,10 mol',
              '1,00 mol',
              '10,0 mol',
            ],
            correctIndex: 1,
            explanation:
              'n = M × V(L) = 0,4 × 0,25 = 0,10 mol.',
          },
        ],
      },
      {
        id: 'exam-kim-final',
        stage: 'ujian-akhir',
        title: 'Ujian Akhir — Kimia Dasar & Analitik',
        subtitle: 'Ujian akhir stoikiometri, larutan, dan kinetika reaksi.',
        passingScore: 75,
        durationMinutes: 35,
        questions: [
          {
            id: 'kim-fin-q1',
            prompt: 'Mengapa serbuk zat bereaksi lebih cepat daripada bongkahan zat yang sama massanya?',
            options: [
              'Massa jenisnya berubah menjadi nol',
              'Luas permukaan sentuh lebih besar sehingga tumbukan lebih sering',
              'Suhu ruangan otomatis naik 100°C',
              'Koefisien reaksi berubah menjadi 1',
            ],
            correctIndex: 1,
            explanation:
              'Luas permukaan yang lebih besar memperluas bidang kontak antar-partikel pereaksi.',
          },
          {
            id: 'kim-fin-q2',
            prompt: 'Kenaikan suhu umumnya mempercepat laju reaksi karena:',
            options: [
              'Menurunkan jumlah partikel',
              'Meningkatkan energi kinetik rata-rata partikel',
              'Menghilangkan kebutuhan energi aktivasi',
              'Menghentikan tumbukan antar-molekul',
            ],
            correctIndex: 1,
            explanation:
              'Suhu yang lebih tinggi meningkatkan energi kinetik sehingga fraksi tumbukan efektif bertambah.',
          },
        ],
      },
    ],
  },
  {
    id: 'course-matematika',
    slug: 'matematika-aljabar-kalkulus',
    title: 'Kelas Matematika Terapan',
    subtitle: 'Fungsi, Aljabar Linear, Turunan & Optimasi',
    faculty: 'Studio Matematika & Analisis Kuantitatif',
    location: 'Ruang Seminar Matematika',
    discipline: 'Matematika',
    level: 'Dasar — Lanjutan',
    durationWeeks: 10,
    cohortSize: 24,
    prerequisites: 'Pemahaman dasar operasi bilangan real, persamaan linear, dan grafik koordinat.',
    outcomes: [
      'Menyelesaikan sistem persamaan linear, matriks, dan transformasi vektor',
      'Menghitung limit, turunan fungsi, dan titik optimum sederhana',
      'Menyelesaikan Tes 1, Tes 2, dan Ujian Akhir dengan ketelitian langkah',
    ],
    heroImage: IMAGES.courseMath,
    previewFrames: [
      IMAGES.courseMath,
      IMAGES.lectureExterior,
      'https://images.pexels.com/photos/6238050/pexels-photo-6238050.jpeg?auto=compress&cs=tinysrgb&w=1200',
      IMAGES.bookBrowsing,
      IMAGES.brickLibrary,
      IMAGES.learningSpaces,
    ],
    overview:
      'Kelas Matematika lengkap dengan sesi materi aljabar dan kalkulus, simulasi interaktif, Tes 1, Tes 2, dan Ujian Akhir.',
    instructor: {
      name: 'Drs. Ahmad Fauzi, M.Pd.',
      role: 'Pengampu Aljabar & Kalkulus Terapan',
      bio: 'Pengajar matematika terapan yang menekankan pemahaman konsep dan langkah penyelesaian sistematis.',
    },
    modules: [
      {
        id: 'mod-mat-1',
        title: '01. Fungsi, Persamaan & Matriks Dasar',
        lessons: [
          {
            id: 'les-mat-1',
            title: 'Sesi 1: Fungsi Linear, Kuadrat & Determinan Matriks',
            durationMinutes: 35,
            summary:
              'Memahami pemetaan fungsi, akar persamaan kuadrat, serta determinan matriks persegi orde 2×2.',
            keyEquation: 'det([[a, b], [c, d]]) = a·d − b·c',
            readingSections: [
              {
                heading: 'Determinan Matriks 2×2',
                body: 'Untuk matriks berordo 2×2, determinan dihitung dari perkalian diagonal utama dikurangi diagonal sekunder.',
              },
            ],
            quiz: {
              id: 'q-mat-1',
              prompt: 'Berapakah nilai determinan matriks [[3, 2], [1, 4]]?',
              options: [
                '6',
                '10',
                '12',
                '14',
              ],
              correctIndex: 1,
              explanation:
                'Determinan = (3 × 4) − (2 × 1) = 12 − 2 = 10.',
            },
            sandbox: {
              label: 'Koefisien a pada y = a·x²',
              unit: 'a',
              min: -3,
              max: 3,
              step: 0.25,
              defaultValue: 1,
              formulaLabel: 'Parabola: y = a·x² (a>0 terbuka ke atas)',
              mode: 'function',
            },
          },
        ],
      },
      {
        id: 'mod-mat-2',
        title: '02. Turunan Fungsi & Optimasi',
        lessons: [
          {
            id: 'les-mat-2',
            title: 'Sesi 2: Aturan Pangkat Turunan & Laju Perubahan',
            durationMinutes: 38,
            summary:
              'Menghitung turunan fungsi pangkat dan memahami makna turunan sebagai gradien garis singgung / laju perubahan.',
            keyEquation: 'd/dx (a · xⁿ) = a · n · xⁿ⁻¹',
            readingSections: [
              {
                heading: 'Turunan sebagai Laju Perubahan',
                body: 'Turunan pertama menunjukkan bagaimana nilai fungsi berubah terhadap perubahan kecil variabel bebasnya.',
              },
            ],
            quiz: {
              id: 'q-mat-2',
              prompt: 'Turunan pertama dari f(x) = 3x² + 5x − 2 adalah:',
              options: [
                '6x + 5',
                '3x + 5',
                '6x² + 5',
                '9x − 2',
              ],
              correctIndex: 0,
              explanation:
                'Turunan dari 3x² adalah 6x, turunan dari 5x adalah 5, dan turunan konstanta −2 adalah 0.',
            },
            sandbox: {
              label: 'Titik x pada f(x) = x²/2',
              unit: 'x',
              min: -3,
              max: 3,
              step: 0.25,
              defaultValue: 1,
              formulaLabel: 'Kemiringan garis singgung: f′(x) = x',
              mode: 'derivative',
            },
          },
        ],
      },
    ],
    exams: [
      {
        id: 'exam-mat-tes1',
        stage: 'tes-1',
        title: 'Tes 1 — Fungsi & Matriks',
        subtitle: 'Evaluasi awal fungsi aljabar dan determinan matriks.',
        passingScore: 70,
        durationMinutes: 20,
        questions: [
          {
            id: 'mat-t1-q1',
            prompt: 'Jika f(x) = 2x + 7, maka nilai f(4) adalah:',
            options: [
              '11',
              '15',
              '18',
              '25',
            ],
            correctIndex: 1,
            explanation:
              'f(4) = 2(4) + 7 = 8 + 7 = 15.',
          },
          {
            id: 'mat-t1-q2',
            prompt: 'Determinan matriks [[5, 3], [2, 2]] adalah:',
            options: [
              '4',
              '6',
              '10',
              '16',
            ],
            correctIndex: 0,
            explanation:
              '(5 × 2) − (3 × 2) = 10 − 6 = 4.',
          },
        ],
      },
      {
        id: 'exam-mat-tes2',
        stage: 'tes-2',
        title: 'Tes 2 — Turunan & Laju Perubahan',
        subtitle: 'Evaluasi tengah modul untuk aturan turunan fungsi.',
        passingScore: 75,
        durationMinutes: 25,
        questions: [
          {
            id: 'mat-t2-q1',
            prompt: 'Turunan dari g(x) = 4x³ adalah:',
            options: [
              '4x²',
              '12x²',
              '12x³',
              '7x²',
            ],
            correctIndex: 1,
            explanation:
              'g′(x) = 4 × 3 × x^(3−1) = 12x².',
          },
          {
            id: 'mat-t2-q2',
            prompt: 'Jika h(x) = 7x − 9, gradien garis singgungnya di setiap titik adalah:',
            options: [
              '−9',
              '−2',
              '7',
              '16',
            ],
            correctIndex: 2,
            explanation:
              'Turunan h(x) = 7x − 9 adalah konstanta 7.',
          },
        ],
      },
      {
        id: 'exam-mat-final',
        stage: 'ujian-akhir',
        title: 'Ujian Akhir — Matematika Terapan',
        subtitle: 'Evaluasi menyeluruh aljabar, matriks, dan kalkulus dasar.',
        passingScore: 75,
        durationMinutes: 35,
        questions: [
          {
            id: 'mat-fin-q1',
            prompt: 'Nilai x yang memenuhi persamaan 3x − 6 = 12 adalah:',
            options: [
              '2',
              '4',
              '6',
              '18',
            ],
            correctIndex: 2,
            explanation:
              '3x = 18 ⇒ x = 6.',
          },
          {
            id: 'mat-fin-q2',
            prompt: 'Turunan kedua dari f(x) = x³ adalah:',
            options: [
              '3x²',
              '6x',
              '6x²',
              '3x',
            ],
            correctIndex: 1,
            explanation:
              'Turunan pertama f′(x) = 3x², lalu turunan keduanya f″(x) = 6x.',
          },
        ],
      },
    ],
  },
];

interface CourseExtraShape {
  appendLessons: Record<string, Lesson[]>;
  newModules: CourseModule[];
  examQuestions: Record<ExamStage, QuizQuestion[]>;
  glossary: KeyTerm[];
  project: CourseProject;
}

function mergeExtra(course: Course, extra: CourseExtraShape): Course {
  return {
    ...course,
    modules: [
      ...course.modules.map((m) => ({
        ...m,
        lessons: [
          ...m.lessons.map((l) => ({ ...l, ...(LEGACY_ENRICHMENT[l.id] ?? {}) })),
          ...(extra.appendLessons[m.id] ?? []),
        ],
      })),
      ...extra.newModules,
    ],
    exams: (course.exams ?? []).map((e) => ({
      ...e,
      questions: [...e.questions, ...(extra.examQuestions[e.stage] ?? [])],
    })),
    glossary: extra.glossary,
    project: extra.project,
  };
}

const EXTRAS: Record<string, CourseExtraShape> = {
  'course-it': IT_EXTRA,
  'course-fisika': FISIKA_EXTRA,
  'course-kimia': KIMIA_EXTRA,
  'course-matematika': MATEMATIKA_EXTRA,
};

export const COURSES: Course[] = BASE_COURSES.map((c) =>
  EXTRAS[c.id] ? mergeExtra(c, EXTRAS[c.id]) : c
);

export const DISCIPLINE_PILLARS: DisciplinePillar[] = [
  {
    index: '01',
    title: 'Kelas IT & Sistem',
    description:
      'Materi algoritma, basis data, dan alur aplikasi lengkap dengan Tes 1, Tes 2, dan Ujian Akhir.',
    tags: ['Materi IT', 'Tes 1 & Tes 2', 'Ujian Akhir'],
    ctaLabel: 'Buka kelas IT',
    image: IMAGES.courseAi,
    targetDiscipline: 'IT',
  },
  {
    index: '02',
    title: 'Kelas Fisika Terapan',
    description:
      'Sesi hukum gerak, energi, dan gelombang beserta evaluasi Tes 1, Tes 2, dan Ujian Akhir.',
    tags: ['Mekanika & Energi', 'Tes 1 & Tes 2', 'Ujian Akhir'],
    ctaLabel: 'Buka kelas Fisika',
    image: IMAGES.teachingLab,
    targetDiscipline: 'Fisika',
  },
  {
    index: '03',
    title: 'Kelas Kimia Dasar',
    description:
      'Pembahasan mol, stoikiometri, larutan, dan laju reaksi dengan Tes 1, Tes 2, serta Ujian Akhir.',
    tags: ['Mol & Larutan', 'Tes 1 & Tes 2', 'Ujian Akhir'],
    ctaLabel: 'Buka kelas Kimia',
    image: IMAGES.courseDesign,
    targetDiscipline: 'Kimia',
  },
  {
    index: '04',
    title: 'Kelas Matematika Terapan',
    description:
      'Materi fungsi, matriks, dan turunan lengkap dengan simulasi, Tes 1, Tes 2, dan Ujian Akhir.',
    tags: ['Aljabar & Kalkulus', 'Tes 1 & Tes 2', 'Ujian Akhir'],
    ctaLabel: 'Buka kelas Matematika',
    image: IMAGES.courseMath,
    targetDiscipline: 'Matematika',
  },
];

export const SCHOLAR_STORIES: ScholarStory[] = [
  {
    id: 'story-1',
    location: 'Jakarta Timur',
    quote:
      '“Struktur sesi materi per kelas lalu lanjut ke Tes 1, Tes 2, dan Ujian Akhir bikin target belajar jauh lebih terukur.”',
    author: 'Raka P.',
    role: 'Peserta Jalur IT & Matematika',
    rating: 5,
    image: IMAGES.collabLibrary,
  },
  {
    id: 'story-2',
    location: 'Jakarta Selatan',
    quote:
      '“Penjelasan soal dan rumus utama langsung muncul setelah menjawab sehingga kesalahan konsep cepat ketahuan.”',
    author: 'Nadia K.',
    role: 'Peserta Jalur Fisika & Kimia',
    rating: 5,
    image: IMAGES.seminarGroup,
  },
  {
    id: 'story-3',
    location: 'Bekasi',
    quote:
      '“Bisa pindah antar sesi materi, latihan soal, dan ujian di satu halaman classroom tanpa kehilangan progres.”',
    author: 'Dimas A.',
    role: 'Peserta Kelas IT & Sistem',
    rating: 5,
    image: IMAGES.atriumOverhead,
  },
  {
    id: 'story-4',
    location: 'Depok',
    quote:
      '“Tampilan tenang dan bahasa Indonesia yang konsisten membuat fokus belajar tidak terganggu.”',
    author: 'Siti R.',
    role: 'Peserta Kelas Kimia & Matematika',
    rating: 5,
    image: IMAGES.stacksCorridor,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Bagaimana alur belajar di setiap kelas (IT, Fisika, Kimia, Matematika)?',
    answer:
      'Setiap kelas memiliki sesi materi pembelajaran beserta rumus utama dan latihan pemahaman, lalu dilengkapi Tes 1, Tes 2, dan Ujian Akhir di bagian evaluasi kelas.',
  },
  {
    id: 'faq-2',
    question: 'Apakah hasil Tes 1, Tes 2, dan Ujian Akhir langsung terlihat?',
    answer:
      'Ya. Setelah memilih jawaban dan menekan tombol periksa/submit ujian, skor persentase, status kelulusan KKM, dan pembahasan tiap soal langsung tampil.',
  },
  {
    id: 'faq-3',
    question: 'Apakah progres materi dan ujian tersimpan otomatis?',
    answer:
      'Ya. Kamu dapat menandai materi selesai maupun menyelesaikan Tes 1, Tes 2, dan Ujian Akhir, dan progresnya tersimpan otomatis di browser.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-1',
    slug: 'strategi-mengerjakan-tes-dan-ujian-bertahap',
    date: '8 Desember 2026',
    readTime: '5 menit baca',
    category: 'Metode Belajar',
    title: 'Strategi Belajar Bertahap: Sesi Materi ke Tes 1, Tes 2 & Ujian Akhir',
    excerpt:
      'Cara membagi waktu antara membaca konsep, menguji pemahaman lewat Tes 1 & Tes 2, serta menuntaskan Ujian Akhir.',
    body: [
      'Membagi pembelajaran menjadi sesi materi singkat yang diikuti Tes 1, Tes 2, dan Ujian Akhir membantu memastikan konsep benar-benar dipahami sebelum lanjut ke topik berikutnya.',
      'Gunakan Tes 1 sebagai pemetaan awal untuk melihat bagian rumus atau logika yang masih ragu, lalu manfaatkan Tes 2 untuk menguji ketelitian pada variasi soal yang lebih kompleks.',
      'Jika ada jawaban yang belum tepat saat Tes 1 atau Tes 2, baca kembali penjelasan singkatnya lalu ulangi bagian materi terkait sebelum masuk ke Ujian Akhir.',
    ],
    image: IMAGES.bookBrowsing,
  },
  {
    id: 'art-2',
    slug: 'pendekatan-lintas-bidang-it-fisika-kimia-matematika',
    date: '5 Desember 2026',
    readTime: '6 menit baca',
    category: 'Analisis & Data',
    title: 'Menghubungkan Logika Matematika, Fisika, Kimia & Komputasi IT',
    excerpt:
      'Bagaimana pola hubungan variabel, perbandingan rasio, dan pemodelan sistem saling menguatkan di empat bidang inti.',
    body: [
      'Matematika menyediakan bahasa fungsi, matriks, dan laju perubahan; Fisika dan Kimia menerapkannya pada gerak, energi, stoikiometri, dan reaksi; sementara IT mewujudkannya dalam algoritma dan sistem.',
      'Saat menganalisis kompleksitas algoritma di kelas IT atau laju reaksi di kelas Kimia, pola berpikirnya sama: mengidentifikasi variabel bebas, mengamati perubahan keluaran, dan memverifikasi batas validitasnya.',
      'Dengan mempelajari keempatnya dalam satu platform terstruktur, pemahaman konsep menjadi lebih utuh dan aplikatif.',
    ],
    image: IMAGES.brickCourtyard,
  },
  {
    id: 'art-3',
    slug: 'menyusun-sop-pembelajaran-dan-standar-kkm-tim',
    date: '2 Desember 2026',
    readTime: '5 menit baca',
    category: 'Riset & SOP',
    title: 'Menyusun SOP Pembelajaran & Standar Kelulusan KKM untuk Tim',
    excerpt:
      'Panduan menetapkan urutan modul wajib, ambang batas nilai evaluasi, dan pencatatan progres kompetensi secara konsisten.',
    body: [
      'Standar Operasional Prosedur (SOP) belajar yang efektif dimulai dari pemetaan prasyarat dasar sebelum peserta masuk ke modul inti.',
      'Tetapkan target penyelesaian per tahap: menuntaskan seluruh sesi bacaan dan latihan mandiri terlebih dahulu, lalu membuka Tes 1 dan Tes 2 sebagai syarat menuju Ujian Akhir.',
      'Dengan tolok ukur KKM yang jelas dan rekaman skor otomatis, koordinator unit maupun peserta mandiri dapat melihat kesiapan kompetensi secara objektif.',
    ],
    image: IMAGES.courseAi,
  },
  {
    id: 'art-4',
    slug: 'memaksimalkan-simulasi-lab-interaktif-sebelum-evaluasi',
    date: '28 November 2026',
    readTime: '4 menit baca',
    category: 'Metode Belajar',
    title: 'Memaksimalkan Simulasi Lab Interaktif Sebelum Mengerjakan Evaluasi',
    excerpt:
      'Langkah menguji perubahan parameter pada simulasi fisika, kimia, algoritma, dan kalkulus agar rumus lebih mudah diingat.',
    body: [
      'Menghafal rumus tanpa melihat perubahan perilaku grafiknya sering membuat peserta kesulitan ketika bentuk soal sedikit dimodifikasi.',
      'Pada setiap sesi yang dilengkapi laboratorium interaktif, coba ubah nilai parameter dari batas minimum ke maksimum sambil memperhatikan bagaimana kurva atau keluaran sistem bergeser.',
      'Catat hubungan sebab-akibat tersebut di kolom catatan sesi agar saat menghadapi soal analisis di Tes 2 maupun Ujian Akhir, intuisi perhitungannya sudah terbentuk.',
    ],
    image: IMAGES.teachingLab,
  },
  {
    id: 'art-5',
    slug: 'membaca-pola-kesalahan-soal-dan-evaluasi-mandiri',
    date: '24 November 2026',
    readTime: '5 menit baca',
    category: 'Analisis & Data',
    title: 'Membaca Pola Kesalahan Soal: Cara Mengulas Pembahasan Secara Efektif',
    excerpt:
      'Membedakan kesalahan konsep dasar, salah konversi satuan, dan ketidaktelitian membaca syarat soal dari hasil koreksi.',
    body: [
      'Skor evaluasi bukan sekadar angka kelulusan, melainkan data diagnostik untuk menemukan celah pemahaman yang paling sering berulang.',
      'Kelompokkan soal yang keliru menjadi tiga kategori: belum paham konsep inti, keliru dalam langkah penurunan atau satuan, atau kurang teliti membaca batasan soal.',
      'Fokus mengulang materi pada jenis kesalahan yang paling dominan jauh lebih hemat waktu dibandingkan mengulang seluruh bab dari awal secara acak.',
    ],
    image: IMAGES.courseMath,
  },
  {
    id: 'art-6',
    slug: 'dokumentasi-catatan-teknis-glosarium-dan-proyek-akhir',
    date: '20 November 2026',
    readTime: '6 menit baca',
    category: 'Riset & SOP',
    title: 'Dokumentasi Catatan Teknis, Glosarium Rumus & Proyek Akhir Kelas',
    excerpt:
      'Cara merangkum istilah kunci, cuplikan kode, dan rubrik proyek akhir menjadi portofolio belajar yang rapi dan terverifikasi.',
    body: [
      'Setiap kelas di MATHESIS dilengkapi glosarium istilah inti, contoh terpandu langkah demi langkah, serta proyek akhir berbasis rubrik penilaian.',
      'Biasakan merangkum definisi penting dan potongan kode atau persamaan utama dengan bahasa sendiri segera setelah menyelesaikan satu modul.',
      'Saat menyusun proyek akhir, gunakan daftar periksa rubrik sebagai acuan struktur dokumen agar hasil kerja memenuhi seluruh kriteria sebelum penerbitan sertifikat.',
    ],
    image: IMAGES.courseDesign,
  },
];

export const LEARNING_SPACES: LearningSpaceItem[] = [
  {
    id: 'space-it',
    title: 'Laboratorium Komputasi & Sistem IT',
    campus: 'Kampus Utama — Blok Sains & Teknologi',
    discipline: 'IT',
    capacity: '24 Peserta',
    description:
      'Ruang latihan algoritma, basis data, dan pengujian alur sistem dengan sesi evaluasi terstruktur.',
    image: IMAGES.courseAi,
  },
  {
    id: 'space-fisika',
    title: 'Ruang Praktikum Fisika & Dinamika',
    campus: 'Kampus Utama — Blok Sains & Teknologi',
    discipline: 'Fisika',
    capacity: '22 Peserta',
    description:
      'Area pembahasan gaya, energi, dan gelombang dengan visualisasi parameter serta evaluasi bertahap.',
    image: IMAGES.teachingLab,
  },
  {
    id: 'space-kimia',
    title: 'Laboratorium Kimia & Analisis Zat',
    campus: 'Kampus Utama — Blok Sains & Teknologi',
    discipline: 'Kimia',
    capacity: '22 Peserta',
    description:
      'Ruang pembelajaran stoikiometri, konsentrasi larutan, dan kinetika reaksi beserta Tes 1, Tes 2, dan Ujian Akhir.',
    image: IMAGES.courseDesign,
  },
  {
    id: 'space-matematika',
    title: 'Studio Matematika & Analisis Kuantitatif',
    campus: 'Kampus Utama — Blok Sains & Teknologi',
    discipline: 'Matematika',
    capacity: '24 Peserta',
    description:
      'Ruang diskusi fungsi, matriks, dan turunan dengan latihan soal dan evaluasi bertahap.',
    image: IMAGES.courseMath,
  },
];

export const PARTNER_ACADEMIES = [
  'LAB IT & SISTEM',
  'LAB FISIKA TERAPAN',
  'LAB KIMIA ANALITIK',
  'STUDIO MATEMATIKA',
  'EVALUASI KKM TERPADU',
  'MODUL & UJIAN MANDIRI',
];

export const HERO_SHOWCASE_CATEGORIES: ShowcaseCategoryItem[] = [
  {
    id: 'cat-bootcamp',
    tag: 'Kohort Terjadwal · Mentoring Langsung',
    title: 'Bootcamp Intensif',
    subtitle:
      'Program akselerasi terstruktur dengan pendampingan mentor, studi kasus tim, dan target ketuntasan mingguan.',
    badgeText: 'Kohort Aktif',
    targetPath: '/courses',
    heroImage:
      'https://images.pexels.com/photos/7710076/pexels-photo-7710076.jpeg?auto=compress&cs=tinysrgb&w=1400',
    previewFrames: [
      'https://images.pexels.com/photos/7710076/pexels-photo-7710076.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/12899153/pexels-photo-12899153.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7988079/pexels-photo-7988079.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7988116/pexels-photo-7988116.jpeg?auto=compress&cs=tinysrgb&w=1200',
      IMAGES.studyStudents,
      IMAGES.seminarGroup,
    ],
  },
  {
    id: 'cat-learning',
    tag: 'Belajar Mandiri · Modul Bertahap',
    title: 'Self-Paced Learning',
    subtitle:
      'Akses penuh sesi materi, ringkasan rumus utama, dan catatan pribadi yang fleksibel dipelajari kapan saja.',
    badgeText: '4 Jalur Utama',
    targetPath: '/courses',
    heroImage:
      'https://images.pexels.com/photos/33936499/pexels-photo-33936499.jpeg?auto=compress&cs=tinysrgb&w=1400',
    previewFrames: [
      'https://images.pexels.com/photos/33936499/pexels-photo-33936499.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8199654/pexels-photo-8199654.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/6549598/pexels-photo-6549598.jpeg?auto=compress&cs=tinysrgb&w=1200',
      IMAGES.bookBrowsing,
      IMAGES.courseLogic,
      IMAGES.brickLibrary,
    ],
  },
  {
    id: 'cat-lab',
    tag: 'Eksperimen · Parameter Interaktif',
    title: 'Lab & Simulasi Praktik',
    subtitle:
      'Uji langsung variabel algoritma, mekanika fisika, stoikiometri kimia, dan kalkulus pada studio interaktif.',
    badgeText: 'Studio Interaktif',
    targetPath: '/gallery',
    heroImage:
      'https://images.pexels.com/photos/29494931/pexels-photo-29494931.jpeg?auto=compress&cs=tinysrgb&w=1400',
    previewFrames: [
      'https://images.pexels.com/photos/29494931/pexels-photo-29494931.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/132700/pexels-photo-132700.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3735712/pexels-photo-3735712.jpeg?auto=compress&cs=tinysrgb&w=1200',
      IMAGES.teachingLab,
      IMAGES.courseDesign,
      IMAGES.courseMath,
    ],
  },
  {
    id: 'cat-evaluation',
    tag: 'Tes 1 · Tes 2 · Ujian Akhir KKM',
    title: 'Evaluasi & Sertifikasi',
    subtitle:
      'Penilaian bertahap dengan koreksi otomatis, pembahasan lengkap, dan standar kelulusan kompetensi terukur.',
    badgeText: 'Standar KKM',
    targetPath: '/courses',
    heroImage:
      'https://images.pexels.com/photos/7856678/pexels-photo-7856678.jpeg?auto=compress&cs=tinysrgb&w=1400',
    previewFrames: [
      'https://images.pexels.com/photos/7856678/pexels-photo-7856678.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/12899156/pexels-photo-12899156.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/36706460/pexels-photo-36706460.jpeg?auto=compress&cs=tinysrgb&w=1200',
      IMAGES.lectureHall,
      IMAGES.nightArchive,
      IMAGES.courseAi,
    ],
  },
];