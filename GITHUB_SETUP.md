# GitHub Integration Setup

This portfolio automatically fetches and displays your GitHub repositories in the Projects section. Here's how to set it up:

## Quick Setup

1. **Update your GitHub username** in `config/github.ts`:
   ```typescript
   export const githubConfig = {
     username: 'your-actual-github-username', // Replace this!
     // ... rest of config
   }
   ```

2. **That's it!** Your repositories will automatically appear on your portfolio.

## Advanced Configuration

### GitHub Personal Access Token (Optional)

For higher API rate limits and access to private repositories, you can use a GitHub Personal Access Token:

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate a new token with `public_repo` scope
3. Add it to your environment variables:
   ```bash
   # Create .env.local file
   echo "GITHUB_TOKEN=your_token_here" >> .env.local
   ```

### Customize Repository Display

Edit `config/github.ts` to customize:

```typescript
export const githubConfig = {
  username: 'your-username',
  
  display: {
    maxRepos: 8, // Show more/fewer repositories
    sortBy: 'stars', // Sort by: 'updated', 'created', 'stars', 'name'
    includeForks: false, // Include forked repositories
    includeArchived: false, // Include archived repositories
  },
  
  // Customize automatic categorization
  categories: {
    keywords: {
      'Security Tools': ['security', 'scanner', 'scan'],
      'Web Development': ['web', 'react', 'nextjs'],
      'DevOps': ['docker', 'kubernetes', 'ci-cd'],
      // Add your own categories...
    }
  }
}
```

## How It Works

1. **Automatic Fetching**: The component fetches your repositories using GitHub's public API
2. **Smart Categorization**: Repositories are automatically categorized based on name, description, and topics
3. **Live Updates**: Repository stats (stars, forks, watchers) are fetched in real-time
4. **Fallback Support**: If the API fails, it shows sample projects instead
5. **Responsive Design**: Works perfectly on all devices

## Features

- ✅ **Real-time Data**: Repository stats update automatically
- ✅ **Smart Categories**: Automatic categorization based on repository content
- ✅ **Loading States**: Smooth loading indicators
- ✅ **Error Handling**: Graceful fallback if API fails
- ✅ **Responsive**: Works on all screen sizes
- ✅ **SEO Friendly**: Proper meta tags and structure

## Troubleshooting

### Repositories Not Showing?

1. **Check your username**: Make sure it's correct in `config/github.ts`
2. **Check repository visibility**: Only public repositories are shown by default
3. **Check network**: Ensure you can access `api.github.com`
4. **Check browser console**: Look for any error messages

### Rate Limit Issues?

1. **Use a GitHub token**: Add `GITHUB_TOKEN` to your environment variables
2. **Reduce requests**: Lower `maxRepos` in the config
3. **Check rate limits**: Visit `https://api.github.com/rate_limit` to see your current usage

### Customization

- **Change colors**: Edit the category colors in `getCategoryColor()` function
- **Add categories**: Update the `categories.keywords` object
- **Modify layout**: Edit the JSX structure in the component
- **Add features**: Extend the GitHub API calls to fetch more data

## API Endpoints Used

- `GET /users/{username}/repos` - Fetch user repositories
- Public GitHub API (no authentication required for basic usage)
- Rate limit: 60 requests/hour without token, 5000/hour with token

## Support

If you encounter any issues:
1. Check the browser console for errors
2. Verify your GitHub username is correct
3. Ensure your repositories are public (if not using a token)
4. Check your internet connection

The integration is designed to be robust and will gracefully handle most error conditions.
