'use client'

import { Award, Shield, Network, Lock, Calendar, ExternalLink } from 'lucide-react'

const Certifications = () => {
  const certifications = [
    {
      name: 'CISSP',
      fullName: 'Certified Information Systems Security Professional',
      issuer: 'ISC²',
      date: '2023',
      status: 'Active',
      category: 'Security',
      description: 'Demonstrates expertise in designing, implementing, and managing cybersecurity programs.',
      skills: ['Security Architecture', 'Risk Management', 'Security Operations', 'Incident Response']
    },
    {
      name: 'CCNA',
      fullName: 'Cisco Certified Network Associate',
      issuer: 'Cisco',
      date: '2022',
      status: 'Active',
      category: 'Networking',
      description: 'Validates skills in network fundamentals, network access, IP connectivity, and IP services.',
      skills: ['Network Fundamentals', 'Routing & Switching', 'Network Security', 'Troubleshooting']
    },
    {
      name: 'CompTIA Security+',
      fullName: 'CompTIA Security+',
      issuer: 'CompTIA',
      date: '2021',
      status: 'Active',
      category: 'Security',
      description: 'Global certification validating baseline cybersecurity skills for IT professionals.',
      skills: ['Threats & Vulnerabilities', 'Architecture & Design', 'Implementation', 'Operations & Incident Response']
    },
    {
      name: 'AWS Certified Security',
      fullName: 'AWS Certified Security - Specialty',
      issuer: 'Amazon Web Services',
      date: '2023',
      status: 'Active',
      category: 'Cloud Security',
      description: 'Demonstrates expertise in securing AWS workloads and implementing security controls.',
      skills: ['AWS Security Services', 'Cloud Security Architecture', 'Incident Response', 'Compliance']
    },
    {
      name: 'CEH',
      fullName: 'Certified Ethical Hacker',
      issuer: 'EC-Council',
      date: '2022',
      status: 'Active',
      category: 'Security',
      description: 'Validates skills in identifying vulnerabilities and weaknesses in target systems.',
      skills: ['Penetration Testing', 'Vulnerability Assessment', 'Social Engineering', 'Malware Analysis']
    },
    {
      name: 'CISM',
      fullName: 'Certified Information Security Manager',
      issuer: 'ISACA',
      date: '2023',
      status: 'Active',
      category: 'Security Management',
      description: 'Demonstrates expertise in information security governance, risk management, and incident management.',
      skills: ['Security Governance', 'Risk Management', 'Security Program Development', 'Incident Management']
    },
    {
      name: 'CISSP-ISSAP',
      fullName: 'Information Systems Security Architecture Professional',
      issuer: 'ISC²',
      date: '2023',
      status: 'Active',
      category: 'Security Architecture',
      description: 'Advanced certification focusing on security architecture design and implementation.',
      skills: ['Security Architecture', 'Cryptography', 'Physical Security', 'Business Continuity']
    },
    {
      name: 'NSE 7',
      fullName: 'Fortinet Network Security Expert 7',
      issuer: 'Fortinet',
      date: '2022',
      status: 'Active',
      category: 'Security',
      description: 'Validates advanced knowledge of Fortinet security products and solutions.',
      skills: ['Firewall Configuration', 'Intrusion Prevention', 'VPN Management', 'Security Analytics']
    },
    {
      name: 'Splunk Certified Admin',
      fullName: 'Splunk Certified Administrator',
      issuer: 'Splunk',
      date: '2021',
      status: 'Active',
      category: 'Security Operations',
      description: 'Demonstrates proficiency in Splunk administration and security operations.',
      skills: ['SIEM Administration', 'Log Management', 'Security Monitoring', 'Incident Response']
    }
  ]

  const categories = [
    { name: 'All', count: certifications.length },
    { name: 'Security', count: certifications.filter(c => c.category === 'Security').length },
    { name: 'Networking', count: certifications.filter(c => c.category === 'Networking').length },
    { name: 'Cloud Security', count: certifications.filter(c => c.category === 'Cloud Security').length },
    { name: 'Security Management', count: certifications.filter(c => c.category === 'Security Management').length },
    { name: 'Security Architecture', count: certifications.filter(c => c.category === 'Security Architecture').length },
    { name: 'Security Operations', count: certifications.filter(c => c.category === 'Security Operations').length }
  ]

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Security':
        return Shield
      case 'Networking':
        return Network
      case 'Cloud Security':
        return Lock
      case 'Security Management':
        return Award
      case 'Security Architecture':
        return Shield
      case 'Security Operations':
        return Lock
      default:
        return Award
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Security':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'Networking':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'Cloud Security':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'Security Management':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'Security Architecture':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'Security Operations':
        return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  return (
    <section id="certifications" className="py-20 bg-white dark:bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Professional Certifications</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Industry-recognized certifications demonstrating expertise in network engineering, 
            cybersecurity, and cloud security technologies.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.name}
              className="px-4 py-2 rounded-full bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 hover:bg-primary-100 dark:hover:bg-primary-900 hover:text-primary-700 dark:hover:text-primary-300 transition-colors duration-200 font-medium"
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => {
            const IconComponent = getCategoryIcon(cert.category)
            return (
              <div key={index} className="card group hover:scale-105 transition-all duration-300">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors duration-300">
                      <IconComponent className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {cert.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                    <Calendar className="w-3 h-3" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(cert.category)}`}>
                    {cert.category}
                  </span>
                </div>

                {/* Full Name */}
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  {cert.fullName}
                </h4>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {cert.description}
                </p>

                {/* Skills */}
                <div className="mb-4">
                  <h5 className="text-xs font-semibold text-gray-900 dark:text-white mb-2">
                    Key Skills Validated
                  </h5>
                  <div className="flex flex-wrap gap-1">
                    {cert.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                      {cert.status}
                    </span>
                  </div>
                  <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors duration-200">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Certification Stats */}
        <div className="mt-16 bg-gradient-to-r from-primary-50 to-blue-50 dark:from-dark-700 dark:to-dark-600 rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                {certifications.length}
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Total Certifications
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                {certifications.filter(c => c.status === 'Active').length}
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Active Certifications
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                {categories.length - 1}
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Specialization Areas
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                8+
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Years Certified
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certifications
