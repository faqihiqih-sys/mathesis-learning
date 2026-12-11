import type { Lesson } from '../../types/lms';

/** Pengayaan untuk sesi bawaan awal agar setara dengan sesi-sesi baru. */
export const LEGACY_ENRICHMENT: Record<string, Partial<Lesson>> = {
  'les-it-1': {
    objectives: [
      'Menjelaskan arti notasi Big-O dan mengapa pertumbuhan lebih penting daripada waktu absolut',
      'Menentukan kompleksitas pencarian biner dan perulangan bersarang',
      'Menghitung jumlah langkah maksimum pencarian biner untuk n tertentu',
    ],
    keyTerms: [
      { term: 'Notasi Big-O', definition: 'Batas atas laju pertumbuhan jumlah operasi algoritma terhadap ukuran input.' },
      { term: 'Pencarian biner', definition: 'Pencarian pada data terurut dengan membagi ruang pencarian menjadi dua di setiap langkah.' },
      { term: 'Rekurensi', definition: 'Persamaan yang menyatakan biaya suatu masalah lewat biaya sub-masalah yang lebih kecil.' },
    ],
    workedExample: {
      title: 'Langkah maksimum pencarian biner',
      problem: 'Sebuah array terurut berisi 1.000.000 elemen. Berapa langkah perbandingan maksimum pencarian biner?',
      steps: [
        'Setiap langkah membelah ruang pencarian menjadi setengah, sehingga kita cari k terkecil dengan 2ᵏ ≥ 1.000.000.',
        'Karena 2¹⁰ = 1.024 dan 2²⁰ = 1.048.576, maka k = 20 sudah mencukupi.',
        'Langkah maksimum = ⌈log₂ 1.000.000⌉ = 20.',
      ],
      answer: 'Maksimum 20 langkah — bandingkan dengan pencarian linear yang bisa mencapai 1.000.000 langkah.',
    },
    practice: [
      {
        id: 'q-it-1-p1',
        prompt: 'Algoritma dengan dua perulangan bersarang masing-masing berjalan n kali memiliki kompleksitas…',
        options: ['O(n)', 'O(log n)', 'O(n²)', 'O(2ⁿ)'],
        correctIndex: 2,
        explanation: 'n kali n iterasi menghasilkan n² operasi, sehingga O(n²).',
      },
      {
        id: 'q-it-1-p2',
        prompt: 'Syarat utama agar pencarian biner dapat digunakan adalah…',
        options: ['Data berupa bilangan genap', 'Data sudah terurut', 'Data berjumlah pangkat dua', 'Data tidak memiliki duplikat'],
        correctIndex: 1,
        explanation: 'Pembagian ruang pencarian hanya valid bila data terurut, sehingga elemen tengah menentukan arah pencarian.',
      },
    ],
  },
  'les-it-2': {
    objectives: [
      'Membedakan kunci primer, kunci asing, dan indeks',
      'Menjelaskan tujuan normalisasi dan dampaknya pada konsistensi data',
      'Menguraikan empat sifat ACID pada transaksi',
    ],
    keyTerms: [
      { term: 'Normalisasi', definition: 'Penataan tabel untuk mengurangi data berulang dan anomali pembaruan.' },
      { term: 'Foreign key', definition: 'Kolom yang merujuk kunci primer tabel lain untuk menjaga integritas relasi.' },
      { term: 'Rollback', definition: 'Pembatalan seluruh perubahan dalam transaksi ketika salah satu langkah gagal.' },
    ],
    workedExample: {
      title: 'Transaksi pemesanan',
      problem: 'Pesanan mengurangi stok 5 unit lalu mencatat riwayat. Pencatatan riwayat gagal. Apa yang harus terjadi?',
      steps: [
        'Kedua langkah dibungkus dalam satu transaksi (BEGIN … COMMIT).',
        'Langkah kedua gagal, sehingga COMMIT tidak pernah dijalankan.',
        'Sistem menjalankan ROLLBACK; stok kembali ke nilai semula.',
      ],
      answer: 'Stok tidak berubah — itulah sifat Atomicity: semua berhasil atau tidak sama sekali.',
    },
    practice: [
      {
        id: 'q-it-2-p1',
        prompt: 'Manfaat utama indeks pada kolom yang sering dicari adalah…',
        options: ['Menghemat ruang disk', 'Mempercepat pencarian tanpa memindai seluruh tabel', 'Mencegah duplikasi baris', 'Mengenkripsi data'],
        correctIndex: 1,
        explanation: 'Indeks bekerja seperti daftar isi buku sehingga baris ditemukan tanpa full table scan.',
      },
      {
        id: 'q-it-2-p2',
        prompt: 'Sifat ACID yang menjamin data yang sudah di-commit tetap ada meski server mati adalah…',
        options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
        correctIndex: 3,
        explanation: 'Durability memastikan hasil commit tersimpan permanen, misalnya lewat write-ahead log.',
      },
    ],
  },
  'les-it-3': {
    objectives: [
      'Menjelaskan siklus request–response HTTP',
      'Mengelompokkan kode status 2xx, 4xx, dan 5xx',
      'Menerapkan validasi input di sisi server',
    ],
    keyTerms: [
      { term: 'Status code', definition: 'Angka tiga digit pada respons HTTP yang menyatakan hasil pemrosesan permintaan.' },
      { term: 'Validasi input', definition: 'Pemeriksaan format dan batas data masuk sebelum diproses atau disimpan.' },
      { term: 'Idempoten', definition: 'Sifat operasi yang hasil akhirnya sama meski dijalankan berulang kali.' },
    ],
    workedExample: {
      title: 'Memilih status code',
      problem: 'Klien mengirim POST /users tanpa kolom email. Status code apa yang tepat, dan bagaimana isi responsnya?',
      steps: [
        'Kesalahan berasal dari data klien, sehingga kelompok 4xx.',
        'Format data tidak valid → 400 Bad Request (atau 422 bila skema divalidasi ketat).',
        'Kembalikan pesan yang spesifik, misalnya {"error":"email wajib diisi"}.',
      ],
      answer: '400 Bad Request dengan pesan kesalahan yang menunjuk kolom bermasalah.',
    },
    code: {
      language: 'http',
      title: 'permintaan-dan-respons.http',
      code: 'POST /users HTTP/1.1\nContent-Type: application/json\n\n{"nama": "Sari"}\n\nHTTP/1.1 400 Bad Request\nContent-Type: application/json\n\n{"error": "email wajib diisi"}',
    },
    practice: [
      {
        id: 'q-it-3-p1',
        prompt: 'Kode status yang menandakan sumber daya yang diminta tidak ditemukan adalah…',
        options: ['200', '301', '404', '503'],
        correctIndex: 2,
        explanation: '404 Not Found berarti server tidak menemukan sumber daya pada URL tersebut.',
      },
      {
        id: 'q-it-3-p2',
        prompt: 'Kode 500 Internal Server Error umumnya berarti…',
        options: ['Klien salah menulis URL', 'Kesalahan tak terduga di sisi server', 'Kredensial klien salah', 'Data berhasil dibuat'],
        correctIndex: 1,
        explanation: 'Kelompok 5xx menandakan masalah di sisi server, bukan pada permintaan klien.',
      },
    ],
  },
  'les-fis-1': {
    objectives: [
      'Menyatakan hukum Newton I, II, dan III dengan contoh sehari-hari',
      'Menghitung percepatan dari gaya total dan massa',
      'Menggunakan satuan newton secara konsisten',
    ],
    keyTerms: [
      { term: 'Gaya total (ΣF)', definition: 'Jumlah vektor semua gaya yang bekerja pada suatu benda.' },
      { term: 'Inersia', definition: 'Kecenderungan benda mempertahankan keadaan geraknya.' },
      { term: 'Newton (N)', definition: 'Satuan gaya; 1 N = 1 kg·m/s².' },
    ],
    workedExample: {
      title: 'Percepatan balok',
      problem: 'Balok 5 kg didorong gaya total 20 N di lantai licin. Berapa percepatannya?',
      steps: ['Tuliskan hukum Newton II: ΣF = m·a.', 'Susun ulang: a = ΣF / m.', 'Substitusi: a = 20 N / 5 kg = 4 m/s².'],
      answer: 'a = 4 m/s² searah gaya.',
    },
    practice: [
      {
        id: 'q-fis-1-p1',
        prompt: 'Jika gaya total dilipatkan dua kali pada massa yang sama, percepatan menjadi…',
        options: ['Setengah kali', 'Tetap', 'Dua kali', 'Empat kali'],
        correctIndex: 2,
        explanation: 'a = F/m: percepatan berbanding lurus dengan gaya total.',
      },
      {
        id: 'q-fis-1-p2',
        prompt: 'Pasangan gaya aksi–reaksi pada hukum Newton III…',
        options: ['Bekerja pada benda yang sama', 'Bekerja pada dua benda berbeda', 'Selalu saling meniadakan pada satu benda', 'Hanya ada saat benda bergerak'],
        correctIndex: 1,
        explanation: 'Aksi dan reaksi sama besar, berlawanan arah, tetapi bekerja pada dua benda yang berbeda.',
      },
    ],
  },
  'les-fis-2': {
    objectives: [
      'Menghitung energi kinetik dan energi potensial gravitasi',
      'Menerapkan kekekalan energi mekanik',
      'Menghubungkan usaha dengan perubahan energi',
    ],
    keyTerms: [
      { term: 'Energi kinetik', definition: 'Energi yang dimiliki benda karena geraknya: Ek = ½mv².' },
      { term: 'Energi potensial', definition: 'Energi karena posisi dalam medan gravitasi: Ep = mgh.' },
      { term: 'Usaha', definition: 'Energi yang dipindahkan oleh gaya sepanjang perpindahan: W = F·s.' },
    ],
    workedExample: {
      title: 'Energi kinetik',
      problem: 'Bola 2 kg bergerak dengan kecepatan 3 m/s. Berapa energi kinetiknya?',
      steps: ['Gunakan Ek = ½ m v².', 'Substitusi: Ek = ½ × 2 × 3².', 'Hitung: Ek = 1 × 9 = 9 J.'],
      answer: 'Ek = 9 joule.',
    },
    practice: [
      {
        id: 'q-fis-2-p1',
        prompt: 'Kecepatan benda dilipatkan dua kali. Energi kinetiknya menjadi…',
        options: ['2 kali', '4 kali', '8 kali', 'Tetap'],
        correctIndex: 1,
        explanation: 'Ek sebanding dengan v², sehingga (2v)² = 4v² → 4 kali lipat.',
      },
      {
        id: 'q-fis-2-p2',
        prompt: 'Pada benda jatuh bebas tanpa hambatan udara, yang tetap konstan adalah…',
        options: ['Energi kinetik', 'Energi potensial', 'Energi mekanik total', 'Kecepatan'],
        correctIndex: 2,
        explanation: 'Energi potensial berkurang sebesar energi kinetik bertambah, jumlahnya (energi mekanik) tetap.',
      },
    ],
  },
  'les-fis-3': {
    objectives: [
      'Menghubungkan cepat rambat, frekuensi, dan panjang gelombang',
      'Mengonversi antara frekuensi dan periode',
      'Menjelaskan perbedaan gelombang transversal dan longitudinal',
    ],
    keyTerms: [
      { term: 'Frekuensi', definition: 'Jumlah getaran per detik, satuan hertz (Hz).' },
      { term: 'Panjang gelombang', definition: 'Jarak antara dua puncak (atau dua lembah) yang berurutan.' },
      { term: 'Periode', definition: 'Waktu untuk satu getaran penuh: T = 1/f.' },
    ],
    workedExample: {
      title: 'Cepat rambat gelombang',
      problem: 'Sebuah gelombang berfrekuensi 5 Hz memiliki panjang gelombang 2 m. Berapa cepat rambatnya?',
      steps: ['Gunakan v = λ · f.', 'Substitusi: v = 2 m × 5 Hz.', 'Hitung: v = 10 m/s.'],
      answer: 'v = 10 m/s.',
    },
    practice: [
      {
        id: 'q-fis-3-p1',
        prompt: 'Gelombang berperiode 0,25 s memiliki frekuensi…',
        options: ['0,25 Hz', '2,5 Hz', '4 Hz', '25 Hz'],
        correctIndex: 2,
        explanation: 'f = 1/T = 1/0,25 = 4 Hz.',
      },
      {
        id: 'q-fis-3-p2',
        prompt: 'Pada gelombang bunyi di udara, getaran partikel searah rambatan. Gelombang ini disebut…',
        options: ['Transversal', 'Longitudinal', 'Elektromagnetik', 'Stasioner'],
        correctIndex: 1,
        explanation: 'Gelombang longitudinal memiliki arah getar sejajar arah rambat.',
      },
    ],
  },
  'les-kim-1': {
    objectives: [
      'Menghitung mol dari massa dan massa molar',
      'Mengonversi mol ke jumlah partikel dengan bilangan Avogadro',
      'Menghitung Mr dari Ar unsur penyusun',
    ],
    keyTerms: [
      { term: 'Mol', definition: 'Satuan jumlah zat; 1 mol memuat 6,022 × 10²³ partikel.' },
      { term: 'Massa molar', definition: 'Massa satu mol zat dalam gram, secara numerik sama dengan Mr.' },
      { term: 'Bilangan Avogadro', definition: 'Tetapan L = 6,022 × 10²³ partikel per mol.' },
    ],
    workedExample: {
      title: 'Dari massa ke partikel',
      problem: 'Hitung jumlah molekul dalam 36 gram air (Mr H₂O = 18).',
      steps: ['Hitung mol: n = m/Mr = 36/18 = 2 mol.', 'Hitung partikel: N = n × L = 2 × 6,022 × 10²³.', 'N = 1,2044 × 10²⁴ molekul.'],
      answer: '≈ 1,20 × 10²⁴ molekul air.',
    },
    practice: [
      {
        id: 'q-kim-1-p1',
        prompt: 'Berapa mol terdapat dalam 44 gram CO₂ (Ar C = 12, O = 16)?',
        options: ['0,5 mol', '1 mol', '2 mol', '44 mol'],
        correctIndex: 1,
        explanation: 'Mr CO₂ = 12 + 2×16 = 44, sehingga n = 44/44 = 1 mol.',
      },
      {
        id: 'q-kim-1-p2',
        prompt: 'Jumlah partikel dalam 0,5 mol zat adalah…',
        options: ['3,011 × 10²³', '6,022 × 10²³', '1,2044 × 10²⁴', '5,0 × 10²³'],
        correctIndex: 0,
        explanation: 'N = 0,5 × 6,022 × 10²³ = 3,011 × 10²³.',
      },
    ],
  },
  'les-kim-2': {
    objectives: [
      'Menghitung molaritas dari massa zat terlarut dan volume larutan',
      'Menggunakan rumus pengenceran M₁V₁ = M₂V₂',
      'Menyiapkan larutan dengan konsentrasi tertentu',
    ],
    keyTerms: [
      { term: 'Molaritas (M)', definition: 'Jumlah mol zat terlarut per liter larutan.' },
      { term: 'Pengenceran', definition: 'Penambahan pelarut sehingga konsentrasi turun sementara mol zat terlarut tetap.' },
      { term: 'Zat terlarut', definition: 'Komponen yang larut dalam pelarut untuk membentuk larutan.' },
    ],
    workedExample: {
      title: 'Molaritas NaOH',
      problem: '4 gram NaOH (Mr = 40) dilarutkan hingga volume larutan 500 mL. Berapa molaritasnya?',
      steps: ['Mol NaOH = 4/40 = 0,1 mol.', 'Ubah volume: 500 mL = 0,5 L.', 'M = n/V = 0,1 / 0,5 = 0,2 M.'],
      answer: 'Molaritas = 0,2 M.',
    },
    practice: [
      {
        id: 'q-kim-2-p1',
        prompt: 'Berapa mL larutan 2 M diperlukan untuk membuat 100 mL larutan 0,5 M?',
        options: ['12,5 mL', '25 mL', '50 mL', '400 mL'],
        correctIndex: 1,
        explanation: 'V₁ = M₂V₂/M₁ = (0,5 × 100)/2 = 25 mL.',
      },
      {
        id: 'q-kim-2-p2',
        prompt: 'Saat larutan diencerkan, besaran yang TIDAK berubah adalah…',
        options: ['Volume larutan', 'Molaritas', 'Jumlah mol zat terlarut', 'Massa jenis'],
        correctIndex: 2,
        explanation: 'Pelarut ditambahkan, tetapi jumlah mol zat terlarut tetap sehingga M₁V₁ = M₂V₂.',
      },
    ],
  },
  'les-kim-3': {
    objectives: [
      'Menyebutkan faktor yang memengaruhi laju reaksi',
      'Menjelaskan peran teori tumbukan',
      'Mengaitkan suhu dan katalis dengan energi aktivasi',
    ],
    keyTerms: [
      { term: 'Laju reaksi', definition: 'Perubahan konsentrasi pereaksi atau produk per satuan waktu.' },
      { term: 'Energi aktivasi', definition: 'Energi minimum yang diperlukan agar tumbukan menghasilkan reaksi.' },
      { term: 'Katalis', definition: 'Zat yang mempercepat reaksi dengan jalur berenergi aktivasi lebih rendah tanpa habis bereaksi.' },
    ],
    workedExample: {
      title: 'Pengaruh suhu',
      problem: 'Suatu reaksi menjadi 2 kali lebih cepat setiap suhu naik 10 °C. Berapa kali lebih cepat bila suhu naik 30 °C?',
      steps: ['Kenaikan 30 °C = 3 kali kenaikan 10 °C.', 'Faktor percepatan = 2³.', '2³ = 8.'],
      answer: 'Reaksi berlangsung 8 kali lebih cepat.',
    },
    practice: [
      {
        id: 'q-kim-3-p1',
        prompt: 'Menaikkan luas permukaan zat padat mempercepat reaksi karena…',
        options: ['Energi aktivasi turun', 'Bidang tumbukan bertambah', 'Suhu otomatis naik', 'Jumlah mol bertambah'],
        correctIndex: 1,
        explanation: 'Permukaan lebih luas memperbanyak tumbukan efektif antar partikel.',
      },
      {
        id: 'q-kim-3-p2',
        prompt: 'Katalis mempercepat reaksi dengan cara…',
        options: ['Menaikkan suhu campuran', 'Menurunkan energi aktivasi', 'Menambah konsentrasi pereaksi', 'Menggeser kesetimbangan ke kanan'],
        correctIndex: 1,
        explanation: 'Katalis menyediakan jalur reaksi dengan energi aktivasi yang lebih rendah.',
      },
    ],
  },
  'les-mat-1': {
    objectives: [
      'Menggambarkan fungsi linear dan kuadrat serta sifat grafiknya',
      'Menghitung determinan matriks 2×2',
      'Menafsirkan gradien sebagai laju perubahan',
    ],
    keyTerms: [
      { term: 'Gradien', definition: 'Kemiringan garis: perubahan y dibagi perubahan x.' },
      { term: 'Determinan', definition: 'Bilangan skalar dari matriks persegi; untuk 2×2 adalah ad − bc.' },
      { term: 'Parabola', definition: 'Grafik fungsi kuadrat y = ax² + bx + c.' },
    ],
    workedExample: {
      title: 'Determinan 2×2',
      problem: 'Hitung determinan matriks [[5, 2], [3, 4]].',
      steps: ['Gunakan det = a·d − b·c.', 'Substitusi: 5×4 − 2×3.', '20 − 6 = 14.'],
      answer: 'det = 14.',
    },
    practice: [
      {
        id: 'q-mat-1-p1',
        prompt: 'Gradien garis yang melalui titik (1, 2) dan (3, 8) adalah…',
        options: ['2', '3', '4', '6'],
        correctIndex: 1,
        explanation: 'm = (8 − 2)/(3 − 1) = 6/2 = 3.',
      },
      {
        id: 'q-mat-1-p2',
        prompt: 'Parabola y = −2x² terbuka ke…',
        options: ['Atas', 'Bawah', 'Kanan', 'Kiri'],
        correctIndex: 1,
        explanation: 'Koefisien a negatif membuat parabola terbuka ke bawah.',
      },
    ],
  },
  'les-mat-2': {
    objectives: [
      'Menurunkan fungsi pangkat dengan aturan pangkat',
      'Menafsirkan turunan sebagai laju perubahan sesaat',
      'Menentukan gradien garis singgung pada titik tertentu',
    ],
    keyTerms: [
      { term: 'Turunan', definition: 'Laju perubahan sesaat fungsi terhadap variabelnya.' },
      { term: 'Garis singgung', definition: 'Garis yang menyentuh kurva di satu titik dengan gradien sama dengan turunan di titik itu.' },
      { term: 'Aturan pangkat', definition: 'd/dx (xⁿ) = n·xⁿ⁻¹.' },
    ],
    workedExample: {
      title: 'Turunan polinom',
      problem: 'Tentukan turunan f(x) = 3x⁴ dan gradien di x = 1.',
      steps: ['Aturan pangkat: f′(x) = 3 · 4 · x³.', 'Sederhanakan: f′(x) = 12x³.', 'Di x = 1: f′(1) = 12.'],
      answer: 'f′(x) = 12x³; gradien di x = 1 adalah 12.',
    },
    practice: [
      {
        id: 'q-mat-2-p1',
        prompt: 'Turunan dari f(x) = x⁵ adalah…',
        options: ['x⁴', '5x⁴', '5x⁵', '4x⁵'],
        correctIndex: 1,
        explanation: 'd/dx (x⁵) = 5x⁴ menurut aturan pangkat.',
      },
      {
        id: 'q-mat-2-p2',
        prompt: 'Turunan fungsi konstan f(x) = 7 adalah…',
        options: ['7', '1', '0', 'x'],
        correctIndex: 2,
        explanation: 'Fungsi konstan tidak berubah, sehingga laju perubahannya nol.',
      },
    ],
  },
};
