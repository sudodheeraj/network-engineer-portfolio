import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Certifications from '@/components/Certifications'
import GitHubProjects from '@/components/GitHubProjects'
import Contact from '@/components/Contact'
import { githubConfig } from '@/config/github'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Experience />
      <Certifications />
      <GitHubProjects githubUsername={githubConfig.username} />
      <Contact />
    </div>
  )
}
