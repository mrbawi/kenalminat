import styles from '../../styles/app.module.css'

export function StudentIllustration() {
  return (
    <div className={styles.studentRoot}>
    <div className={styles.illustration}>
      <svg className={styles.ribbon} viewBox="0 0 560 500" aria-hidden="true">
        <defs><path id="ribbon-curve" d="M34 32 C166 104 342 22 440 113 C522 189 463 363 550 447" /></defs>
        <path className={styles.track} d="M34 32 C166 104 342 22 440 113 C522 189 463 363 550 447" />
        <text><textPath href="#ribbon-curve">KenalMinat  KenalMinat  KenalMinat  KenalMinat  KenalMinat</textPath></text>
      </svg>
      <div className={styles.portrait}>
        <svg className={styles.student} viewBox="0 0 360 410" role="img" aria-label="Ilustrasi siswa tersenyum memakai topi wisuda">
          <path d="M55 410c8-83 46-124 105-142l20-6 20 6c60 18 96 59 106 142H55Z" fill="#2bb5a7" stroke="#111" strokeWidth="6" />
          <path d="M151 257v35c15 25 48 29 66 0v-36" fill="#ffc49e" stroke="#111" strokeWidth="6" />
          <path d="M94 164c0-64 40-103 92-103 55 0 91 42 91 104v20c0 58-41 99-92 99s-91-41-91-99v-21Z" fill="#ffc49e" stroke="#111" strokeWidth="6" />
          <path d="M93 173c-9-74 35-127 97-127 62 0 98 42 94 111-21-23-42-34-70-38-31 30-73 52-121 72Z" fill="#38256e" stroke="#111" strokeWidth="6" />
          <path d="m77 82 111-52 111 52-111 52L77 82Z" fill="#3b51d1" stroke="#111" strokeWidth="6" strokeLinejoin="round" />
          <path d="M146 178q14-16 29 0M218 178q14-16 29 0" fill="none" stroke="#111" strokeWidth="7" strokeLinecap="round" />
          <path d="M154 211h76c-10 17-23 25-38 25s-29-8-38-25Z" fill="#fff" stroke="#111" strokeWidth="5" strokeLinejoin="round" />
          <path d="M282 96v45" stroke="#111" strokeWidth="6" />
          <circle cx="283" cy="153" r="11" fill="#ffda37" stroke="#111" strokeWidth="5" />
        </svg>
      </div>
      <svg className={styles.squiggle} viewBox="0 0 110 55" aria-hidden="true"><path d="M5 38c17 0 18-30 29-30s-1 27 14 27 19-23 29-17-4 22-18 20c16 11 37 6 47 0" /></svg>
      <div className={styles.sticker}><span>Contoh hasil</span><strong>Investigative</strong><small>Cocok dijelajahi: Psikologi</small></div>
    </div>
    </div>
  )
}
