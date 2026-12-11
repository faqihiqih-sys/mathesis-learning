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

export const IT_EXTRA: CourseExtra = {
  appendLessons: {
    'mod-it-1': [
      {
        id: 'les-it-4',
        title: 'Sesi 4: Struktur Data Stack, Queue & Hash Map',
        durationMinutes: 35,
        summary:
          'Mempelajari tiga struktur data fundamental beserta aturan akses dan biaya operasinya, lalu memilih yang tepat untuk kebutuhan nyata.',
        keyEquation: 'Stack: LIFO · Queue: FIFO · Hash map: get/put rata-rata O(1)',
        objectives: [
          'Menjelaskan perbedaan aturan akses LIFO pada stack dan FIFO pada queue',
          'Menjelaskan cara kerja hash map, fungsi hash, dan penanganan tabrakan (collision)',
          'Memilih struktur data yang sesuai untuk skenario undo, antrean tugas, dan pencarian cepat',
        ],
        readingSections: [
          {
            heading: 'Stack: Last In, First Out',
            body: 'Stack bekerja seperti tumpukan piring: elemen terakhir yang masuk adalah elemen pertama yang keluar (LIFO). Operasi utamanya push (menambah di puncak) dan pop (mengambil dari puncak), keduanya O(1). Stack dipakai pada fitur undo, tombol kembali di browser, pelacakan pemanggilan fungsi (call stack), serta pemeriksaan keseimbangan tanda kurung pada kompilator dan editor kode.',
          },
          {
            heading: 'Queue: First In, First Out',
            body: 'Queue bekerja seperti antrean loket: elemen yang masuk lebih dulu keluar lebih dulu (FIFO). Operasi enqueue menambah di belakang dan dequeue mengambil dari depan. Struktur ini cocok untuk antrean tugas (job queue), penjadwalan pencetakan, dan penyangga pesan antar-layanan. Pada Python gunakan collections.deque karena popleft() bernilai O(1), sedangkan list.pop(0) membutuhkan O(n) akibat penggeseran elemen.',
          },
          {
            heading: 'Hash Map dan Tabrakan Kunci',
            body: 'Hash map menyimpan pasangan kunci-nilai. Fungsi hash mengubah kunci menjadi indeks bucket, misalnya h(k) = k mod m, sehingga pencarian rata-rata O(1) tanpa menelusuri seluruh data. Dua kunci berbeda dapat menghasilkan indeks sama (collision). Strategi chaining menyimpan keduanya dalam satu daftar di bucket itu. Jika terlalu banyak tabrakan, performa menurun hingga O(n), sehingga tabel perlu diperbesar saat load factor tinggi.',
          },
        ],
        keyTerms: [
          { term: 'LIFO', definition: 'Aturan akses saat elemen yang terakhir dimasukkan menjadi elemen pertama yang dikeluarkan, dipakai oleh stack.' },
          { term: 'FIFO', definition: 'Aturan akses saat elemen yang pertama dimasukkan menjadi elemen pertama yang dikeluarkan, dipakai oleh queue.' },
          { term: 'Collision', definition: 'Kondisi ketika dua kunci berbeda menghasilkan indeks bucket yang sama pada hash map.' },
          { term: 'Load factor', definition: 'Perbandingan jumlah elemen tersimpan terhadap jumlah bucket pada tabel hash.' },
        ],
        workedExample: {
          title: 'Menyisipkan Kunci ke Tabel Hash dengan Chaining',
          problem:
            'Sebuah tabel hash memiliki 7 bucket (indeks 0–6) dengan fungsi h(k) = k mod 7 dan penanganan tabrakan chaining. Sisipkan kunci 15, 22, 9, dan 30 secara berurutan. Tentukan isi tiap bucket dan load factor-nya.',
          steps: [
            'Hitung indeks: 15 mod 7 = 1, 22 mod 7 = 1, 9 mod 7 = 2, 30 mod 7 = 2.',
            'Kunci 15 masuk bucket 1. Kunci 22 juga menuju bucket 1 sehingga terjadi tabrakan dan ditambahkan ke daftar bucket 1: [15, 22].',
            'Kunci 9 masuk bucket 2, lalu kunci 30 bertabrakan di bucket 2 sehingga isinya [9, 30].',
            'Load factor = jumlah elemen / jumlah bucket = 4 / 7 ≈ 0,57.',
          ],
          answer: 'Bucket 1 = [15, 22], bucket 2 = [9, 30], bucket lain kosong; load factor ≈ 0,57.',
        },
        code: {
          language: 'python',
          title: 'Stack, queue, dan hash map di Python',
          code: `from collections import deque

stack = []
stack.append("A")
stack.append("B")
print(stack.pop())       # B  (LIFO)

antrean = deque()
antrean.append("A")
antrean.append("B")
print(antrean.popleft()) # A  (FIFO)

stok = {"apel": 5, "jeruk": 3}
stok["apel"] += 2
print(stok["apel"])          # 7
print(stok.get("pisang", 0)) # 0 (kunci tidak ada)`,
        },
        quiz: {
          id: 'q-it-4',
          prompt: 'Fitur "undo" pada editor teks paling tepat diimplementasikan dengan struktur data:',
          options: [
            'Queue, karena perubahan pertama harus dibatalkan lebih dulu',
            'Hash map, karena setiap perubahan memiliki kunci unik',
            'Stack, karena perubahan terakhir harus dibatalkan lebih dulu',
            'Array terurut, karena riwayat selalu diurutkan abjad',
          ],
          correctIndex: 2,
          explanation:
            'Undo membatalkan aksi terbaru lebih dulu, yaitu pola LIFO yang disediakan stack: push setiap aksi, pop saat undo.',
        },
        practice: [
          {
            id: 'q-it-4-p1',
            prompt: 'Sebuah layanan mencetak dokumen sesuai urutan kedatangan permintaan. Struktur data yang paling sesuai adalah:',
            options: [
              'Queue (FIFO)',
              'Stack (LIFO)',
              'Pohon biner terbalik',
              'Variabel tunggal',
            ],
            correctIndex: 0,
            explanation:
              'Dokumen yang tiba lebih dulu harus dicetak lebih dulu, sesuai aturan FIFO pada queue.',
          },
          {
            id: 'q-it-4-p2',
            prompt: 'Berapa kompleksitas waktu rata-rata operasi pencarian berdasarkan kunci pada hash map yang dirancang baik?',
            options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'],
            correctIndex: 3,
            explanation:
              'Fungsi hash langsung menunjuk bucket yang sesuai sehingga rata-rata hanya butuh waktu konstan, O(1), selama tabrakan terkendali.',
          },
        ],
      },
      {
        id: 'les-it-5',
        title: 'Sesi 5: SQL JOIN & Indeks Basis Data',
        durationMinutes: 40,
        summary:
          'Menggabungkan data dari beberapa tabel dengan JOIN dan mempercepat pencarian melalui indeks, sekaligus memahami biayanya.',
        keyEquation: 'INNER JOIN = hanya yang cocok · LEFT JOIN = semua kiri + cocok/NULL · Indeks B-tree ≈ O(log n)',
        objectives: [
          'Membedakan hasil INNER JOIN dan LEFT JOIN pada dua tabel berelasi',
          'Menulis query agregasi dengan GROUP BY setelah JOIN',
          'Menjelaskan bagaimana indeks mempercepat pencarian dan trade-off yang menyertainya',
        ],
        readingSections: [
          {
            heading: 'INNER JOIN dan LEFT JOIN',
            body: 'JOIN menggabungkan baris dua tabel berdasarkan kondisi kecocokan, biasanya foreign key sama dengan primary key. INNER JOIN hanya mengembalikan baris yang memiliki pasangan di kedua tabel. LEFT JOIN mempertahankan semua baris tabel kiri; bila tidak ada pasangan, kolom tabel kanan diisi NULL. Karena itu LEFT JOIN cocok untuk pertanyaan seperti "pelanggan mana yang belum pernah memesan".',
          },
          {
            heading: 'Agregasi Setelah JOIN',
            body: 'Setelah tabel digabung, GROUP BY mengelompokkan baris dan fungsi agregat seperti COUNT, SUM, dan AVG meringkas tiap kelompok. Perhatikan bahwa COUNT(*) pada LEFT JOIN menghitung baris NULL sebagai satu baris, sehingga hitung kolom milik tabel kanan, misalnya COUNT(o.id). COALESCE mengganti NULL dengan nilai bawaan seperti 0 agar laporan tidak menampilkan sel kosong.',
          },
          {
            heading: 'Indeks: Cepat Dibaca, Mahal Ditulis',
            body: 'Tanpa indeks, basis data memindai seluruh tabel (full scan) sebanyak n baris. Indeks B-tree menjaga kunci tetap terurut sehingga pencarian menjadi sekitar O(log n), mirip pencarian biner. Kolom yang sering muncul pada WHERE, JOIN, dan ORDER BY layak diindeks. Imbalannya, setiap INSERT, UPDATE, atau DELETE harus memperbarui indeks dan indeks memakan ruang, jadi jangan mengindeks semua kolom.',
          },
        ],
        keyTerms: [
          { term: 'INNER JOIN', definition: 'Penggabungan tabel yang hanya mengembalikan baris dengan pasangan cocok di kedua tabel.' },
          { term: 'LEFT JOIN', definition: 'Penggabungan yang mempertahankan semua baris tabel kiri dan mengisi NULL bila tidak ada pasangan di kanan.' },
          { term: 'Indeks', definition: 'Struktur data tambahan pada kolom tabel yang mempercepat pencarian dengan biaya penulisan dan ruang tambahan.' },
          { term: 'Full table scan', definition: 'Pembacaan seluruh baris tabel satu per satu karena tidak ada indeks yang dapat dipakai.' },
        ],
        workedExample: {
          title: 'Membandingkan INNER JOIN dan LEFT JOIN',
          problem:
            'Tabel pelanggan berisi (1, Ani), (2, Budi), (3, Citra). Tabel pesanan berisi (101, pelanggan 1, Rp50.000), (102, pelanggan 1, Rp30.000), (103, pelanggan 2, Rp20.000). Tentukan jumlah baris hasil INNER JOIN dan LEFT JOIN (pelanggan di kiri), serta jumlah dan total belanja per pelanggan.',
          steps: [
            'INNER JOIN hanya mengambil pelanggan yang punya pesanan: Ani dua baris, Budi satu baris, Citra tidak ada, sehingga total 3 baris.',
            'LEFT JOIN mempertahankan semua pelanggan; Citra muncul satu baris dengan kolom pesanan NULL, sehingga total 3 + 1 = 4 baris.',
            'Agregasi: Ani COUNT(o.id) = 2 dan SUM = 50.000 + 30.000 = 80.000; Budi 1 dan 20.000.',
            'Citra COUNT(o.id) = 0 (NULL tidak dihitung) dan COALESCE(SUM, 0) = 0.',
          ],
          answer: 'INNER JOIN 3 baris, LEFT JOIN 4 baris; Ani 2 pesanan Rp80.000, Budi 1 pesanan Rp20.000, Citra 0 pesanan Rp0.',
        },
        code: {
          language: 'sql',
          title: 'LEFT JOIN, agregasi, dan indeks',
          code: `CREATE TABLE pelanggan (id INT PRIMARY KEY, nama VARCHAR(50));
CREATE TABLE pesanan (
  id INT PRIMARY KEY,
  pelanggan_id INT REFERENCES pelanggan(id),
  total INT
);
CREATE INDEX idx_pesanan_pelanggan ON pesanan(pelanggan_id);

SELECT p.nama,
       COUNT(o.id) AS jumlah_pesanan,
       COALESCE(SUM(o.total), 0) AS total_belanja
FROM pelanggan p
LEFT JOIN pesanan o ON o.pelanggan_id = p.id
GROUP BY p.id, p.nama
ORDER BY total_belanja DESC;`,
        },
        quiz: {
          id: 'q-it-5',
          prompt: 'Anda ingin menampilkan semua pelanggan, termasuk yang belum pernah membuat pesanan. Jenis penggabungan yang tepat adalah:',
          options: [
            'LEFT JOIN dari pelanggan ke pesanan',
            'INNER JOIN antara pelanggan dan pesanan',
            'CROSS JOIN antara pelanggan dan pesanan',
            'RIGHT JOIN dari pelanggan ke pesanan',
          ],
          correctIndex: 0,
          explanation:
            'LEFT JOIN mempertahankan seluruh baris tabel kiri (pelanggan). RIGHT JOIN dari pelanggan justru mempertahankan semua pesanan, sedangkan INNER JOIN membuang pelanggan tanpa pesanan.',
        },
        practice: [
          {
            id: 'q-it-5-p1',
            prompt: 'Kolom mana yang paling layak diberi indeks pada tabel pesanan yang sering di-JOIN dengan pelanggan?',
            options: [
              'Kolom catatan teks bebas yang jarang dicari',
              'Kolom yang selalu berisi nilai sama untuk semua baris',
              'Kolom pelanggan_id yang dipakai pada kondisi JOIN dan WHERE',
              'Tidak ada, indeks tidak pernah membantu JOIN',
            ],
            correctIndex: 2,
            explanation:
              'Kolom yang sering dipakai untuk mencari dan menggabungkan baris mendapat manfaat terbesar dari indeks. Kolom bernilai seragam atau jarang dicari tidak memberi percepatan berarti.',
          },
          {
            id: 'q-it-5-p2',
            prompt: 'Apa konsekuensi utama dari membuat terlalu banyak indeks pada satu tabel?',
            options: [
              'Query SELECT selalu menjadi O(n)',
              'INSERT dan UPDATE menjadi lebih lambat serta ruang penyimpanan bertambah',
              'Foreign key otomatis terhapus',
              'Transaksi tidak lagi bersifat atomik',
            ],
            correctIndex: 1,
            explanation:
              'Setiap indeks harus diperbarui pada operasi tulis dan menyimpan salinan kunci tambahan, sehingga biaya tulis dan ruang meningkat.',
          },
        ],
        sandbox: {
          label: 'Jumlah Baris Terindeks (n)',
          unit: 'baris',
          min: 8,
          max: 1024,
          step: 8,
          defaultValue: 256,
          formulaLabel: 'Full scan: n langkah · Indeks (pencarian terurut): ⌈log₂ n⌉ langkah',
          mode: 'binary-search',
        },
      },
    ],
    'mod-it-2': [
      {
        id: 'les-it-6',
        title: 'Sesi 6: REST API & Autentikasi (JWT dan Hash Password)',
        durationMinutes: 42,
        summary:
          'Merancang endpoint REST yang konsisten, mengamankan akses dengan token JWT, dan menyimpan password dengan hashing berlapis salt.',
        keyEquation: 'hash = PBKDF2(password, salt, iterasi) · JWT = header.payload.signature',
        objectives: [
          'Merancang endpoint REST dengan metode HTTP dan status code yang tepat',
          'Menjelaskan struktur JWT serta perbedaan autentikasi (401) dan otorisasi (403)',
          'Menjelaskan alasan password disimpan sebagai hash lambat dengan salt',
        ],
        readingSections: [
          {
            heading: 'Prinsip Desain REST',
            body: 'REST memodelkan sistem sebagai sumber daya (resource) yang diidentifikasi oleh URL berbentuk kata benda jamak, misalnya /pesanan dan /pesanan/7. Aksi ditentukan metode HTTP: GET membaca, POST membuat, PUT atau PATCH mengubah, DELETE menghapus. Server stateless, artinya setiap permintaan membawa informasi yang dibutuhkan. Balasan memakai status code bermakna, seperti 201 untuk resource baru dan 404 untuk resource yang tidak ditemukan.',
          },
          {
            heading: 'Autentikasi, Otorisasi, dan JWT',
            body: 'Autentikasi memastikan siapa pengguna; otorisasi menentukan apa yang boleh ia lakukan. Tanpa token valid server menjawab 401, sedangkan pengguna sah yang tidak berhak menerima 403. JSON Web Token (JWT) terdiri atas header, payload (klaim seperti id pengguna dan waktu kedaluwarsa), dan signature. Signature memastikan isi tidak diubah, tetapi payload hanya di-encode sehingga bisa dibaca; jangan menaruh rahasia di dalamnya.',
          },
          {
            heading: 'Menyimpan Password dengan Aman',
            body: 'Password tidak boleh disimpan sebagai teks asli maupun hash cepat seperti MD5 atau SHA-256 polos. Gunakan fungsi hash lambat berfaktor kerja, misalnya PBKDF2, bcrypt, atau Argon2, ditambah salt acak unik per pengguna. Salt membuat dua password sama menghasilkan hash berbeda dan menggagalkan rainbow table. Pembandingan hash memakai fungsi waktu-konstan agar tidak membocorkan informasi lewat selisih waktu.',
          },
        ],
        keyTerms: [
          { term: 'REST', definition: 'Gaya arsitektur API yang memperlakukan data sebagai resource berbasis URL dan memanipulasinya lewat metode HTTP standar.' },
          { term: 'JWT', definition: 'Token berformat header.payload.signature yang membawa klaim pengguna dan ditandatangani agar keasliannya dapat diverifikasi.' },
          { term: 'Salt', definition: 'Data acak unik yang ditambahkan ke password sebelum di-hash agar hasilnya berbeda untuk tiap pengguna.' },
          { term: 'Otorisasi', definition: 'Proses menentukan hak akses pengguna terhadap suatu resource setelah identitasnya terverifikasi.' },
        ],
        workedExample: {
          title: 'Mengapa Hash Password Harus Lambat',
          problem:
            'Password acak 8 huruf kecil (a–z) diserang dengan brute force. Penyerang mencoba 10⁹ tebakan per detik pada hash cepat, tetapi hanya 10⁴ tebakan per detik pada PBKDF2 berfaktor kerja tinggi. Hitung waktu menjajaki seluruh kemungkinan pada kedua kasus.',
          steps: [
            'Ruang pencarian = 26⁸ = 208.827.064.576 ≈ 2,09 × 10¹¹ kombinasi.',
            'Hash cepat: 2,09 × 10¹¹ / 10⁹ ≈ 209 detik, kira-kira 3,5 menit.',
            'Hash lambat: 2,09 × 10¹¹ / 10⁴ ≈ 2,09 × 10⁷ detik.',
            'Konversi: 2,09 × 10⁷ / 86.400 ≈ 242 hari.',
          ],
          answer: 'Sekitar 209 detik (3,5 menit) pada hash cepat versus sekitar 242 hari pada PBKDF2, sehingga hash lambat memperlambat penyerang lebih dari 100.000 kali.',
        },
        code: {
          language: 'python',
          title: 'Hash password dengan salt memakai PBKDF2',
          code: `import hashlib, hmac, os

ITERASI = 200_000

def hash_password(password):
    salt = os.urandom(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ITERASI)
    return salt, digest

def verifikasi(password, salt, digest):
    cek = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ITERASI)
    return hmac.compare_digest(cek, digest)

salt, digest = hash_password("rahasia123")
print(verifikasi("rahasia123", salt, digest))  # True
print(verifikasi("salah", salt, digest))       # False`,
        },
        quiz: {
          id: 'q-it-6',
          prompt: 'Cara penyimpanan password pengguna yang paling aman adalah:',
          options: [
            'Menyimpan teks asli agar mudah dikirim saat lupa password',
            'Menyimpan hash MD5 tanpa tambahan apa pun',
            'Mengenkripsi dengan satu kunci yang sama dan menyimpannya di kode sumber',
            'Menyimpan hasil hash lambat (misalnya Argon2 atau bcrypt) dengan salt unik per pengguna',
          ],
          correctIndex: 3,
          explanation:
            'Hash lambat dengan salt unik menyulitkan brute force dan rainbow table. Teks asli, hash cepat, atau kunci tunggal yang bocor membahayakan seluruh akun.',
        },
        practice: [
          {
            id: 'q-it-6-p1',
            prompt: 'Apa fungsi bagian signature pada JWT?',
            options: [
              'Menjamin isi token tidak diubah dan berasal dari penerbit yang sah',
              'Mengenkripsi payload agar tidak dapat dibaca siapa pun',
              'Menyimpan password pengguna dengan aman',
              'Mempercepat respons server dengan caching',
            ],
            correctIndex: 0,
            explanation:
              'Signature dihitung dengan kunci rahasia atas header dan payload, sehingga perubahan sekecil apa pun membuat verifikasi gagal. Payload sendiri tidak terenkripsi.',
          },
          {
            id: 'q-it-6-p2',
            prompt: 'Pengguna sudah login dengan token valid, tetapi mengirim DELETE /pesanan/7 milik orang lain. Respons yang paling tepat adalah:',
            options: [
              '200 OK karena token valid',
              '401 Unauthorized karena token kedaluwarsa',
              '403 Forbidden karena tidak berhak mengakses resource itu',
              '201 Created karena permintaan diterima',
            ],
            correctIndex: 2,
            explanation:
              'Identitas pengguna sah (autentikasi berhasil) tetapi haknya tidak cukup (otorisasi gagal), sehingga status yang tepat adalah 403 Forbidden.',
          },
        ],
      },
    ],
  },
  newModules: [
    {
      id: 'mod-it-3',
      title: '03. Rekursi, Pengurutan & Pembelajaran Mesin Dasar',
      lessons: [
        {
          id: 'les-it-7',
          title: 'Sesi 7: Rekursi & Algoritma Pengurutan',
          durationMinutes: 40,
          summary:
            'Memahami cara kerja rekursi dengan kasus dasar, lalu menerapkannya pada merge sort dan membandingkan efisiensinya dengan pengurutan kuadratik.',
          keyEquation: 'Merge sort: T(n) = 2T(n/2) + n  ⇒  O(n log n)',
          objectives: [
            'Menjelaskan peran kasus dasar (base case) dan kasus rekursif',
            'Menelusuri langkah merge sort pada sebuah array',
            'Membandingkan jumlah operasi O(n log n) dan O(n²) untuk ukuran input tertentu',
          ],
          readingSections: [
            {
              heading: 'Anatomi Fungsi Rekursif',
              body: 'Rekursi memecah masalah menjadi masalah serupa yang lebih kecil. Fungsi rekursif harus punya kasus dasar yang berhenti tanpa memanggil dirinya, dan kasus rekursif yang bergerak mendekati kasus dasar. Tanpa kasus dasar, pemanggilan tidak berakhir dan call stack penuh sehingga terjadi stack overflow. Contohnya faktorial: n! = n × (n−1)! dengan 0! = 1 sebagai kasus dasar.',
            },
            {
              heading: 'Merge Sort: Bagi dan Gabungkan',
              body: 'Merge sort menerapkan strategi divide and conquer: array dibelah dua, masing-masing diurutkan secara rekursif, lalu dua hasil terurut digabung dengan membandingkan elemen terdepan keduanya. Pembelahan berlangsung log₂ n tingkat, dan penggabungan pada tiap tingkat memproses total n elemen, sehingga total biaya O(n log n) pada kasus terbaik, rata-rata, maupun terburuk. Merge sort stabil tetapi membutuhkan memori tambahan O(n).',
            },
            {
              heading: 'Pengurutan Kuadratik versus Linearitmik',
              body: 'Bubble sort dan insertion sort membandingkan pasangan elemen dengan dua perulangan bersarang sehingga bertumbuh O(n²). Bubble sort pada kasus terburuk melakukan n(n−1)/2 perbandingan. Untuk data kecil perbedaannya tak terasa, tetapi pada 100.000 elemen selisihnya ribuan kali lipat. Karena itu pustaka standar, misalnya sorted() Python, memakai algoritma linearitmik berbasis Timsort.',
            },
          ],
          keyTerms: [
            { term: 'Base case', definition: 'Kondisi paling sederhana pada fungsi rekursif yang langsung menghasilkan jawaban tanpa pemanggilan rekursif lagi.' },
            { term: 'Divide and conquer', definition: 'Strategi memecah masalah menjadi sub-masalah, menyelesaikannya, lalu menggabungkan hasilnya.' },
            { term: 'Call stack', definition: 'Tumpukan yang mencatat fungsi-fungsi yang sedang berjalan beserta variabel lokalnya.' },
            { term: 'Algoritma stabil', definition: 'Algoritma pengurutan yang mempertahankan urutan relatif elemen yang bernilai sama.' },
          ],
          workedExample: {
            title: 'Membandingkan Biaya O(n log n) dan O(n²)',
            problem:
              'Sebuah array berisi n = 1.024 elemen. Perkirakan jumlah operasi merge sort (n log₂ n) dan bubble sort kasus terburuk (n(n−1)/2), lalu hitung rasio keduanya.',
            steps: [
              'log₂ 1.024 = 10 karena 2¹⁰ = 1.024.',
              'Merge sort ≈ n log₂ n = 1.024 × 10 = 10.240 operasi.',
              'Bubble sort kasus terburuk = 1.024 × 1.023 / 2 = 523.776 perbandingan.',
              'Rasio = 523.776 / 10.240 ≈ 51 kali lebih banyak.',
            ],
            answer: 'Merge sort ≈ 10.240 operasi, bubble sort 523.776 perbandingan, sekitar 51 kali lebih banyak.',
          },
          code: {
            language: 'python',
            title: 'Merge sort rekursif',
            code: `def merge_sort(a):
    if len(a) <= 1:          # kasus dasar
        return a
    tengah = len(a) // 2
    kiri = merge_sort(a[:tengah])
    kanan = merge_sort(a[tengah:])
    hasil, i, j = [], 0, 0
    while i < len(kiri) and j < len(kanan):
        if kiri[i] <= kanan[j]:
            hasil.append(kiri[i])
            i += 1
        else:
            hasil.append(kanan[j])
            j += 1
    return hasil + kiri[i:] + kanan[j:]

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))
# [3, 9, 10, 27, 38, 43, 82]`,
          },
          quiz: {
            id: 'q-it-7',
            prompt: 'Apa fungsi kasus dasar (base case) pada fungsi rekursif?',
            options: [
              'Mempercepat setiap pemanggilan menjadi O(1)',
              'Menghentikan rekursi dengan menghasilkan jawaban langsung',
              'Mengubah rekursi menjadi perulangan bersarang',
              'Menyimpan hasil sebelumnya ke dalam basis data',
            ],
            correctIndex: 1,
            explanation:
              'Kasus dasar adalah titik berhenti. Tanpa kasus dasar, fungsi memanggil dirinya tanpa akhir hingga call stack habis (stack overflow).',
          },
          practice: [
            {
              id: 'q-it-7-p1',
              prompt: 'Berapa kompleksitas waktu merge sort pada semua kasus?',
              options: ['O(n)', 'O(n²)', 'O(log n)', 'O(n log n)'],
              correctIndex: 3,
              explanation:
                'Ada sekitar log₂ n tingkat pembelahan dan tiap tingkat menggabungkan total n elemen, sehingga biayanya O(n log n).',
            },
            {
              id: 'q-it-7-p2',
              prompt: 'Berapa perbandingan maksimum bubble sort pada 10 elemen menurut rumus n(n−1)/2?',
              options: ['45', '90', '100', '10'],
              correctIndex: 0,
              explanation:
                'Dengan n = 10: 10 × 9 / 2 = 45 perbandingan pada kasus terburuk.',
            },
          ],
          sandbox: {
            label: 'Ukuran Input (n)',
            unit: 'elemen',
            min: 5,
            max: 100,
            step: 5,
            defaultValue: 40,
            formulaLabel: 'Bandingkan pertumbuhan O(log n), O(n), O(n log n), dan O(n²)',
            mode: 'complexity',
          },
        },
        {
          id: 'les-it-8',
          title: 'Sesi 8: Dasar Machine Learning & Gradient Descent',
          durationMinutes: 40,
          summary:
            'Memahami model sebagai fungsi dengan parameter yang dilatih meminimalkan loss, serta peran learning rate pada gradient descent.',
          keyEquation: 'xₜ₊₁ = xₜ − η · f′(xₜ)   (untuk f(x) = x²: xₜ₊₁ = xₜ(1 − 2η))',
          objectives: [
            'Menjelaskan konsep model, loss function, dan pelatihan pada machine learning',
            'Menghitung beberapa langkah gradient descent secara manual',
            'Menjelaskan dampak learning rate terlalu kecil dan terlalu besar serta konsep overfitting',
          ],
          readingSections: [
            {
              heading: 'Model, Parameter, dan Loss',
              body: 'Machine learning membangun model, yaitu fungsi dengan parameter yang disesuaikan dari data, bukan aturan yang ditulis tangan. Kualitas model diukur oleh loss function, misalnya mean squared error (rata-rata kuadrat selisih prediksi dan nilai sebenarnya). Pelatihan berarti mencari parameter yang membuat loss sekecil mungkin. Pada supervised learning, tiap contoh data memiliki label yang menjadi acuan prediksi.',
            },
            {
              heading: 'Gradient Descent dan Learning Rate',
              body: 'Gradien menunjukkan arah kenaikan tercuram fungsi, sehingga untuk menurunkan loss parameter digeser berlawanan arah gradien: x ← x − η·f′(x). Besar langkah diatur learning rate η. Jika η terlalu kecil, konvergensi sangat lambat. Jika terlalu besar, langkah melompati titik minimum, berosilasi, bahkan divergen. Pada f(x) = x², pembaruan menjadi x(1 − 2η), sehingga konvergen bila 0 < η < 1.',
            },
            {
              heading: 'Generalisasi dan Overfitting',
              body: 'Tujuan akhir model adalah bekerja baik pada data baru, bukan sekadar menghafal data latih. Overfitting terjadi ketika model terlalu rumit sehingga loss latih sangat rendah tetapi loss pada data uji tinggi. Untuk mendeteksinya, data dibagi menjadi data latih dan data uji (misalnya 80:20) dan kedua loss dibandingkan. Menambah data, menyederhanakan model, atau regularisasi membantu mengurangi overfitting.',
            },
          ],
          keyTerms: [
            { term: 'Loss function', definition: 'Fungsi yang mengukur seberapa jauh prediksi model dari nilai sebenarnya.' },
            { term: 'Gradient descent', definition: 'Algoritma optimasi yang memperbarui parameter berlawanan arah gradien untuk menurunkan loss.' },
            { term: 'Learning rate', definition: 'Hiperparameter yang menentukan besar langkah pembaruan parameter pada setiap iterasi.' },
            { term: 'Overfitting', definition: 'Kondisi model sangat baik pada data latih tetapi buruk pada data baru karena menghafal derau.' },
          ],
          workedExample: {
            title: 'Tiga Langkah Gradient Descent pada f(x) = x²',
            problem:
              'Minimalkan f(x) = x² dengan titik awal x₀ = 4 dan learning rate η = 0,1. Hitung x₁, x₂, x₃ serta nilai f(x₃).',
            steps: [
              'Turunan f′(x) = 2x, sehingga pembaruan x ← x − 0,1 · 2x = 0,8x.',
              'x₁ = 0,8 × 4 = 3,2.',
              'x₂ = 0,8 × 3,2 = 2,56 dan x₃ = 0,8 × 2,56 = 2,048.',
              'f(x₃) = 2,048² = 4,194304 (turun dari f(x₀) = 16).',
            ],
            answer: 'x₁ = 3,2; x₂ = 2,56; x₃ = 2,048 dengan f(x₃) ≈ 4,19 dan terus mendekati minimum x = 0.',
          },
          code: {
            language: 'python',
            title: 'Gradient descent untuk f(x) = x²',
            code: `def gradient_descent(x, lr, langkah):
    for t in range(langkah):
        gradien = 2 * x          # f'(x) untuk f(x) = x^2
        x = x - lr * gradien
        print(f"langkah {t + 1}: x = {x:.4f}, f(x) = {x * x:.4f}")
    return x

gradient_descent(x=5.0, lr=0.3, langkah=4)
# langkah 1: x = 2.0000, f(x) = 4.0000
# langkah 2: x = 0.8000, f(x) = 0.6400
# langkah 3: x = 0.3200, f(x) = 0.1024
# langkah 4: x = 0.1280, f(x) = 0.0164`,
          },
          quiz: {
            id: 'q-it-8',
            prompt: 'Pada gradient descent untuk f(x) = x², apa yang terjadi bila learning rate η = 1,1?',
            options: [
              'Konvergen paling cepat ke x = 0',
              'Tidak bergerak karena gradien selalu nol',
              'Divergen: |1 − 2η| = 1,2 > 1 sehingga x membesar sambil berganti tanda',
              'Selalu konvergen tetapi sangat lambat',
            ],
            correctIndex: 2,
            explanation:
              'Faktor pembaruan adalah 1 − 2(1,1) = −1,2. Karena nilai mutlaknya lebih dari 1, |x| tumbuh tiap langkah dan berosilasi sehingga tidak konvergen.',
          },
          practice: [
            {
              id: 'q-it-8-p1',
              prompt: 'Model mencapai loss latih hampir nol tetapi loss data uji tinggi. Kondisi ini disebut:',
              options: ['Overfitting', 'Underfitting', 'Konvergensi optimal', 'Normalisasi'],
              correctIndex: 0,
              explanation:
                'Model menghafal data latih (termasuk derau) sehingga gagal menggeneralisasi ke data baru, itulah ciri overfitting.',
            },
            {
              id: 'q-it-8-p2',
              prompt: 'Untuk f(x) = x² dengan x₀ = 10 dan η = 0,25, berapakah x₁?',
              options: ['2,5', '7,5', '0', '5'],
              correctIndex: 3,
              explanation:
                'x₁ = 10 − 0,25 × (2 × 10) = 10 − 5 = 5, setara dengan mengalikan x dengan (1 − 2η) = 0,5.',
            },
          ],
          sandbox: {
            label: 'Learning Rate (η)',
            unit: 'η',
            min: 0.05,
            max: 1.1,
            step: 0.05,
            defaultValue: 0.3,
            formulaLabel: 'x ← x − η · 2x pada f(x) = x²; konvergen bila 0 < η < 1',
            mode: 'gradient',
          },
        },
      ],
    },
    {
      id: 'mod-it-4',
      title: '04. Skalabilitas, Git & Pengujian Perangkat Lunak',
      lessons: [
        {
          id: 'les-it-9',
          title: 'Sesi 9: Caching & Skalabilitas Layanan',
          durationMinutes: 38,
          summary:
            'Mengurangi beban basis data dengan cache, menghitung rata-rata waktu akses, dan memahami cara memperbesar kapasitas layanan.',
          keyEquation: 'Waktu rata-rata = h · t_cache + (1 − h) · t_db',
          objectives: [
            'Menghitung waktu akses rata-rata dari hit ratio cache',
            'Membedakan vertical scaling dan horizontal scaling',
            'Menjelaskan tantangan invalidasi cache dan syarat layanan stateless',
          ],
          readingSections: [
            {
              heading: 'Cache dan Hit Ratio',
              body: 'Cache menyimpan hasil komputasi atau query mahal di penyimpanan yang cepat, biasanya memori seperti Redis. Permintaan yang ditemukan di cache disebut cache hit, sedangkan yang tidak ditemukan disebut cache miss dan harus ke basis data. Hit ratio h adalah persentase hit. Waktu akses rata-rata = h · t_cache + (1 − h) · t_db, sehingga menaikkan h dari 90% ke 99% sangat berdampak.',
            },
            {
              heading: 'Kedaluwarsa dan Invalidasi Cache',
              body: 'Risiko utama cache adalah data basi (stale) saat sumber aslinya berubah. Strategi umumnya TTL (time-to-live), yaitu entri otomatis dihapus setelah waktu tertentu, serta invalidasi eksplisit saat data diperbarui. Untuk data yang sering berubah, TTL singkat atau tanpa cache lebih aman. Ada pula strategi eviction, seperti LRU (Least Recently Used), yang membuang entri paling lama tidak dipakai ketika memori penuh.',
            },
            {
              heading: 'Vertical vs Horizontal Scaling',
              body: 'Vertical scaling menambah kemampuan satu mesin (CPU, RAM) sehingga mudah tetapi ada batas fisik dan titik kegagalan tunggal. Horizontal scaling menambah jumlah server yang dibagi beban oleh load balancer, sehingga lebih elastis dan tahan gangguan. Syaratnya aplikasi stateless: sesi pengguna tidak disimpan di memori satu server, melainkan di penyimpanan bersama seperti cache terdistribusi atau token seperti JWT.',
            },
          ],
          keyTerms: [
            { term: 'Cache hit ratio', definition: 'Persentase permintaan yang berhasil dilayani langsung dari cache tanpa mengakses sumber data asli.' },
            { term: 'TTL', definition: 'Masa berlaku entri cache dalam hitungan waktu sebelum dianggap kedaluwarsa dan dihapus.' },
            { term: 'Load balancer', definition: 'Komponen yang membagi permintaan masuk ke beberapa server agar beban merata.' },
            { term: 'Stateless', definition: 'Sifat server yang tidak menyimpan keadaan sesi pengguna di memorinya sendiri antar-permintaan.' },
          ],
          workedExample: {
            title: 'Menghitung Dampak Cache pada Waktu Respons',
            problem:
              'Akses cache memerlukan 2 ms dan query basis data 50 ms. Hitung waktu akses rata-rata pada hit ratio 90% dan 99%, lalu percepatan dibanding tanpa cache untuk kasus 90%.',
            steps: [
              'Hit ratio 90%: 0,9 × 2 + 0,1 × 50 = 1,8 + 5,0 = 6,8 ms.',
              'Hit ratio 99%: 0,99 × 2 + 0,01 × 50 = 1,98 + 0,5 = 2,48 ms.',
              'Tanpa cache seluruh permintaan memerlukan 50 ms.',
              'Percepatan kasus 90% = 50 / 6,8 ≈ 7,35 kali.',
            ],
            answer: '6,8 ms pada hit ratio 90% (≈ 7,35× lebih cepat dari 50 ms) dan 2,48 ms pada hit ratio 99%.',
          },
          code: {
            language: 'python',
            title: 'Cache sederhana dengan TTL',
            code: `import time

cache = {}
TTL = 60  # detik

def ambil_produk(id_produk, query_db):
    entri = cache.get(id_produk)
    if entri and time.time() - entri["waktu"] < TTL:
        return entri["data"]              # cache hit
    data = query_db(id_produk)            # cache miss
    cache[id_produk] = {"data": data, "waktu": time.time()}
    return data

cari = lambda i: {"id": i, "nama": "Buku"}
print(ambil_produk(1, cari))   # miss: ke "database"
print(ambil_produk(1, cari))   # hit: dari cache`,
          },
          quiz: {
            id: 'q-it-9',
            prompt: 'Manakah contoh horizontal scaling?',
            options: [
              'Mengganti server dengan mesin berRAM lebih besar',
              'Menambah beberapa server identik di belakang load balancer',
              'Menambah indeks pada tabel basis data',
              'Memperpendek nama variabel pada kode',
            ],
            correctIndex: 1,
            explanation:
              'Horizontal scaling menambah jumlah node yang berbagi beban. Mengganti mesin dengan spesifikasi lebih besar adalah vertical scaling.',
          },
          practice: [
            {
              id: 'q-it-9-p1',
              prompt: 'Apa risiko utama dari cache yang TTL-nya terlalu panjang untuk data yang sering berubah?',
              options: [
                'Memori server menjadi tidak terbatas',
                'Cache miss selalu terjadi',
                'Pengguna menerima data basi (stale)',
                'Kode status HTTP berubah menjadi 500',
              ],
              correctIndex: 2,
              explanation:
                'Entri bertahan lebih lama daripada keakuratannya, sehingga pengguna dapat melihat nilai lama walaupun basis data sudah berubah.',
            },
            {
              id: 'q-it-9-p2',
              prompt: 'Mengapa aplikasi sebaiknya stateless agar mudah diskalakan secara horizontal?',
              options: [
                'Permintaan berikutnya dapat dilayani server mana pun tanpa kehilangan sesi',
                'Server tidak perlu terhubung ke jaringan',
                'Basis data tidak diperlukan lagi',
                'Semua permintaan dilayani satu server saja',
              ],
              correctIndex: 0,
              explanation:
                'Bila keadaan sesi tidak terikat pada memori satu server, load balancer bebas mengarahkan permintaan ke server mana pun.',
            },
          ],
        },
        {
          id: 'les-it-10',
          title: 'Sesi 10: Git, Alur Kolaborasi & Pengujian Otomatis',
          durationMinutes: 38,
          summary:
            'Mengelola riwayat kode dengan Git dan branch, serta menulis unit test otomatis termasuk pengujian nilai batas.',
          keyEquation: 'Alur: branch → commit → test → pull request → merge',
          objectives: [
            'Menjelaskan fungsi commit, branch, merge, dan pull request',
            'Membedakan unit test, integration test, dan end-to-end test',
            'Menentukan kasus uji nilai batas untuk sebuah fungsi dan menuliskannya dengan pytest',
          ],
          readingSections: [
            {
              heading: 'Git: Commit, Branch, dan Merge',
              body: 'Git adalah sistem kontrol versi terdistribusi yang menyimpan riwayat perubahan sebagai commit, yaitu cuplikan kode dengan pesan dan pengenal unik. Branch adalah jalur pengembangan terpisah, misalnya git switch -c fitur-login, sehingga fitur baru tidak mengganggu cabang utama. Setelah selesai, cabang digabung (merge). Konflik merge muncul ketika dua cabang mengubah baris yang sama dan harus diselesaikan manual.',
            },
            {
              heading: 'Kolaborasi lewat Pull Request dan CI',
              body: 'Dalam tim, perubahan diajukan lewat pull request (PR) agar rekan dapat meninjau kode sebelum digabung ke cabang utama. Continuous Integration (CI) menjalankan build dan seluruh pengujian otomatis pada setiap PR, sehingga kerusakan terdeteksi dini. Praktik baik meliputi commit kecil dengan pesan jelas, PR yang berfokus pada satu tujuan, serta tidak pernah menyimpan password atau kunci API di repositori.',
            },
            {
              heading: 'Piramida Pengujian dan Nilai Batas',
              body: 'Unit test memeriksa satu fungsi secara terisolasi dan jumlahnya paling banyak karena cepat dan murah. Integration test memeriksa kerja sama beberapa komponen, misalnya API dengan basis data. End-to-end test mensimulasikan alur pengguna penuh, lebih lambat dan rapuh sehingga jumlahnya paling sedikit. Teknik analisis nilai batas menguji tepat pada, tepat di bawah, dan tepat di atas batas valid, tempat kesalahan off-by-one sering muncul.',
            },
          ],
          keyTerms: [
            { term: 'Commit', definition: 'Cuplikan perubahan kode yang tersimpan permanen dalam riwayat Git beserta pesan dan pengenalnya.' },
            { term: 'Pull request', definition: 'Permintaan untuk menggabungkan sebuah cabang ke cabang lain yang disertai peninjauan kode.' },
            { term: 'Unit test', definition: 'Pengujian otomatis atas unit kecil kode, biasanya satu fungsi, secara terisolasi.' },
            { term: 'Continuous Integration', definition: 'Praktik menjalankan build dan pengujian otomatis setiap kali ada perubahan kode yang diajukan.' },
          ],
          workedExample: {
            title: 'Merancang Uji Nilai Batas untuk Fungsi Diskon',
            problem:
              'Fungsi diskon(harga, persen) valid untuk persen 0 sampai 100 dan melempar ValueError di luar itu. Rancang kasus uji nilai batas dan tentukan hasil diskon(100_000, p) untuk tiap kasus, dengan diskon = harga × persen // 100.',
            steps: [
              'Batas bawah: p = 0 menghasilkan 100.000 − 0 = 100.000; p = 1 menghasilkan 100.000 − 1.000 = 99.000.',
              'Batas atas: p = 100 menghasilkan 100.000 − 100.000 = 0.',
              'Tepat di luar batas: p = −1 dan p = 101 harus melempar ValueError.',
              'Tambahkan satu nilai tengah, p = 25, yang menghasilkan 100.000 − 25.000 = 75.000.',
            ],
            answer: 'p = 0 → 100.000; p = 1 → 99.000; p = 25 → 75.000; p = 100 → 0; p = −1 dan p = 101 → ValueError.',
          },
          code: {
            language: 'python',
            title: 'Unit test dengan pytest',
            code: `import pytest

def diskon(harga, persen):
    if not 0 <= persen <= 100:
        raise ValueError("persen harus 0-100")
    return harga - harga * persen // 100

def test_diskon_normal():
    assert diskon(200_000, 25) == 150_000

def test_diskon_batas():
    assert diskon(100, 0) == 100
    assert diskon(100, 100) == 0

def test_diskon_tidak_valid():
    with pytest.raises(ValueError):
        diskon(100, 101)`,
          },
          quiz: {
            id: 'q-it-10',
            prompt: 'Perintah Git manakah yang membuat cabang baru bernama fitur-login sekaligus berpindah ke cabang tersebut?',
            options: [
              'git switch -c fitur-login',
              'git merge fitur-login',
              'git commit -m fitur-login',
              'git clone fitur-login',
            ],
            correctIndex: 0,
            explanation:
              'git switch -c (atau git checkout -b) membuat cabang baru dan langsung berpindah ke sana. merge menggabungkan, commit menyimpan perubahan, clone menyalin repositori.',
          },
          practice: [
            {
              id: 'q-it-10-p1',
              prompt: 'Dalam piramida pengujian, jenis pengujian yang sebaiknya paling banyak jumlahnya adalah:',
              options: [
                'End-to-end test',
                'Pengujian manual tanpa catatan',
                'Integration test',
                'Unit test',
              ],
              correctIndex: 3,
              explanation:
                'Unit test cepat, murah, dan mudah menunjuk lokasi kesalahan, sehingga menjadi dasar piramida. End-to-end test lebih lambat dan rapuh.',
            },
            {
              id: 'q-it-10-p2',
              prompt: 'Untuk fungsi yang menerima umur valid 17 sampai 65, nilai uji batas yang paling relevan adalah:',
              options: [
                '30, 31, 32',
                '16, 17, 65, 66',
                '1, 2, 3',
                '100, 200, 300',
              ],
              correctIndex: 1,
              explanation:
                'Analisis nilai batas menguji tepat di luar dan di dalam batas (16 dan 17, 65 dan 66) karena kesalahan off-by-one paling sering terjadi di sana.',
            },
          ],
        },
      ],
    },
  ],
  examQuestions: {
    'tes-1': [
      {
        id: 'it-t1-q3',
        prompt: 'Tombol "Kembali" pada browser yang membuka halaman dari yang terbaru ke terlama paling sesuai dimodelkan dengan:',
        options: [
          'Queue',
          'Stack',
          'Hash map',
          'Tabel dengan indeks B-tree',
        ],
        correctIndex: 1,
        explanation:
          'Halaman yang paling baru dikunjungi dibuka lebih dulu saat kembali, yaitu pola LIFO milik stack.',
      },
      {
        id: 'it-t1-q4',
        prompt: 'Tabel pelanggan berisi 3 baris dan tabel pesanan berisi 3 baris yang mengacu ke pelanggan 1, 1, dan 2. Berapa baris hasil pelanggan LEFT JOIN pesanan?',
        options: ['2 baris', '3 baris', '9 baris', '4 baris'],
        correctIndex: 3,
        explanation:
          'Pelanggan 1 muncul dua kali, pelanggan 2 sekali, dan pelanggan 3 tanpa pesanan tetap muncul satu kali dengan NULL: 2 + 1 + 1 = 4 baris.',
      },
      {
        id: 'it-t1-q5',
        prompt: 'Apa manfaat utama salt pada penyimpanan hash password?',
        options: [
          'Dua pengguna dengan password sama tetap memiliki hash berbeda dan rainbow table tidak efektif',
          'Hash dapat dikembalikan menjadi password asli saat dibutuhkan',
          'Password menjadi lebih pendek sehingga hemat ruang',
          'Server tidak perlu lagi memverifikasi login',
        ],
        correctIndex: 0,
        explanation:
          'Salt acak unik membuat hash berbeda untuk password yang sama dan menggagalkan tabel hash yang dihitung sebelumnya (rainbow table).',
      },
      {
        id: 'it-t1-q6',
        prompt: 'POST /pesanan berhasil membuat pesanan baru. Status code yang paling tepat dikembalikan adalah:',
        options: [
          '200 OK tanpa isi',
          '301 Moved Permanently',
          '201 Created',
          '409 Conflict',
        ],
        correctIndex: 2,
        explanation:
          '201 Created menandakan resource baru berhasil dibuat, dan lazimnya disertai header Location atau isi resource tersebut.',
      },
    ],
    'tes-2': [
      {
        id: 'it-t2-q3',
        prompt: 'Apa yang terjadi bila fungsi rekursif tidak memiliki kasus dasar?',
        options: [
          'Fungsi otomatis berhenti setelah 10 pemanggilan',
          'Hasilnya selalu 0',
          'Pemanggilan berlanjut tanpa akhir hingga terjadi stack overflow',
          'Fungsi berubah menjadi perulangan for',
        ],
        correctIndex: 2,
        explanation:
          'Tanpa titik berhenti, setiap pemanggilan menambah frame ke call stack hingga memori stack habis.',
      },
      {
        id: 'it-t2-q4',
        prompt: 'Relasi rekurensi T(n) = 2T(n/2) + n menggambarkan kompleksitas:',
        options: [
          'O(n log n), seperti merge sort',
          'O(log n), seperti pencarian biner',
          'O(n²), seperti bubble sort',
          'O(1), seperti akses hash map',
        ],
        correctIndex: 0,
        explanation:
          'Ada log₂ n tingkat pembelahan dan tiap tingkat membutuhkan biaya total n, sehingga T(n) = O(n log n).',
      },
      {
        id: 'it-t2-q5',
        prompt: 'Pada f(x) = x² dengan x₀ = 6 dan learning rate η = 0,25, berapakah x₁ setelah satu langkah gradient descent?',
        options: ['1,5', '4,5', '6', '3'],
        correctIndex: 3,
        explanation:
          'x₁ = 6 − 0,25 × (2 × 6) = 6 − 3 = 3.',
      },
      {
        id: 'it-t2-q6',
        prompt: 'Learning rate yang terlalu kecil pada gradient descent umumnya menyebabkan:',
        options: [
          'Loss langsung naik tanpa batas',
          'Konvergensi yang sangat lambat',
          'Model pasti mengalami overfitting',
          'Gradien menjadi tidak terdefinisi',
        ],
        correctIndex: 1,
        explanation:
          'Langkah yang sangat kecil membuat parameter bergerak pelan menuju minimum sehingga butuh banyak iterasi.',
      },
    ],
    'ujian-akhir': [
      {
        id: 'it-fin-q3',
        prompt: 'Cache memiliki hit ratio 80%, waktu akses cache 5 ms, dan waktu query basis data 100 ms. Berapa waktu akses rata-rata?',
        options: ['20 ms', '84 ms', '105 ms', '24 ms'],
        correctIndex: 3,
        explanation:
          '0,8 × 5 + 0,2 × 100 = 4 + 20 = 24 ms.',
      },
      {
        id: 'it-fin-q4',
        prompt: 'Dampak menambahkan indeks pada kolom yang sering dipakai pada WHERE adalah:',
        options: [
          'SELECT lebih cepat, tetapi INSERT dan UPDATE sedikit lebih lambat',
          'SELECT lebih lambat, INSERT lebih cepat',
          'Semua operasi menjadi lebih cepat tanpa biaya',
          'Tabel tidak lagi memerlukan primary key',
        ],
        correctIndex: 0,
        explanation:
          'Indeks mempercepat pencarian tetapi harus diperbarui setiap kali data ditulis, sehingga ada trade-off biaya tulis.',
      },
      {
        id: 'it-fin-q5',
        prompt: 'Token JWT milik pengguna sudah melewati waktu kedaluwarsa (exp). Respons API yang tepat adalah:',
        options: [
          '403 Forbidden',
          '404 Not Found',
          '401 Unauthorized',
          '500 Internal Server Error',
        ],
        correctIndex: 2,
        explanation:
          'Token kedaluwarsa berarti kredensial tidak lagi sah sehingga autentikasi gagal dan server menjawab 401 agar klien login ulang.',
      },
      {
        id: 'it-fin-q6',
        prompt: 'Mengapa layanan yang akan diskalakan horizontal sebaiknya stateless?',
        options: [
          'Agar setiap server menyimpan sesi pengguna di memorinya sendiri',
          'Agar permintaan dapat dilayani server mana pun di belakang load balancer',
          'Agar tidak membutuhkan HTTPS',
          'Agar basis data tidak perlu dicadangkan',
        ],
        correctIndex: 1,
        explanation:
          'Jika sesi tidak terikat pada satu server, load balancer bebas membagi permintaan ke node mana pun tanpa merusak sesi pengguna.',
      },
      {
        id: 'it-fin-q7',
        prompt: 'Konflik merge pada Git terjadi ketika:',
        options: [
          'Dua cabang mengubah bagian file yang sama dan Git tidak dapat memutuskan versi mana yang dipakai',
          'Pesan commit terlalu panjang',
          'Repositori memiliki lebih dari sepuluh cabang',
          'Seseorang menjalankan git status',
        ],
        correctIndex: 0,
        explanation:
          'Ketika perubahan pada baris yang sama berbeda antar-cabang, Git menandai konflik dan pengembang harus memilih atau menggabungkan isinya secara manual.',
      },
      {
        id: 'it-fin-q8',
        prompt: 'Pengujian yang memeriksa satu fungsi secara terisolasi tanpa bergantung pada basis data atau jaringan disebut:',
        options: [
          'End-to-end test',
          'Load test',
          'Penetration test',
          'Unit test',
        ],
        correctIndex: 3,
        explanation:
          'Unit test menguji unit terkecil kode secara terisolasi sehingga cepat dijalankan dan mudah menunjukkan lokasi kesalahan.',
      },
      {
        id: 'it-fin-q9',
        prompt: 'Pada gradient descent, parameter diperbarui ke arah:',
        options: [
          'Searah gradien agar loss naik',
          'Berlawanan arah gradien agar loss turun',
          'Acak tanpa memperhatikan gradien',
          'Tegak lurus terhadap data latih',
        ],
        correctIndex: 1,
        explanation:
          'Gradien menunjuk arah kenaikan tercuram, sehingga untuk meminimalkan loss parameter digeser ke arah sebaliknya: x ← x − η·f′(x).',
      },
      {
        id: 'it-fin-q10',
        prompt: 'Untuk mengurutkan 100.000 data pada layanan produksi, pilihan yang paling masuk akal adalah:',
        options: [
          'Bubble sort karena kodenya paling pendek',
          'Mencoba semua permutasi hingga terurut',
          'Algoritma O(n log n) seperti merge sort atau sorted() bawaan Python',
          'Menyalin data ke hash map lalu membacanya apa adanya',
        ],
        correctIndex: 2,
        explanation:
          'Pada n = 100.000, O(n²) berarti sekitar 10¹⁰ operasi sedangkan O(n log n) sekitar 1,7 × 10⁶, selisih ribuan kali lipat.',
      },
    ],
  },
  glossary: [
    { term: 'Kompleksitas waktu', definition: 'Ukuran pertumbuhan jumlah operasi algoritma terhadap ukuran input, dinyatakan dengan notasi seperti O(n).' },
    { term: 'Stack', definition: 'Struktur data berprinsip LIFO yang elemen terakhir masuknya menjadi yang pertama keluar.' },
    { term: 'Queue', definition: 'Struktur data berprinsip FIFO yang elemen pertama masuknya menjadi yang pertama keluar.' },
    { term: 'Hash map', definition: 'Struktur data kunci-nilai yang memakai fungsi hash untuk pencarian rata-rata O(1).' },
    { term: 'Rekursi', definition: 'Teknik ketika sebuah fungsi memanggil dirinya sendiri untuk menyelesaikan versi masalah yang lebih kecil.' },
    { term: 'Merge sort', definition: 'Algoritma pengurutan divide and conquer berkompleksitas O(n log n) yang membelah, mengurutkan, lalu menggabungkan.' },
    { term: 'JOIN', definition: 'Operasi SQL yang menggabungkan baris dari dua tabel berdasarkan kondisi kecocokan kolom.' },
    { term: 'Indeks', definition: 'Struktur tambahan pada kolom tabel yang mempercepat pencarian dengan biaya penulisan lebih besar.' },
    { term: 'REST', definition: 'Gaya desain API berbasis resource dan metode HTTP standar yang bersifat stateless.' },
    { term: 'JWT', definition: 'Token bertanda tangan berisi klaim pengguna untuk autentikasi API tanpa sesi di server.' },
    { term: 'Salt', definition: 'Data acak yang ditambahkan sebelum hashing password agar hash tiap pengguna unik.' },
    { term: 'Caching', definition: 'Penyimpanan sementara hasil yang mahal dihitung agar permintaan berikutnya dilayani lebih cepat.' },
    { term: 'Horizontal scaling', definition: 'Peningkatan kapasitas dengan menambah jumlah server yang berbagi beban.' },
    { term: 'Gradient descent', definition: 'Algoritma optimasi yang menggeser parameter berlawanan arah gradien untuk meminimalkan loss.' },
    { term: 'Unit test', definition: 'Pengujian otomatis atas satu unit kecil kode secara terisolasi.' },
  ],
  project: {
    title: 'Proyek Akhir: API Perpustakaan Digital yang Aman dan Teruji',
    brief:
      'Sebuah perpustakaan kampus ingin mengganti pencatatan peminjaman manual dengan layanan API. Anda diminta merancang skema basis data, membangun endpoint REST dengan autentikasi, dan membuktikan kualitasnya lewat pengujian otomatis serta analisis performa sederhana.',
    deliverables: [
      'Skema basis data (minimal tabel anggota, buku, peminjaman) dengan primary key, foreign key, dan minimal satu indeks beserta alasannya, dalam berkas SQL.',
      'Kode API REST dengan endpoint CRUD buku dan peminjaman, memakai metode HTTP serta status code yang tepat, dan login berbasis JWT dengan password ter-hash bersalt.',
      'Query laporan memakai LEFT JOIN dan GROUP BY, misalnya jumlah pinjaman per anggota termasuk yang belum pernah meminjam.',
      'Suite pengujian otomatis (pytest atau setara) minimal 8 kasus, termasuk nilai batas dan kasus akses tanpa token, disertai repositori Git dengan riwayat commit bermakna.',
      'Dokumen singkat (1–2 halaman) berisi analisis kompleksitas satu operasi kunci, rencana caching, dan perkiraan dampaknya terhadap waktu respons.',
    ],
    rubric: [
      { id: 'r1', criterion: 'Desain basis data & indeks', description: 'Skema ternormalisasi, relasi benar, query JOIN akurat, dan indeks dipilih dengan alasan yang tepat.', points: 20 },
      { id: 'r2', criterion: 'Desain dan fungsi API REST', description: 'Endpoint konsisten, metode HTTP dan status code tepat, validasi input berjalan, serta respons berformat rapi.', points: 25 },
      { id: 'r3', criterion: 'Keamanan autentikasi', description: 'Password di-hash dengan salt dan algoritma lambat, JWT diverifikasi, serta pembedaan 401 dan 403 diterapkan.', points: 20 },
      { id: 'r4', criterion: 'Pengujian & Git', description: 'Minimal 8 pengujian otomatis lulus termasuk nilai batas, dan riwayat commit rapi dengan pesan bermakna.', points: 20 },
      { id: 'r5', criterion: 'Analisis performa & dokumentasi', description: 'Analisis kompleksitas benar, rencana caching dengan perhitungan hit ratio masuk akal, dan dokumen jelas.', points: 15 },
    ],
  },
};
