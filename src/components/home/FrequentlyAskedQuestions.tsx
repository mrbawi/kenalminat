import styles from '../../styles/app.module.css'
import { SectionHeading } from '../ui/SectionHeading'

const questions = [
  { title: 'Apakah hasilnya akurat?', answer: 'Bank soal ini masih berupa draf dan belum diuji validitas, reliabilitas, atau normanya. Gunakan hasil sebagai bahan refleksi, bukan diagnosis atau ukuran bakat dan kemampuan.' },
  { title: 'Datanya disimpan nggak?', answer: 'Setelah tes selesai, jawaban dan hasil disimpan di localStorage pada browser dan perangkat yang kamu gunakan. Jawaban di tengah tes belum disimpan. Tidak perlu membuat akun.' },
  { title: 'Boleh diulang?', answer: 'Boleh. Minat bisa berubah saat kamu mendapat pengalaman baru. Kamu bisa mengulang tes kapan saja.' },
] as const

export function FrequentlyAskedQuestions() {
  return (
    <div className={styles.faqRoot}><section className={styles.section}>
      <SectionHeading title="Pertanyaan yang sering muncul" align="center" />
      <div className={styles.list}>
        {questions.map((item, index) => <details className={styles.item} key={item.title} open={index === 0}><summary>{item.title}</summary><p>{item.answer}</p></details>)}
      </div>
    </section></div>
  )
}
