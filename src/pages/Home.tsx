import { FrequentlyAskedQuestions } from '../components/home/FrequentlyAskedQuestions'
import { FactsBar } from '../components/home/FactsBar'
import { HomeFooter } from '../components/home/HomeFooter'
import { HomeHero } from '../components/home/HomeHero'
import { HowItWorks } from '../components/home/HowItWorks'
import { InterestTypes } from '../components/home/InterestTypes'
import { ResultsPreview } from '../components/home/ResultsPreview'
import { PageContainer } from '../components/ui/PageContainer'
import styles from '../styles/app.module.css'

export function Home() {
  return (
    <div className={styles.home}>
      <PageContainer width="wide" className={styles.content}>
        <HomeHero />
        <FactsBar />
        <HowItWorks />
        <InterestTypes />
        <ResultsPreview />
        <FrequentlyAskedQuestions />
      </PageContainer>
      <HomeFooter />
    </div>
  )
}
