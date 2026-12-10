import { ActionLink } from '../components/ui/ActionLink'
import { PageContainer } from '../components/ui/PageContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SurfaceCard } from '../components/ui/SurfaceCard'
import styles from '../styles/app.module.css'

export function About() {
  return (
    <PageContainer width="standard" className={styles.aboutFrame}>
    <section className={styles.page}>
      <SectionHeading eyebrow="TENTANG KENALMINAT" title={<>Mengenal diri adalah<br /><em>proses, bukan perlombaan.</em></>} level="h1" />
      <SurfaceCard className={styles.content} variant="plain">
        <p>Kenalminat adalah alat eksplorasi awal untuk membantu siswa memikirkan kegiatan dan bidang yang terasa menarik bagi mereka.</p>
        <p>Bank 100 butir ini masih berupa draf dan belum memiliki bukti validitas, reliabilitas, norma, atau titik potong. Skor minat aktivitas RIASEC dihitung dari enam butir per dimensi; bagian eksplorasi, skenario, preferensi belajar, pengalaman, serta motivasi dan nilai dilaporkan terpisah.</p>
        <p>Hasilnya bukan diagnosis atau ukuran bakat dan kemampuan, serta tidak menentukan jurusan maupun pekerjaan. Gunakan sebagai bahan refleksi dan diskusi dengan guru BK, keluarga, atau orang dewasa tepercaya.</p>
        <h2>Privasi jawaban</h2>
        <p>Jawaban dan hasil disimpan di localStorage pada browser dan perangkat yang kamu gunakan. Menghapus data situs dari browser akan menghapus hasil tersimpan tersebut.</p>
        <ActionLink className={styles.cta} to="/tes">Coba tes minat <span aria-hidden="true">↗</span></ActionLink>
      </SurfaceCard>
    </section>
    </PageContainer>
  )
}
