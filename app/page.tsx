import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedResearch from './components/FeaturedResearch'
import TopTokensTable from './components/TopTokensTable'
import RwaHeatmap from './components/RwaHeatmap'
import TopRwasTable from './components/TopRwasTable'
import ProjectList from './components/ProjectList'
import NewsFeed from './components/NewsFeed'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="bg-[var(--bg)] min-h-screen text-gray-100">
      <Navbar />
      <Hero />
      <FeaturedResearch />
      <RwaHeatmap home />
      <TopRwasTable />
      <TopTokensTable />
      <ProjectList />
      <NewsFeed />
      <Footer />
    </main>
  )
}