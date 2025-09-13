'use client'

import { Calendar, MapPin, Building2, Award } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: 'Senior Network Security Engineer',
      company: 'TechCorp Solutions',
      location: 'San Francisco, CA',
      period: '2021 - Present',
      type: 'Full-time',
      description: 'Lead network security initiatives and architecture design for enterprise clients.',
      achievements: [
        'Designed and implemented zero-trust network architecture for 10,000+ users',
        'Reduced security incidents by 75% through proactive monitoring and response',
        'Led migration to cloud-native security solutions, saving $2M annually',
        'Mentored team of 5 junior engineers and conducted security training sessions'
      ],
      technologies: ['Cisco ISE', 'Palo Alto Firewalls', 'AWS Security', 'SIEM', 'Python']
    },
    {
      title: 'Network Security Specialist',
      company: 'SecureNet Systems',
      location: 'Austin, TX',
      period: '2019 - 2021',
      type: 'Full-time',
      description: 'Specialized in network security implementation and incident response.',
      achievements: [
        'Implemented comprehensive network segmentation reducing attack surface by 60%',
        'Developed automated security monitoring scripts reducing response time by 80%',
        'Led incident response for 15+ security events with zero data breaches',
        'Established security policies and procedures adopted company-wide'
      ],
      technologies: ['Cisco ASA', 'Splunk', 'Nessus', 'PowerShell', 'VMware']
    },
    {
      title: 'Network Engineer',
      company: 'DataFlow Technologies',
      location: 'Seattle, WA',
      period: '2017 - 2019',
      type: 'Full-time',
      description: 'Focused on network infrastructure design and optimization.',
      achievements: [
        'Designed and deployed network infrastructure for 3 new office locations',
        'Optimized network performance resulting in 40% improvement in throughput',
        'Implemented disaster recovery solutions with 99.9% uptime achievement',
        'Collaborated with cross-functional teams on large-scale IT projects'
      ],
      technologies: ['Cisco IOS', 'OSPF', 'BGP', 'VLAN', 'VPN', 'Network Monitoring']
    },
    {
      title: 'Junior Network Administrator',
      company: 'IT Solutions Inc.',
      location: 'Denver, CO',
      period: '2016 - 2017',
      type: 'Full-time',
      description: 'Entry-level position focusing on network administration and support.',
      achievements: [
        'Managed day-to-day network operations for 500+ users',
        'Resolved 200+ network-related tickets with 95% customer satisfaction',
        'Assisted in network security assessments and vulnerability remediation',
        'Gained hands-on experience with enterprise networking technologies'
      ],
      technologies: ['Cisco Switches', 'Active Directory', 'Windows Server', 'Network Troubleshooting']
    }
  ]

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of California, Berkeley',
      location: 'Berkeley, CA',
      period: '2012 - 2016',
      details: 'Specialization in Network Security and Cybersecurity'
    },
    {
      degree: 'Associate Degree in Network Administration',
      school: 'Community College of Denver',
      location: 'Denver, CO',
      period: '2010 - 2012',
      details: 'Focus on Cisco networking and system administration'
    }
  ]

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Professional Experience</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A comprehensive journey through network engineering and cybersecurity roles, 
            building expertise and delivering impactful solutions.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-primary-200 dark:bg-primary-800"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className={`relative flex items-center ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}>
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white dark:border-dark-900 z-10"></div>

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 w-full md:w-5/12 ${
                  index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                }`}>
                  <div className="card hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                            {exp.title}
                          </h3>
                          <p className="text-primary-600 dark:text-primary-400 font-medium">
                            {exp.company}
                          </p>
                        </div>
                      </div>
                      <span className="bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 px-3 py-1 rounded-full text-sm font-medium">
                        {exp.type}
                      </span>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      {exp.description}
                    </p>

                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                        <Award className="w-4 h-4 mr-2 text-primary-600" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, achievementIndex) => (
                          <li key={achievementIndex} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                            <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-2 mt-2 flex-shrink-0"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Education
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Academic foundation in computer science and network administration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <div key={index} className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {edu.degree}
                    </h4>
                    <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                      {edu.school}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{edu.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                      {edu.details}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
