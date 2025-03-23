import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

// Get the current directory path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to data file
const serversFilePath = path.join(process.cwd(), 'data', 'servers.json');

// Parse GitHub repo URL to extract owner and repo name
function parseGitHubUrl(url) {
  // Handle URLs with tree/main paths
  const isTreePath = url.includes('/tree/main/') || url.includes('/tree/master/');
  
  if (isTreePath) {
    // For URLs like https://github.com/modelcontextprotocol/servers/tree/main/src/puppeteer
    // We only need the base repo: modelcontextprotocol/servers
    const baseUrl = url.split('/tree/')[0];
    const urlPath = new URL(baseUrl).pathname.substring(1); // Remove leading slash
    const [owner, repo] = urlPath.split('/');
    return { owner, repo };
  } else {
    // For regular URLs like https://github.com/owner/repo
    const urlPath = new URL(url).pathname.substring(1); // Remove leading slash
    const [owner, repo] = urlPath.split('/');
    return { owner, repo };
  }
}

// Format the date nicely (e.g., "Updated 2 days ago")
function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) {
    return "Updated today";
  } else if (diffDays === 1) {
    return "Updated yesterday";
  } else if (diffDays < 7) {
    return `Updated ${diffDays} days ago`;
  } else if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return `Updated ${weeks} ${weeks === 1 ? 'week' : 'weeks'} ago`;
  } else if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    return `Updated ${months} ${months === 1 ? 'month' : 'months'} ago`;
  } else {
    const years = Math.floor(diffDays / 365);
    return `Updated ${years} ${years === 1 ? 'year' : 'years'} ago`;
  }
}

// Make request to GitHub API
function makeGitHubRequest(owner, repo) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.github.com',
      path: `/repos/${owner}/${repo}`,
      method: 'GET',
      headers: {
        'User-Agent': 'AwesomeMcpServers',
        'Accept': 'application/vnd.github.v3+json'
      }
    };

    // Add Authorization header if GitHub token is available
    if (process.env.GITHUB_TOKEN) {
      options.headers['Authorization'] = `token ${process.env.GITHUB_TOKEN}`;
      console.log('Using GitHub token for authentication');
    } else {
      console.log('No GitHub token found. Using unauthenticated requests (rate limits apply)');
    }

    const req = https.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        if (res.statusCode === 200) {
          try {
            const parsedData = JSON.parse(data);
            resolve(parsedData);
          } catch (e) {
            reject(new Error(`Failed to parse GitHub API response: ${e.message}`));
          }
        } else if (res.statusCode === 403 && res.headers['x-ratelimit-remaining'] === '0') {
          reject(new Error('GitHub API rate limit exceeded. Please try again later or use a token.'));
        } else if (res.statusCode === 404) {
          reject(new Error(`Repository ${owner}/${repo} not found`));
        } else {
          reject(new Error(`GitHub API returned status code ${res.statusCode}: ${data}`));
        }
      });
    });

    req.on('error', (e) => {
      reject(new Error(`GitHub API request failed: ${e.message}`));
    });

    req.end();
  });
}

// Main function to update GitHub stats
// Takes an optional start and end index to process a subset of servers
async function updateGitHubStats(startIndex = 0, endIndex = -1) {
  try {
    // Load servers data
    const serversData = JSON.parse(fs.readFileSync(serversFilePath, 'utf8'));
    
    // If endIndex is -1 or greater than array length, set it to array length
    if (endIndex === -1 || endIndex >= serversData.length) {
      endIndex = serversData.length;
    }
    
    // Create a slice of servers to process
    const serversToProcess = serversData.slice(startIndex, endIndex);
    
    console.log(`Loaded ${serversData.length} servers from data file`);
    console.log(`Processing servers ${startIndex} to ${endIndex - 1}`);
    console.log('Starting to fetch GitHub stats...');
    
    // Keep track of the number of updated repositories
    let updatedCount = 0;
    let errorCount = 0;
    
    // Process each server in the slice
    for (const server of serversToProcess) {
      const repoUrl = server.repoUrl;
      
      // Skip non-GitHub URLs or placeholder URLs
      if (!repoUrl || !repoUrl.includes('github.com') || repoUrl === '#') {
        console.log(`Skipping ${server.name}: Not a GitHub URL or placeholder`);
        continue;
      }
      
      try {
        // Parse GitHub URL
        const { owner, repo } = parseGitHubUrl(repoUrl);
        console.log(`Fetching stats for ${owner}/${repo}...`);
        
        // Fetch repo data from GitHub API
        const repoData = await makeGitHubRequest(owner, repo);
        
        // Update server data with GitHub stats
        server.stars = repoData.stargazers_count;
        server.forks = repoData.forks_count;
        server.updatedAt = formatDate(repoData.updated_at);
        
        console.log(`Updated ${server.name}: Stars: ${server.stars}, Forks: ${server.forks}, ${server.updatedAt}`);
        updatedCount++;
        
        // Add a delay to respect GitHub's rate limits
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (error) {
        console.error(`Error updating ${server.name}: ${error.message}`);
        errorCount++;
      }
      
      // Update the server in the full data array
      const serverIndex = serversData.findIndex(s => s.name === server.name);
      if (serverIndex !== -1) {
        serversData[serverIndex] = server;
      }
      
      // Save updated data back to file after each server
      // This ensures we don't lose progress if the script is interrupted
      fs.writeFileSync(serversFilePath, JSON.stringify(serversData, null, 2), 'utf8');
    }
    
    console.log('\nSummary:');
    console.log(`Total servers: ${serversData.length}`);
    console.log(`Processed: ${serversToProcess.length}`);
    console.log(`Updated: ${updatedCount}`);
    console.log(`Errors: ${errorCount}`);
    console.log(`Updated data saved to ${serversFilePath}`);
    
  } catch (error) {
    console.error(`Failed to update GitHub stats: ${error.message}`);
  }
}

// Get command line arguments (start and end index)
const args = process.argv.slice(2);
const startIndex = parseInt(args[0]) || 0;
const endIndex = parseInt(args[1]) || startIndex + 5; // Process 5 servers by default

// Run the script
console.log('Starting GitHub stats update script...');
updateGitHubStats(startIndex, endIndex).then(() => {
  console.log('GitHub stats update completed');
}).catch(error => {
  console.error(`GitHub stats update failed: ${error.message}`);
});