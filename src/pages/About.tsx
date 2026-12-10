import { ActionLink } from '../components/ui/ActionLink'
import { PageContainer } from '../components/ui/PageContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import styles from '../styles/app.module.css'

const quickLinks = [
  { id: 'cara-penilaian', label: 'Cara Penilaian' },
  { id: 'keterbatasan-tes', label: 'Keterbatasan Tes' },
  { id: 'privasi', label: 'Privasi' },
  { id: 'sumber-soal', label: 'Sumber & Atribusi' },
]

export function About() {
  return (
    <PageContainer width="narrow" className={styles.aboutFrame}>
      <div className={styles.aboutPage}>
        <section className={styles.aboutIntro} aria-labelledby="about-title">
          <SectionHeading
            className={styles.aboutHeading}
            level="h1"
            headingId="about-title"
            title={<>Tentang <span>KenalMinat</span></>}
            description="Penjelasan ringkas dan transparan tentang cara skor dihitung, batas penggunaan tes, perlindungan privasi, serta sumber kerangka yang digunakan."
          />
          <nav className={styles.aboutJumpLinks} aria-label="Daftar isi halaman">
            {quickLinks.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
        </section>

        <article id="cara-penilaian" className={styles.aboutSection}>
          <header className={styles.aboutSectionHeader}>
            <span className={styles.aboutIcon} aria-hidden="true">01</span>
            <div><h2>Cara Penilaian</h2><p>Bagaimana jawabanmu dirangkum menjadi profil minat</p></div>
          </header>
          <div className={styles.aboutSectionBody}>
            <p>Tes KenalMinat berisi <strong>100 butir</strong> dalam enam bagian. Bagian minat aktivitas memakai kerangka enam dimensi RIASEC: <em>Realistic</em>, <em>Investigative</em>, <em>Artistic</em>, <em>Social</em>, <em>Enterprising</em>, dan <em>Conventional</em>.</p>
            <p>Untuk 36 pernyataan aktivitas, kamu memilih tingkat ketertarikan dari 1 (sangat tidak tertarik) sampai 5 (sangat tertarik). Skor tiap dimensi adalah rata-rata enam jawaban terkait, pada rentang 1–5:</p>
            <div className={styles.aboutFormula}><code>Skor dimensi = jumlah 6 jawaban aktivitas ÷ 6</code></div>
            <p>Skor ditampilkan bersama ringkasan tiga dimensi teratas. Lima bagian lain—eksplorasi, skenario, preferensi lingkungan belajar, pengalaman, serta motivasi dan nilai—ditampilkan terpisah dan tidak dicampurkan ke skor RIASEC.</p>
            <p>Rekomendasi jurusan menghubungkan skor RIASEC dengan pemetaan aktivitas bidang sebagai bahan eksplorasi; skor tersebut bukan persentase kecocokan atau peluang berhasil.</p>
          </div>
        </article>

        <article id="keterbatasan-tes" className={styles.aboutSection}>
          <header className={styles.aboutSectionHeader}>
            <span className={styles.aboutIcon} aria-hidden="true">i</span>
            <div><h2>Keterbatasan Tes</h2><p>Hal yang perlu dipahami sebelum mengambil keputusan</p></div>
          </header>
          <div className={styles.aboutSectionBody}>
            <p>KenalMinat dibuat sebagai titik awal eksplorasi diri, bukan penentu mutlak masa depanmu. Beberapa hal yang perlu diingat:</p>
            <ul className={styles.aboutCheckList}>
              <li><span aria-hidden="true">✓</span><p><strong>Mengukur minat, bukan kemampuan.</strong> Skor tinggi menunjukkan ketertarikan pada aktivitas, bukan jaminan nilai akademik atau penguasaan materi.</p></li>
              <li><span aria-hidden="true">✓</span><p><strong>Bukan alat diagnosis psikologis.</strong> Hasil tidak menggantikan asesmen profesional atau diskusi dengan guru BK.</p></li>
              <li><span aria-hidden="true">✓</span><p><strong>Minat dapat berkembang.</strong> Pengalaman dan lingkungan belajar baru bisa mengubah hal yang terasa menarik bagimu.</p></li>
              <li><span aria-hidden="true">✓</span><p><strong>Bank soal masih berupa draf.</strong> Tes ini belum memiliki bukti validitas, reliabilitas, norma, atau batas kategori.</p></li>
              <li><span aria-hidden="true">✓</span><p><strong>Rekomendasi jurusan bukan keputusan akhir.</strong> Pertimbangkan juga kurikulum, biaya, lokasi, persyaratan masuk, dan masukan orang yang kamu percaya.</p></li>
            </ul>
          </div>
        </article>

        <article id="privasi" className={styles.aboutSection}>
          <header className={styles.aboutSectionHeader}>
            <span className={styles.aboutIcon} aria-hidden="true">◇</span>
            <div><h2>Privasi & Data Kamu</h2><p>Bagaimana jawaban dan hasil tes ditangani</p></div>
          </header>
          <div className={styles.aboutSectionBody}>
            <p>Kamu tidak perlu membuat akun atau memasukkan identitas untuk mengerjakan tes. Jawaban diproses di browser yang kamu gunakan.</p>
            <div className={styles.aboutPrivacyGrid}>
              <section><h3>Tersimpan di browser</h3><p>Setelah tes selesai, jawaban dan hasil disimpan di <code>localStorage</code> pada browser dan perangkat ini supaya hasil dapat dibuka kembali. Hapus data situs dari pengaturan browser untuk menghapusnya.</p></section>
              <section><h3>Pencarian kampus</h3><p>Untuk memuat saran kampus, aplikasi mengirim kata kunci nama program studi ke layanan data kampus. Jawaban tes dan identitas pribadimu tidak ikut dikirim dalam pencarian itu.</p></section>
            </div>
            <p>Jangan gunakan perangkat bersama untuk menyimpan hasil jika kamu tidak ingin pengguna berikutnya dapat membukanya.</p>
          </div>
        </article>

        <article id="sumber-soal" className={styles.aboutSection}>
          <header className={styles.aboutSectionHeader}>
            <span className={styles.aboutIcon} aria-hidden="true">↗</span>
            <div><h2>Sumber & Atribusi</h2><p>Kerangka minat dan rujukan yang digunakan</p></div>
          </header>
          <div className={styles.aboutSourceList}>
            <section>
              <div className={styles.aboutSourceTitle}><h3>Kerangka minat RIASEC</h3><span>Kerangka teori</span></div>
              <p>Enam dimensi minat merujuk pada model Holland: Realistic, Investigative, Artistic, Social, Enterprising, dan Conventional. Kerangka ini membantu mengelompokkan jenis aktivitas yang mungkin menarik bagimu.</p>
            </section>
            <section>
              <div className={styles.aboutSourceTitle}><h3>O*NET Interest Profiler</h3><span>Rujukan</span></div>
              <p>O*NET Interest Profiler dari U.S. Department of Labor, Employment and Training Administration menggunakan kerangka RIASEC. Bentuk Short Form aslinya berisi 60 butir; tes KenalMinat saat ini berisi 100 butir dengan bagian dan skema penilaian tersendiri, jadi bukan salinan Short Form tersebut.</p>
              <a href="https://www.onetcenter.org/IP.html" target="_blank" rel="noreferrer">Baca tentang O*NET Interest Profiler ↗</a>
            </section>
            <section>
              <div className={styles.aboutSourceTitle}><h3>Pemetaan jurusan</h3><span>Kurasi awal</span></div>
              <p>Pemetaan aktivitas ke program studi merupakan rancangan eksplorasi KenalMinat dan belum divalidasi secara psikometrik. Periksa kembali informasi program studi dan akreditasi ke sumber resminya sebelum mengambil keputusan.</p>
            </section>
          </div>
        </article>

        <aside className={styles.aboutAction}>
          <div><h2>Siap mencoba tes minatmu?</h2><p>Jawab 100 butir, lalu gunakan hasilnya sebagai bahan refleksi dan diskusi.</p></div>
          <ActionLink to="/tes">Mulai Tes Sekarang <span aria-hidden="true">→</span></ActionLink>
        </aside>
      </div>
    </PageContainer>
  )
}
