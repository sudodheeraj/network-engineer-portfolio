'use client'

import { useState, useEffect } from 'react'
import { Github, ExternalLink, Star, GitFork, Eye, Shield, Network, Lock, Code, Loader2 } from 'lucide-react'

interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  forks_count: number
  watchers_count: number
  language: string | null
  topics: string[]
  created_at: string
  updated_at: string
  size: number
}

interface GitHubProjectsProps {
  githubUsername?: string
}

const GitHubProjects = ({ githubUsername = 'alexchen' }: GitHubProjectsProps) => {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Fetch repositories from GitHub API
        const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=12&type=owner`)
        
        if (!response.ok) {
          throw new Error(`Failed to fetch repositories: ${response.status}`)
        }
        
        const data = await response.json()
        
        // Filter out forks and sort by stars and updated date
        const filteredRepos = data
          .filter((repo: any) => !repo.fork && !repo.archived)
          .sort((a: any, b: any) => {
            // Sort by stars first, then by updated date
            if (b.stargazers_count !== a.stargazers_count) {
              return b.stargazers_count - a.stargazers_count
            }
            return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
          })
          .slice(0, 6) // Show top 6 repositories
        
        setRepos(filteredRepos)
      } catch (err) {
        console.error('Error fetching GitHub repos:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch repositories')
        // Fallback to static projects if API fails
        setRepos([])
      } finally {
        setLoading(false)
      }
    }

    fetchRepos()
  }, [githubUsername])

  // Fallback static projects for when API fails or during loading
  const fallbackProjects = [
    {
      title: 'Network Security Scanner',
      description: 'A comprehensive Python-based network security scanner that performs vulnerability assessments, port scanning, and security analysis of network infrastructure.',
      longDescription: 'This project implements a multi-threaded network security scanner capable of detecting common vulnerabilities, open ports, and misconfigurations. It includes features like SSL/TLS analysis, banner grabbing, and automated reporting.',
      githubUrl: 'https://github.com/alexchen/network-security-scanner',
      liveUrl: 'https://network-scanner-demo.vercel.app',
      stars: 247,
      forks: 89,
      watchers: 156,
      language: 'Python',
      topics: ['network-security', 'vulnerability-scanning', 'python', 'security-tools'],
      technologies: ['Python', 'Scapy', 'Nmap', 'SQLite', 'Flask'],
      features: [
        'Multi-threaded port scanning',
        'Vulnerability detection',
        'SSL/TLS analysis',
        'Automated reporting',
        'REST API interface'
      ],
      category: 'Security Tools'
    },
    {
      title: 'Zero Trust Network Architecture',
      description: 'Implementation of zero trust network architecture using Terraform and AWS services, including micro-segmentation and continuous authentication.',
      longDescription: 'This project demonstrates the implementation of zero trust security principles using AWS services. It includes network micro-segmentation, identity-based access controls, and continuous security monitoring.',
      githubUrl: 'https://github.com/alexchen/zero-trust-aws',
      liveUrl: 'https://zero-trust-demo.netlify.app',
      stars: 189,
      forks: 67,
      watchers: 134,
      language: 'HCL',
      topics: ['zero-trust', 'aws', 'terraform', 'security-architecture', 'micro-segmentation'],
      technologies: ['Terraform', 'AWS', 'VPC', 'IAM', 'CloudTrail', 'GuardDuty'],
      features: [
        'Micro-segmentation',
        'Identity-based access',
        'Continuous monitoring',
        'Automated deployment',
        'Security policies'
      ],
      category: 'Security Architecture'
    },
    {
      title: 'SIEM Dashboard',
      description: 'A modern SIEM dashboard built with React and Node.js for real-time security monitoring, threat detection, and incident response.',
      longDescription: 'A comprehensive Security Information and Event Management dashboard that provides real-time monitoring, threat detection, and incident response capabilities. Features include log analysis, alert management, and threat intelligence integration.',
      githubUrl: 'https://github.com/alexchen/siem-dashboard',
      liveUrl: 'https://siem-dashboard.vercel.app',
      stars: 312,
      forks: 145,
      watchers: 267,
      language: 'TypeScript',
      topics: ['siem', 'security-monitoring', 'react', 'nodejs', 'threat-detection'],
      technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'D3.js', 'Elasticsearch'],
      features: [
        'Real-time monitoring',
        'Threat detection',
        'Alert management',
        'Incident response',
        'Data visualization'
      ],
      category: 'Security Operations'
    },
    {
      title: 'Network Automation Framework',
      description: 'A Python framework for automating network configuration, monitoring, and troubleshooting across multiple vendors and platforms.',
      longDescription: 'Comprehensive network automation framework supporting Cisco, Juniper, and Arista devices. Includes configuration management, backup automation, and compliance checking capabilities.',
      githubUrl: 'https://github.com/alexchen/network-automation',
      liveUrl: 'https://network-automation-docs.readthedocs.io',
      stars: 156,
      forks: 78,
      watchers: 89,
      language: 'Python',
      topics: ['network-automation', 'python', 'cisco', 'juniper', 'configuration-management'],
      technologies: ['Python', 'Netmiko', 'NAPALM', 'Ansible', 'Git', 'Jenkins'],
      features: [
        'Multi-vendor support',
        'Configuration backup',
        'Compliance checking',
        'Automated deployment',
        'Rollback capabilities'
      ],
      category: 'Network Engineering'
    },
    {
      title: 'Threat Intelligence Platform',
      description: 'A threat intelligence aggregation platform that collects, processes, and distributes security threat data from multiple sources.',
      longDescription: 'Enterprise-grade threat intelligence platform that aggregates data from various sources including commercial feeds, open source intelligence, and internal security events. Features include automated threat correlation and IOC management.',
      githubUrl: 'https://github.com/alexchen/threat-intel-platform',
      liveUrl: 'https://threat-intel-demo.herokuapp.com',
      stars: 278,
      forks: 112,
      watchers: 198,
      language: 'Python',
      topics: ['threat-intelligence', 'security', 'ioc', 'malware-analysis', 'cyber-threats'],
      technologies: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Celery', 'Elasticsearch'],
      features: [
        'IOC management',
        'Threat correlation',
        'Automated feeds',
        'Risk scoring',
        'API integration'
      ],
      category: 'Threat Intelligence'
    },
    {
      title: 'Cloud Security Compliance',
      description: 'Automated cloud security compliance checking tool for AWS, Azure, and GCP environments with CIS benchmark implementation.',
      longDescription: 'Comprehensive cloud security compliance tool that automatically checks cloud environments against CIS benchmarks and other security frameworks. Supports AWS, Azure, and Google Cloud Platform.',
      githubUrl: 'https://github.com/alexchen/cloud-security-compliance',
      liveUrl: 'https://cloud-compliance-checker.netlify.app',
      stars: 234,
      forks: 98,
      watchers: 167,
      language: 'Go',
      topics: ['cloud-security', 'compliance', 'aws', 'azure', 'gcp', 'cis-benchmarks'],
      technologies: ['Go', 'AWS SDK', 'Azure SDK', 'GCP SDK', 'Docker', 'Kubernetes'],
      features: [
        'Multi-cloud support',
        'CIS benchmarks',
        'Automated scanning',
        'Compliance reporting',
        'Remediation guidance'
      ],
      category: 'Cloud Security'
    }
  ]

  // Helper function to determine category based on repository data
  const getCategoryFromRepo = (repo: GitHubRepo): string => {
    const name = repo.name.toLowerCase()
    const description = (repo.description || '').toLowerCase()
    const topics = repo.topics.map(t => t.toLowerCase())
    
    // Check for security-related keywords
    if (name.includes('security') || description.includes('security') || topics.some(t => t.includes('security'))) {
      if (name.includes('scanner') || name.includes('scan')) return 'Security Tools'
      if (name.includes('siem') || name.includes('monitor')) return 'Security Operations'
      if (name.includes('threat') || name.includes('intel')) return 'Threat Intelligence'
      if (name.includes('cloud') || name.includes('aws') || name.includes('azure')) return 'Cloud Security'
      return 'Security Tools'
    }
    
    // Check for network-related keywords
    if (name.includes('network') || description.includes('network') || topics.some(t => t.includes('network'))) {
      return 'Network Engineering'
    }
    
    // Check for automation
    if (name.includes('auto') || description.includes('automation') || topics.some(t => t.includes('automation'))) {
      return 'Network Engineering'
    }
    
    return 'Development'
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Security Tools':
        return Shield
      case 'Security Architecture':
        return Lock
      case 'Security Operations':
        return Shield
      case 'Network Engineering':
        return Network
      case 'Threat Intelligence':
        return Eye
      case 'Cloud Security':
        return Lock
      case 'Development':
        return Code
      default:
        return Code
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Security Tools':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'Security Architecture':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'Security Operations':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'Network Engineering':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'Threat Intelligence':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'Cloud Security':
        return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200'
      case 'Development':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  // Transform GitHub repo to project format
  const transformRepoToProject = (repo: GitHubRepo) => {
    const category = getCategoryFromRepo(repo)
    return {
      id: repo.id,
      title: repo.name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      description: repo.description || 'No description available',
      githubUrl: repo.html_url,
      liveUrl: repo.homepage,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      watchers: repo.watchers_count,
      language: repo.language || 'Unknown',
      topics: repo.topics,
      category,
      updatedAt: repo.updated_at,
      createdAt: repo.created_at
    }
  }

  // Get projects to display (GitHub repos or fallback)
  const displayProjects = loading || repos.length === 0 ? fallbackProjects : repos.map(transformRepoToProject)
  
  // Type guard to check if project has technologies
  const hasTechnologies = (project: any): project is typeof fallbackProjects[0] => {
    return 'technologies' in project
  }
  
  // Type guard to check if project has features
  const hasFeatures = (project: any): project is typeof fallbackProjects[0] => {
    return 'features' in project
  }
  
  // Type guard to check if project has updatedAt (GitHub repo)
  const hasUpdatedAt = (project: any): project is ReturnType<typeof transformRepoToProject> => {
    return 'updatedAt' in project
  }

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">GitHub Projects</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {loading ? (
              'Loading your latest projects from GitHub...'
            ) : repos.length > 0 ? (
              `Live projects from @${githubUsername} - automatically updated from GitHub`
            ) : (
              'Open source projects showcasing expertise in network security, cybersecurity tools, and infrastructure automation.'
            )}
          </p>
          
          {/* Loading indicator */}
          {loading && (
            <div className="flex items-center justify-center mt-4">
              <Loader2 className="w-6 h-6 animate-spin text-primary-600" />
              <span className="ml-2 text-gray-600 dark:text-gray-400">Fetching repositories...</span>
            </div>
          )}
          
          {/* Error message */}
          {error && (
            <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-red-600 dark:text-red-400 text-sm">
                Unable to fetch live repositories: {error}. Showing sample projects instead.
              </p>
            </div>
          )}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {displayProjects.map((project, index) => {
            const IconComponent = getCategoryIcon(project.category)
            return (
              <div key={index} className="card group hover:shadow-xl transition-all duration-300">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors duration-300">
                      <IconComponent className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {project.language}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(project.category)}`}>
                    {project.category}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* GitHub Stats */}
                <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4" />
                    <span>{project.stars}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <GitFork className="w-4 h-4" />
                    <span>{project.forks}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{project.watchers}</span>
                  </div>
                </div>

                {/* Technologies - Only show for fallback projects */}
                {hasTechnologies(project) && (
                  <div className="mb-4">
                    <h5 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Technologies Used
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech: string, techIndex: number) => (
                        <span
                          key={techIndex}
                          className="bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Features - Only show for fallback projects */}
                {hasFeatures(project) && (
                  <div className="mb-6">
                    <h5 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Key Features
                    </h5>
                    <ul className="space-y-1">
                      {project.features.map((feature: string, featureIndex: number) => (
                        <li key={featureIndex} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                          <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-2 mt-2 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Repository Info for GitHub repos */}
                {hasUpdatedAt(project) && (
                  <div className="mb-6">
                    <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                      <span>Last updated: {new Date(project.updatedAt).toLocaleDateString()}</span>
                      <span>{project.language}</span>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center space-x-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex items-center space-x-2 text-sm"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Code</span>
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center space-x-2 text-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>

                {/* Topics */}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-dark-700">
                  <div className="flex flex-wrap gap-1">
                    {project.topics.map((topic, topicIndex) => (
                      <span
                        key={topicIndex}
                        className="bg-primary-50 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-2 py-1 rounded text-xs"
                      >
                        #{topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* GitHub Profile Link */}
        <div className="text-center mt-12">
          <div className="bg-white dark:bg-dark-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-dark-700">
            <Github className="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {repos.length > 0 ? 'View All Projects' : 'View GitHub Profile'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {repos.length > 0 
                ? `Explore all ${repos.length}+ repositories and contributions on GitHub`
                : 'Explore more open source projects and contributions on GitHub'
              }
            </p>
            <a
              href={`https://github.com/${githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <Github className="w-5 h-5" />
              <span>Visit @{githubUsername}</span>
            </a>
            
            {/* Live update indicator */}
            {repos.length > 0 && (
              <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-green-600 dark:text-green-400">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Live data from GitHub API</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default GitHubProjects
