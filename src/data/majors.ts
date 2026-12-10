import type { InterestArea } from './questions'

export type MajorProfile = { area: InterestArea; title: string; description: string; majors: string[] }

export const majorProfiles: MajorProfile[] = [
  { area: 'people', title: 'Sosial & Pendidikan', description: 'Kamu tertarik memahami orang dan membantu mereka berkembang.', majors: ['Psikologi', 'Pendidikan', 'Kesehatan Masyarakat', 'Ilmu Komunikasi'] },
  { area: 'ideas', title: 'Sains & Analisis', description: 'Kamu senang bertanya, mencari pola, dan memecahkan masalah.', majors: ['Informatika', 'Statistika', 'Biologi', 'Teknik'] },
  { area: 'things', title: 'Teknik & Praktik', description: 'Kamu suka belajar dengan mencoba, membuat, dan memperbaiki.', majors: ['Teknik Mesin', 'Teknik Elektro', 'Tata Boga', 'Teknologi Rekayasa'] },
  { area: 'creative', title: 'Kreatif & Komunikasi', description: 'Kamu menikmati proses menyampaikan ide dengan cara yang menarik.', majors: ['Desain Komunikasi Visual', 'Seni', 'Film dan Televisi', 'Periklanan'] },
]

export type MajorRecommendation = {
  name: string
  field: string
  area: InterestArea
  studied: string
  careers: string[]
}

export const majorRecommendations: MajorRecommendation[] = [
  { name: 'Informatika', field: 'Teknologi & komputasi', area: 'ideas', studied: 'Pemrograman, algoritma, dan sistem digital', careers: ['Software developer', 'Analis data'] },
  { name: 'Teknik Mesin', field: 'Rekayasa & manufaktur', area: 'things', studied: 'Desain mesin, material, dan proses produksi', careers: ['Insinyur mesin', 'Teknisi manufaktur'] },
  { name: 'Statistika', field: 'Matematika & data', area: 'ideas', studied: 'Peluang, pengolahan data, dan pemodelan', careers: ['Analis data', 'Aktuaris'] },
  { name: 'Psikologi', field: 'Sosial & perilaku', area: 'people', studied: 'Perilaku manusia, perkembangan, dan konseling', careers: ['Asisten peneliti', 'Staf pengembangan SDM'] },
  { name: 'Desain Komunikasi Visual', field: 'Seni & komunikasi', area: 'creative', studied: 'Desain grafis, ilustrasi, dan media digital', careers: ['Desainer grafis', 'Desainer UI'] },
]
