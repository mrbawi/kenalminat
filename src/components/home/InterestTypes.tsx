import styles from '../../styles/app.module.css'
import { SurfaceCard } from '../ui/SurfaceCard'
import { SectionHeading } from '../ui/SectionHeading'

const interestTypes = [
  { name: 'Realistic', description: 'Suka praktik langsung, alat, mesin, atau kegiatan lapangan.', majors: 'Teknik Mesin, Teknik Sipil, Agroteknologi' },
  { name: 'Investigative', description: 'Suka meneliti, menganalisis, dan mencari tahu penyebab sesuatu.', majors: 'Kedokteran, Biologi, Statistika' },
  { name: 'Artistic', description: 'Suka berkarya dan mengekspresikan ide dengan cara sendiri.', majors: 'DKV, Arsitektur, Seni Musik' },
  { name: 'Social', description: 'Suka membantu, mengajar, dan mendengarkan orang lain.', majors: 'Pendidikan, Keperawatan, Kesejahteraan Sosial' },
  { name: 'Enterprising', description: 'Suka memimpin, meyakinkan orang, dan memulai sesuatu.', majors: 'Manajemen, Bisnis, Ilmu Komunikasi' },
  { name: 'Conventional', description: 'Suka keteraturan, data yang rapi, dan prosedur yang jelas.', majors: 'Akuntansi, Administrasi, Sistem Informasi' },
] as const

export function InterestTypes() {
  return (
    <div className={styles.interestRoot}><section className={styles.section}>
      <SectionHeading title="6 dimensi minat RIASEC" description="Ini tema umum untuk membantu eksplorasi. Skor menggambarkan jawaban minatmu, bukan kemampuan atau batas dirimu." />
      <div className={styles.grid}>
        {interestTypes.map((type) => <SurfaceCard as="article" variant="raised" className={styles.card} key={type.name}><h3>{type.name}</h3><p>{type.description}</p><span className={styles.majors}>Contoh bidang untuk ditelusuri: {type.majors}</span></SurfaceCard>)}
      </div>
    </section></div>
  )
}
