// GitHub Configuration
export const githubConfig = {
  // Replace 'your-github-username' with your actual GitHub username
  username: 'your-github-username', // TODO: Update this with your actual GitHub username
  
  // GitHub API settings
  api: {
    baseUrl: 'https://api.github.com',
    // Note: For higher rate limits, you can use a personal access token
    // Add it to your environment variables as GITHUB_TOKEN
    token: process.env.GITHUB_TOKEN || undefined,
  },
  
  // Repository display settings
  display: {
    maxRepos: 6, // Maximum number of repositories to display
    sortBy: 'updated', // Sort repositories by: 'updated', 'created', 'stars', 'name'
    includeForks: false, // Include forked repositories
    includeArchived: false, // Include archived repositories
  },
  
  // Category mapping for automatic categorization
  categories: {
    keywords: {
      'Security Tools': ['security', 'scanner', 'scan', 'vulnerability', 'pentest'],
      'Security Operations': ['siem', 'monitor', 'incident', 'response', 'forensics'],
      'Threat Intelligence': ['threat', 'intel', 'ioc', 'malware', 'analysis'],
      'Cloud Security': ['cloud', 'aws', 'azure', 'gcp', 'terraform'],
      'Network Engineering': ['network', 'routing', 'switching', 'automation', 'cisco'],
      'Development': ['web', 'app', 'api', 'frontend', 'backend', 'mobile'],
    }
  }
}

export default githubConfig
