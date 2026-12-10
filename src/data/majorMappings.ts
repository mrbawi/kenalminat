import type { RiaSecCode } from './questions'

export type MajorRIASECMapping = {
  id: string
  nama: string
  bidang: string
  queryPddikti: string
  dimensi: Partial<Record<RiaSecCode, string>>
}

// Pemetaan awal untuk eksplorasi berdasarkan aktivitas yang umum pada bidang studi.
// Pemetaan ini bukan instrumen psikometrik dan perlu ditelaah ahli sebelum dipakai untuk keputusan penting.
export const majorRIASECMapping: MajorRIASECMapping[] = [
  { id: 'informatika', nama: 'Informatika', bidang: 'Komputasi dan teknologi', queryPddikti: 'informatika', dimensi: { I: 'Menganalisis masalah dan menguji solusi dengan logika.', C: 'Menyusun informasi dan sistem secara terstruktur.', R: 'Membangun serta menguji perangkat lunak dan teknologi.' } },
  { id: 'teknik-komputer', nama: 'Teknik Komputer', bidang: 'Komputer dan rekayasa', queryPddikti: 'teknik komputer', dimensi: { R: 'Merakit dan memahami perangkat keras serta sistem.', I: 'Mencari penyebab gangguan dan menguji solusi teknis.', C: 'Mengonfigurasi dan memelihara sistem dengan langkah teratur.' } },
  { id: 'teknik-elektro', nama: 'Teknik Elektro', bidang: 'Rekayasa listrik dan elektronika', queryPddikti: 'teknik elektro', dimensi: { R: 'Bekerja dengan rangkaian, perangkat, dan praktik laboratorium.', I: 'Menganalisis cara kerja sistem dan hasil pengujian.', C: 'Mengikuti prosedur pengukuran dan keselamatan dengan teliti.' } },
  { id: 'teknik-mesin', nama: 'Teknik Mesin', bidang: 'Rekayasa dan manufaktur', queryPddikti: 'teknik mesin', dimensi: { R: 'Merancang, membuat, dan memeriksa mesin atau komponen.', I: 'Mempelajari prinsip kerja dan menganalisis masalah mekanis.', C: 'Membaca ukuran serta mengikuti standar kerja yang presisi.' } },
  { id: 'teknik-sipil', nama: 'Teknik Sipil', bidang: 'Infrastruktur dan konstruksi', queryPddikti: 'teknik sipil', dimensi: { R: 'Menghubungkan rancangan dengan kondisi dan pekerjaan lapangan.', I: 'Menghitung serta menganalisis kebutuhan struktur.', C: 'Menyusun gambar, ukuran, dan tahapan proyek dengan teliti.' } },
  { id: 'arsitektur', nama: 'Arsitektur', bidang: 'Ruang, desain, dan bangunan', queryPddikti: 'arsitektur', dimensi: { A: 'Mengembangkan konsep dan bentuk ruang yang kreatif.', R: 'Menerapkan ide ke rancangan ruang dan bangunan nyata.', I: 'Menimbang fungsi, kondisi tapak, dan kebutuhan pengguna.' } },
  { id: 'kedokteran', nama: 'Kedokteran', bidang: 'Kesehatan dan ilmu klinis', queryPddikti: 'pendidikan dokter', dimensi: { I: 'Mempelajari bukti ilmiah dan menganalisis kondisi kesehatan.', S: 'Berkomunikasi serta membantu orang dengan empati.', C: 'Bekerja teliti mengikuti prosedur dan standar keselamatan.' } },
  { id: 'keperawatan', nama: 'Keperawatan', bidang: 'Kesehatan dan pelayanan', queryPddikti: 'keperawatan', dimensi: { S: 'Mendampingi dan merawat orang secara langsung.', I: 'Mengamati kondisi dan memahami kebutuhan pasien.', R: 'Melakukan keterampilan praktik dalam pelayanan kesehatan.' } },
  { id: 'psikologi', nama: 'Psikologi', bidang: 'Perilaku dan perkembangan manusia', queryPddikti: 'psikologi', dimensi: { S: 'Memahami pengalaman dan kebutuhan orang lain.', I: 'Mempelajari perilaku melalui pengamatan dan penelitian.', A: 'Memahami beragam cara orang berpikir dan mengekspresikan diri.' } },
  { id: 'pgsd', nama: 'Pendidikan Guru Sekolah Dasar', bidang: 'Pendidikan dan pengembangan anak', queryPddikti: 'pendidikan guru sekolah dasar', dimensi: { S: 'Mengajar, membimbing, dan membantu anak belajar.', A: 'Menyampaikan materi dengan pendekatan yang menarik.', C: 'Merencanakan kegiatan dan memantau proses belajar.' } },
  { id: 'biologi', nama: 'Biologi', bidang: 'Ilmu hayati dan lingkungan', queryPddikti: 'biologi', dimensi: { I: 'Meneliti makhluk hidup dan menganalisis hasil pengamatan.', R: 'Melakukan kerja lapangan atau praktik laboratorium.', C: 'Mencatat data dan mengikuti metode penelitian.' } },
  { id: 'statistika', nama: 'Statistika', bidang: 'Matematika dan analisis data', queryPddikti: 'statistika', dimensi: { I: 'Menganalisis data untuk menguji pertanyaan dan menemukan pola.', C: 'Mengolah angka serta menyusun hasil secara sistematis.', E: 'Menggunakan temuan untuk membantu keputusan dan strategi.' } },
  { id: 'dkv', nama: 'Desain Komunikasi Visual', bidang: 'Desain dan komunikasi visual', queryPddikti: 'desain komunikasi visual', dimensi: { A: 'Menciptakan konsep visual dan menyampaikan gagasan secara kreatif.', E: 'Merancang pesan untuk menjangkau dan memengaruhi audiens.', I: 'Memahami kebutuhan pengguna dan tujuan komunikasi.' } },
  { id: 'ilmu-komunikasi', nama: 'Ilmu Komunikasi', bidang: 'Media, komunikasi, dan masyarakat', queryPddikti: 'ilmu komunikasi', dimensi: { S: 'Memahami interaksi dan kebutuhan komunikasi antarmanusia.', A: 'Menyusun cerita, pesan, atau konten untuk beragam media.', E: 'Mempresentasikan gagasan dan mengelola strategi komunikasi.' } },
  { id: 'manajemen', nama: 'Manajemen', bidang: 'Organisasi dan bisnis', queryPddikti: 'manajemen', dimensi: { E: 'Menyusun strategi, mengambil inisiatif, dan mengarahkan proyek.', C: 'Mengelola sumber daya, rencana, dan proses organisasi.', S: 'Bekerja dengan tim dan memahami kebutuhan pelanggan.' } },
  { id: 'akuntansi', nama: 'Akuntansi', bidang: 'Keuangan dan informasi bisnis', queryPddikti: 'akuntansi', dimensi: { C: 'Mengelola catatan dan dokumen keuangan secara terstruktur.', I: 'Memeriksa angka dan menelusuri ketidaksesuaian data.', E: 'Menyajikan informasi yang mendukung keputusan organisasi.' } },
  { id: 'hukum', nama: 'Hukum', bidang: 'Aturan dan penyelesaian masalah', queryPddikti: 'ilmu hukum', dimensi: { I: 'Menelaah aturan, bukti, dan berbagai sudut pandang.', E: 'Menyampaikan argumentasi dan menyusun strategi penyelesaian.', S: 'Memahami dampak aturan pada orang dan masyarakat.' } },
  { id: 'agribisnis', nama: 'Agribisnis', bidang: 'Pertanian, pangan, dan usaha', queryPddikti: 'agribisnis', dimensi: { R: 'Terlibat dengan kegiatan, teknologi, atau sumber daya pertanian.', E: 'Mengembangkan peluang dan mengelola usaha pangan.', C: 'Merencanakan produksi serta mengatur proses dan sumber daya.' } },
  { id: 'tata-boga', nama: 'Tata Boga', bidang: 'Kuliner dan layanan makanan', queryPddikti: 'tata boga', dimensi: { R: 'Belajar melalui praktik menyiapkan dan mengolah makanan.', A: 'Mengembangkan rasa, tampilan, dan kreasi hidangan.', E: 'Mengelola layanan atau usaha kuliner.' } },
  { id: 'sastra', nama: 'Sastra dan Bahasa', bidang: 'Bahasa, teks, dan budaya', queryPddikti: 'sastra', dimensi: { A: 'Mencipta dan menafsirkan karya tulis serta ekspresi bahasa.', I: 'Menganalisis teks, bahasa, dan konteks budaya.', S: 'Memahami pengalaman manusia melalui bahasa dan cerita.' } },
]
