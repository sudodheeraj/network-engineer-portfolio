'use client'

import { Shield, Network, Lock, Code, Database, Cloud } from 'lucide-react'

const About = () => {
  const skills = [
    {
      category: 'Network Engineering',
      icon: Network,
      skills: ['Cisco Technologies', 'Routing & Switching', 'Network Design', 'Troubleshooting']
    },
    {
      category: 'Cybersecurity',
      icon: Shield,
      skills: ['Security Architecture', 'Penetration Testing', 'Incident Response', 'Vulnerability Assessment']
    },
    {
      category: 'Infrastructure',
      icon: Database,
      skills: ['Cloud Computing', 'Virtualization', 'Server Management', 'Backup & Recovery']
    },
    {
      category: 'Security Tools',
      icon: Lock,
      skills: ['SIEM Systems', 'Firewalls', 'IDS/IPS', 'Endpoint Protection']
    },
    {
      category: 'Programming',
      icon: Code,
      skills: ['Python', 'PowerShell', 'Bash Scripting', 'Network Automation']
    },
    {
      category: 'Cloud Security',
      icon: Cloud,
      skills: ['AWS Security', 'Azure Security', 'Cloud Architecture', 'DevSecOps']
    }
  ]

  return (
    <section id="about" className="py-20 bg-white dark:bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">About Me</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A dedicated Network Engineer with a passion for cybersecurity and a proven track record 
            of designing, implementing, and securing enterprise networks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Bio Content */}
          <div className="space-y-6">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                With over 8 years of experience in network engineering and cybersecurity, I specialize in 
                designing robust network infrastructures and implementing comprehensive security measures 
                to protect organizations from evolving cyber threats.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                My expertise spans across Cisco networking technologies, cloud security, incident response, 
                and security architecture. I&apos;m passionate about staying current with the latest cybersecurity 
                trends and technologies to provide cutting-edge solutions.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Throughout my career, I&apos;ve successfully led numerous network security projects, managed 
                complex infrastructure migrations, and developed security policies that have significantly 
                improved organizational security posture.
              </p>
            </div>

            {/* Professional Highlights */}
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-dark-700 dark:to-dark-600 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Professional Highlights
              </h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                  Led security architecture design for Fortune 500 company
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                  Reduced security incidents by 75% through proactive measures
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                  Certified in multiple cybersecurity frameworks and standards
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                  Mentored junior engineers and conducted security training sessions
                </li>
              </ul>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face"
                  alt="Alex Chen professional headshot"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center shadow-lg">
                <Shield className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const IconComponent = skill.icon
            return (
              <div key={index} className="card group hover:scale-105 transition-transform duration-300">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mr-4 group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {skill.category}
                  </h3>
                </div>
                <div className="space-y-2">
                  {skill.skills.map((item, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-dark-700 rounded-lg px-3 py-2"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About
