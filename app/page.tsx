import type { Metadata } from 'next'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedResearch from './components/FeaturedResearch'
import TopTokensTable from './components/TopTokensTable'
import RwaHeatmap from './components/RwaHeatmap'
import RotationHome from './components/RotationHome'
import TopRwasTable from './components/TopRwasTable'
import ProjectList from './components/ProjectList'
import NewsFeed from './components/NewsFeed'
import Footer from './components/Footer'

// Rotation block reads cached CoinGecko data; rebuild at most every 6 hours.
export const revalidate = 21600

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function Home() {
  return (
    <main className="bg-[var(--bg)] min-h-screen text-gray-100">
      <Navbar />
      <Hero />
      <RotationHome />
      <RwaHeatmap home />
      <FeaturedResearch />
      <TopRwasTable />
      <TopTokensTable />
      <ProjectList />
      <NewsFeed />
      <Footer />
    </main>
  )
}