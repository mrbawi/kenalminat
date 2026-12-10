export type RiaSecCode = 'R' | 'I' | 'A' | 'S' | 'E' | 'C'
export type InterestArea = 'people' | 'ideas' | 'things' | 'creative'

export type QuestionSectionKey = 'riasec' | 'exploration' | 'scenario' | 'learning' | 'experience' | 'values'

export type QuestionSection = {
  key: QuestionSectionKey
  title: string
  start: number
  end: number
  instruction: string
}

type QuestionBase = { id: number; section: QuestionSectionKey; prompt: string }
export type LikertQuestion = QuestionBase & { kind: 'likert'; scale: 'interest' | 'agreement' }
export type ScenarioQuestion = QuestionBase & {
  kind: 'scenario'
  options: { letter: string; label: string; area: RiaSecCode }[]
}
export type ExperienceQuestion = QuestionBase & { kind: 'experience' }
export type Question = LikertQuestion | ScenarioQuestion | ExperienceQuestion

export type ScenarioAnswer = { choice: RiaSecCode }
export type ExperienceAnswer = { frequency: 0 | 1 | 2 | 3; enjoyment: number | null; repeat: number | null }
export type QuestionAnswer = number | ScenarioAnswer | ExperienceAnswer
export type TestAnswers = Record<number, QuestionAnswer>

export const riaSecOrder: RiaSecCode[] = ['R', 'I', 'A', 'S', 'E', 'C']

export const riaSecLabels: Record<RiaSecCode, string> = {
  R: 'Realistic (Praktis)',
  I: 'Investigative (Analitis)',
  A: 'Artistic (Kreatif)',
  S: 'Social (Sosial)',
  E: 'Enterprising (Inisiatif/Kewirausahaan)',
  C: 'Conventional (Terstruktur)',
}

export const questionSections: QuestionSection[] = [
  { key: 'riasec', title: 'Minat aktivitas RIASEC', start: 1, end: 36, instruction: 'Nilai seberapa tertarik kamu pada setiap aktivitas. Tidak ada jawaban benar atau salah.' },
  { key: 'exploration', title: 'Ketertarikan eksplorasi', start: 37, end: 48, instruction: 'Nilai seberapa tertarik kamu mencoba atau mempelajari setiap bidang.' },
  { key: 'scenario', title: 'Pola pemecahan masalah', start: 49, end: 60, instruction: 'Pilih respons yang paling mendekati tindakan yang secara alami ingin kamu lakukan. Ini menggambarkan preferensi, bukan kemampuan.' },
  { key: 'learning', title: 'Preferensi lingkungan belajar', start: 61, end: 72, instruction: 'Nilai seberapa sesuai setiap pernyataan dengan dirimu. Ini bukan gaya belajar tetap atau batas kemampuan.' },
  { key: 'experience', title: 'Pengalaman dan perilaku nyata', start: 73, end: 84, instruction: 'Pikirkan pengalamanmu dalam enam bulan terakhir. Belum punya kesempatan mencoba bukan berarti kamu tidak berminat.' },
  { key: 'values', title: 'Motivasi dan nilai pribadi', start: 85, end: 100, instruction: 'Nilai seberapa sesuai setiap pernyataan dengan hal yang kamu anggap penting.' },
]

const riaSecActivities: { area: RiaSecCode; prompts: string[] }[] = [
  { area: 'R', prompts: [
    'Saya tertarik memperbaiki barang elektronik atau peralatan yang rusak.',
    'Saya senang membuat atau merakit sesuatu menggunakan tangan.',
    'Saya tertarik mempelajari cara kerja mesin dan perangkat teknologi.',
    'Saya menikmati kegiatan praktik di laboratorium atau bengkel.',
    'Saya tertarik melakukan kegiatan yang berhubungan dengan alam dan lingkungan.',
    'Saya lebih menikmati kegiatan praktik langsung daripada hanya membaca teori.',
  ] },
  { area: 'I', prompts: [
    'Saya senang mencari tahu penyebab suatu peristiwa.',
    'Saya tertarik mempelajari bagaimana tubuh manusia bekerja.',
    'Saya menikmati memecahkan soal atau masalah yang membutuhkan penalaran.',
    'Saya tertarik melakukan eksperimen untuk membuktikan suatu teori.',
    'Saya senang menganalisis data untuk menemukan pola.',
    'Saya tertarik memahami fenomena ilmiah dan teknologi secara mendalam.',
  ] },
  { area: 'A', prompts: [
    'Saya senang membuat desain, ilustrasi, atau karya visual.',
    'Saya tertarik menulis cerita, artikel, atau karya kreatif.',
    'Saya menikmati menciptakan ide yang berbeda dari kebanyakan orang.',
    'Saya tertarik pada musik, seni pertunjukan, atau bidang ekspresi kreatif.',
    'Saya senang membuat konten visual atau audiovisual.',
    'Saya menikmati kebebasan dalam menentukan cara mengerjakan sesuatu.',
  ] },
  { area: 'S', prompts: [
    'Saya senang membantu teman memahami pelajaran.',
    'Saya tertarik mendengarkan dan memahami permasalahan orang lain.',
    'Saya menikmati kegiatan mengajar atau membimbing orang.',
    'Saya senang terlibat dalam kegiatan sosial atau kemasyarakatan.',
    'Saya tertarik mempelajari perilaku dan perkembangan manusia.',
    'Saya menikmati bekerja sama untuk membantu orang mencapai tujuan.',
  ] },
  { area: 'E', prompts: [
    'Saya tertarik memimpin sebuah kelompok atau organisasi.',
    'Saya senang mempresentasikan ide di depan orang lain.',
    'Saya tertarik membangun usaha atau proyek sendiri.',
    'Saya menikmati kegiatan negosiasi dan meyakinkan orang lain.',
    'Saya tertarik mengatur strategi untuk mencapai suatu target.',
    'Saya senang mengambil inisiatif ketika melihat peluang.',
  ] },
  { area: 'C', prompts: [
    'Saya menikmati menyusun dan mengelompokkan data.',
    'Saya senang membuat jadwal dan perencanaan yang teratur.',
    'Saya tertarik mengelola administrasi atau dokumen.',
    'Saya menikmati pekerjaan yang membutuhkan ketelitian.',
    'Saya senang menggunakan tabel, angka, dan spreadsheet.',
    'Saya tertarik membuat sistem agar pekerjaan lebih terorganisasi.',
  ] },
]

const explorationPrompts = [
  'Saya ingin mencoba membuat aplikasi atau program komputer.',
  'Saya tertarik melakukan penelitian tentang kesehatan manusia.',
  'Saya ingin mencoba merancang bangunan atau ruang.',
  'Saya tertarik membuat produk atau karya kreatif.',
  'Saya ingin mencoba mengajar atau menjadi mentor.',
  'Saya tertarik mengelola proyek bisnis sederhana.',
  'Saya ingin mencoba melakukan eksperimen sains.',
  'Saya tertarik mempelajari hukum dan permasalahan sosial.',
  'Saya ingin mencoba membuat strategi pemasaran.',
  'Saya tertarik mempelajari pertanian atau teknologi pangan.',
  'Saya ingin mencoba mengelola keuangan atau investasi secara edukatif.',
  'Saya tertarik mempelajari bahasa dan budaya negara lain.',
]

const scenarioPrompts = [
  'Ketika kelompok mengalami masalah teknis, apa yang paling ingin kamu lakukan?',
  'Ketika menemukan informasi yang saling bertentangan, apa yang akan kamu lakukan?',
  'Ketika diberi tugas membuat proyek bebas, bagaimana kamu memulainya?',
  'Ketika teman mengalami kesulitan belajar, apa yang paling mungkin kamu lakukan?',
  'Ketika kelompok tidak memiliki pemimpin, bagaimana kamu menyikapinya?',
  'Ketika menemukan data yang tidak tersusun, bagaimana kamu menghadapinya?',
  'Ketika sebuah eksperimen menghasilkan sesuatu yang tidak sesuai dugaan, apa responsmu?',
  'Ketika menghadapi masalah yang belum pernah ditemui, bagaimana kamu mencari solusinya?',
  'Ketika ide kelompok ditolak, bagaimana kamu menyikapinya?',
  'Ketika harus menyelesaikan pekerjaan dalam tim, peran apa yang paling nyaman kamu ambil?',
  'Ketika memiliki banyak tugas dengan tenggat berbeda, bagaimana kamu mengaturnya?',
  'Ketika melihat sebuah masalah di lingkungan sekolah, apa yang paling mungkin kamu lakukan?',
]

const scenarioOptions = [
  ['Memeriksa alat atau komponen yang bermasalah.', 'Menganalisis penyebab masalahnya.', 'Mencari cara kreatif untuk mengatasinya.', 'Membantu anggota kelompok memahami masalah.', 'Mengambil inisiatif mengoordinasikan penyelesaian.', 'Menyusun langkah pemeriksaan secara teratur.'],
  ['Memeriksa bukti dan melakukan pengujian langsung.', 'Membandingkan sumber dan menganalisis kebenarannya.', 'Mencari sudut pandang atau interpretasi baru.', 'Berdiskusi dengan orang yang memahami masalah tersebut.', 'Mengajak orang lain menentukan keputusan terbaik.', 'Mencatat dan mengelompokkan informasi berdasarkan sumbernya.'],
  ['Membuat atau mencoba bentuk fisik proyek.', 'Melakukan riset dan mencari informasi.', 'Membuat konsep dan desain yang unik.', 'Mengajak orang lain berdiskusi.', 'Menentukan tujuan dan membagi tanggung jawab.', 'Membuat jadwal dan tahapan pengerjaan.'],
  ['Membantu melalui demonstrasi atau praktik.', 'Mencari penyebab kesulitan belajarnya.', 'Membuat penjelasan dengan gambar atau analogi kreatif.', 'Menjelaskan materi dan mendampinginya.', 'Memotivasi dan mengarahkannya mencapai target.', 'Membantu menyusun jadwal belajarnya.'],
  ['Mengambil bagian dalam pekerjaan teknis.', 'Menganalisis kebutuhan dan permasalahan kelompok.', 'Mengusulkan ide dan pendekatan baru.', 'Membantu menjaga komunikasi antaranggota.', 'Mengambil inisiatif memimpin kelompok.', 'Menyusun pembagian tugas dan jadwal.'],
  ['Memeriksa sumber data secara langsung.', 'Menganalisis pola dan hubungan antardata.', 'Membuat visualisasi agar data mudah dipahami.', 'Berdiskusi dengan orang yang memahami data tersebut.', 'Menentukan prioritas penggunaan data.', 'Mengelompokkan dan menyusun data secara sistematis.'],
  ['Mencoba kembali dengan praktik berbeda.', 'Menganalisis kesalahan dan mencari penyebabnya.', 'Mencoba pendekatan eksperimen yang lebih kreatif.', 'Mendiskusikan hasilnya dengan orang lain.', 'Mengarahkan kelompok untuk menentukan percobaan berikutnya.', 'Mencatat hasil dan mengevaluasi setiap tahapan.'],
  ['Mencoba beberapa cara secara langsung.', 'Mencari teori dan informasi yang relevan.', 'Mengembangkan ide penyelesaian yang berbeda.', 'Meminta masukan dan berdiskusi.', 'Mengambil keputusan dan mengoordinasikan tindakan.', 'Membuat urutan langkah penyelesaian.'],
  ['Membuat contoh atau prototipe untuk menunjukkan ide.', 'Mencari bukti untuk mengevaluasi ide tersebut.', 'Mengembangkan alternatif ide yang lebih menarik.', 'Memahami pendapat orang yang menolak.', 'Menyampaikan kembali gagasan dengan argumentasi.', 'Mencatat alasan penolakan dan menyusun perbaikan.'],
  ['Pelaksana teknis.', 'Peneliti atau analis.', 'Pengembang ide atau desainer.', 'Pendamping dan komunikator.', 'Koordinator atau pemimpin.', 'Pengelola administrasi dan dokumentasi.'],
  ['Mulai mengerjakan tugas yang bisa langsung diselesaikan.', 'Menganalisis tingkat kesulitan setiap tugas.', 'Mencari cara kreatif agar pengerjaan lebih menarik.', 'Berdiskusi dengan teman untuk menentukan prioritas.', 'Menetapkan target dan mengatur strategi penyelesaian.', 'Membuat daftar tugas dan jadwal terstruktur.'],
  ['Membantu memperbaiki kondisi secara langsung.', 'Meneliti penyebab masalah tersebut.', 'Mengusulkan solusi kreatif.', 'Mengajak orang lain bekerja sama membantu.', 'Menginisiasi kegiatan untuk mengatasi masalah.', 'Membuat rencana dan sistem penanganannya.'],
]

const learningPrompts = [
  'Saya lebih suka belajar melalui praktik langsung.',
  'Saya menikmati belajar melalui membaca dan menganalisis.',
  'Saya lebih tertarik belajar melalui gambar, desain, dan visualisasi.',
  'Saya lebih nyaman belajar melalui diskusi kelompok.',
  'Saya menikmati kegiatan belajar yang melibatkan presentasi.',
  'Saya lebih suka belajar menggunakan langkah-langkah yang sistematis.',
  'Saya senang mengerjakan proyek yang memiliki hasil nyata.',
  'Saya menikmati kegiatan belajar yang memberikan ruang untuk bereksperimen.',
  'Saya lebih suka menyelesaikan tugas secara mandiri.',
  'Saya menikmati tantangan belajar yang membutuhkan kerja sama.',
  'Saya lebih nyaman ketika tujuan dan instruksi tugas jelas.',
  'Saya menikmati tugas yang memungkinkan saya menemukan cara sendiri.',
]

const experiencePrompts = [
  'Dalam enam bulan terakhir, apakah kamu pernah membuat atau merakit sesuatu sendiri?',
  'Apakah kamu pernah melakukan penelitian atau eksperimen sederhana?',
  'Apakah kamu pernah membuat karya seni, desain, tulisan, atau konten kreatif?',
  'Apakah kamu pernah membantu teman memahami suatu pelajaran?',
  'Apakah kamu pernah menjadi ketua atau koordinator kegiatan?',
  'Apakah kamu pernah mengelola uang, catatan, atau administrasi suatu kegiatan?',
  'Apakah kamu pernah menyelesaikan proyek pribadi sampai tuntas?',
  'Apakah kamu pernah mengikuti kegiatan lomba atau kompetisi?',
  'Apakah kamu pernah mempelajari keterampilan baru secara mandiri?',
  'Apakah kamu pernah membuat sesuatu yang digunakan atau dinikmati orang lain?',
  'Apakah kamu pernah terlibat dalam kegiatan sosial atau sukarela?',
  'Apakah kamu pernah mengembangkan ide menjadi kegiatan atau proyek nyata?',
]

const valuesPrompts = [
  'Saya merasa puas ketika berhasil memecahkan masalah yang sulit.',
  'Saya ingin pekerjaan saya memberikan manfaat bagi orang lain.',
  'Saya ingin memiliki kesempatan untuk menciptakan sesuatu yang baru.',
  'Saya tertarik memiliki tanggung jawab untuk memimpin.',
  'Saya menyukai pekerjaan yang memiliki hasil dan target terukur.',
  'Saya ingin memiliki kesempatan untuk terus belajar.',
  'Saya menikmati kegiatan yang memberikan kebebasan berkreasi.',
  'Saya merasa nyaman ketika dapat bekerja dengan sistem yang jelas.',
  'Saya tertarik bekerja dalam lingkungan yang banyak berinteraksi dengan orang.',
  'Saya menyukai kegiatan yang menantang kemampuan berpikir.',
  'Saya ingin memiliki kesempatan mengembangkan ide menjadi produk atau layanan.',
  'Saya tertarik pada pekerjaan yang berhubungan dengan teknologi.',
  'Saya ingin pekerjaan saya memberikan kontribusi kepada masyarakat.',
  'Saya menghargai lingkungan belajar atau kerja yang mendukung kolaborasi.',
  'Saya tertarik memiliki kesempatan untuk mengembangkan keahlian khusus.',
  'Saya ingin menjalani bidang yang sesuai dengan hal-hal yang benar-benar saya sukai.',
]

const likert = (id: number, section: QuestionSectionKey, prompt: string, scale: LikertQuestion['scale'] = 'agreement'): LikertQuestion => ({ id, section, prompt, kind: 'likert', scale })

const riasecQuestions: LikertQuestion[] = riaSecActivities.flatMap(({ prompts }, groupIndex) =>
  prompts.map((prompt, itemIndex) => likert(groupIndex * 6 + itemIndex + 1, 'riasec', prompt, 'interest')),
)

const explorationQuestions = explorationPrompts.map((prompt, index) => likert(37 + index, 'exploration', prompt, 'interest'))
const scenarios: ScenarioQuestion[] = scenarioPrompts.map((prompt, index) => ({
  id: 49 + index,
  section: 'scenario',
  prompt,
  kind: 'scenario',
  options: scenarioOptions[index].map((label, optionIndex) => ({ letter: String.fromCharCode(65 + optionIndex), label, area: riaSecOrder[optionIndex] })),
}))
const learningQuestions = learningPrompts.map((prompt, index) => likert(61 + index, 'learning', prompt))
const experienceQuestions: ExperienceQuestion[] = experiencePrompts.map((prompt, index) => ({ id: 73 + index, section: 'experience', prompt, kind: 'experience' }))
const valueQuestions = valuesPrompts.map((prompt, index) => likert(85 + index, 'values', prompt))

export const questions: Question[] = [
  ...riasecQuestions,
  ...explorationQuestions,
  ...scenarios,
  ...learningQuestions,
  ...experienceQuestions,
  ...valueQuestions,
]
