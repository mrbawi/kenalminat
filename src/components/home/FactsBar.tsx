import styles from '../../styles/app.module.css'

const facts = ['100 butir', '6 bagian', 'Hasil tiap bagian dipisah', 'Tanpa login']

export function FactsBar() {
  return <div className={styles.factsRoot}><section className={styles.facts} aria-label="Tentang tes minat">{facts.map((fact) => <strong key={fact}>{fact}</strong>)}</section></div>
}
