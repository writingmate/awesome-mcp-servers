import { Link } from "wouter";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function ClaudeMcpGuide() {
  return (
    <>
      <Seo 
        title="How to Install and Configure MCP Servers for Claude | Ultimate Guide"
        description="Complete step-by-step guide on how to install, configure and use Model Context Protocol (MCP) servers with Claude AI. Learn how to enhance Claude with powerful MCP server integrations."
        canonicalUrl="https://awesomemcpserver.com/claude-mcp-guide"
      />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center">
          <Link href="/" className="text-primary hover:underline flex items-center">
            <i className="fas fa-arrow-left mr-2"></i> Back to Directory
          </Link>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">Ultimate Guide to Installing MCP Servers with Claude</h1>
          
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8">
            <div className="flex">
              <div className="flex-shrink-0">
                <i className="fas fa-info-circle text-blue-500"></i>
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-700">
                  Model Context Protocol (MCP) is currently only available in the Claude desktop application, not in the web version of Claude.
                </p>
              </div>
            </div>
          </div>
          
          <div className="prose prose-lg max-w-none">
            <h2>What are MCP Servers for Claude?</h2>
            <p>
              Model Context Protocol (MCP) servers allow Claude to connect with external tools and access local resources on your device. 
              These specialized MCP server implementations enhance Claude's capabilities by extending its functionality through standardized interfaces. With the right MCP server, Claude can:
            </p>
            
            <ul>
              <li>Access files and data on your device</li>
              <li>Use specialized tools like web browsers, database connectors, and more</li>
              <li>Interact with APIs and external services</li>
              <li>Execute commands and scripts with your permission</li>
            </ul>
            
            <h2>Prerequisites</h2>
            <p>Before you begin, make sure you have:</p>
            <ul>
              <li>The Claude desktop application installed (<a href="https://claude.ai/download" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">download here</a>)</li>
              <li>An Anthropic account with Claude access</li>
              <li>Basic familiarity with command-line tools (for some MCP servers)</li>
            </ul>
            
            <h2>Step 1: Install the Claude Desktop App</h2>
            <p>
              MCP is only available in the Claude desktop application, not the web version. 
              Download and install the desktop application from <a href="https://claude.ai/download" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Claude.ai</a>.
            </p>
            <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
              <div className="flex items-center justify-center">
                <Button asChild className="w-60">
                  <a href="https://claude.ai/download" target="_blank" rel="noopener noreferrer">
                    <i className="fas fa-download mr-2"></i> Download Claude Desktop
                  </a>
                </Button>
              </div>
            </div>
            
            <h2>Step 2: Choose an MCP Server</h2>
            <p>
              Claude supports various MCP servers that provide different functionalities. You can browse the available servers
              in our <Link href="/" className="text-primary hover:underline">MCP Directory</Link> and choose the ones that fit your needs.
            </p>
            <p>
              Some popular MCP servers include:
            </p>
            <ul>
              <li><strong>Web Browsing</strong>: Enables Claude to search the web and access online content</li>
              <li><strong>File System</strong>: Allows Claude to read and write files on your computer</li>
              <li><strong>Database Access</strong>: Connects Claude to databases for data analysis</li>
              <li><strong>Code Interpreter</strong>: Lets Claude run code in various programming languages</li>
            </ul>
            
            <h2>Step 3: Install and Configure the MCP Server</h2>
            <p>
              Most MCP servers can be installed using the following methods:
            </p>
            
            <h3>Method 1: Using npm (for JavaScript-based servers)</h3>
            <div className="bg-gray-800 text-white p-4 rounded-md mb-4 overflow-x-auto">
              <code>npm install -g @anthropic/server-puppeteer</code>
            </div>
            
            <h3>Method 2: Using pip (for Python-based servers)</h3>
            <div className="bg-gray-800 text-white p-4 rounded-md mb-4 overflow-x-auto">
              <code>pip install mcp-browser-server</code>
            </div>
            
            <h3>Method 3: Using Docker</h3>
            <div className="bg-gray-800 text-white p-4 rounded-md mb-4 overflow-x-auto">
              <code>docker pull anthropic/mcp-server-example</code>
              <br />
              <code>docker run -p 8000:8000 anthropic/mcp-server-example</code>
            </div>
            
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6 mt-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <i className="fas fa-exclamation-triangle text-yellow-500"></i>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    Always check the documentation of the specific MCP server you're installing for the most accurate installation instructions.
                    Each server may have different requirements and configuration options.
                  </p>
                </div>
              </div>
            </div>
            
            <h2>Step 4: Launch Your MCP Server</h2>
            <p>
              After installation, you need to start your MCP server process. The exact command depends on which MCP server implementation you installed,
              but most MCP servers can be launched with a simple command:
            </p>
            
            <div className="bg-gray-800 text-white p-4 rounded-md mb-4 overflow-x-auto">
              <code>mcp-server start</code>
              <br />
              <span className="text-gray-400"># or</span>
              <br />
              <code>npx @anthropic/server-puppeteer</code>
              <br />
              <span className="text-gray-400"># or</span>
              <br />
              <code>python -m mcp_browser_server</code>
            </div>
            
            <p>
              The server will typically run on a local port (e.g., <code>http://localhost:8000</code>) and will provide
              information about the available tools and endpoints.
            </p>
            
            <h2>Step 5: Connect Claude to the MCP Server</h2>
            <p>
              Once the MCP server is running, you can connect Claude to it:
            </p>
            
            <ol>
              <li>Open the Claude desktop application</li>
              <li>Start a new conversation or continue an existing one</li>
              <li>Click on the settings icon (gear) in the top-right corner</li>
              <li>Go to "Connections" or "MCP Servers"</li>
              <li>Click "Add Server" and enter the server URL (e.g., <code>http://localhost:8000</code>)</li>
              <li>Verify the connection and review the permissions requested by the server</li>
              <li>Approve the connection if you're comfortable with the permissions</li>
            </ol>
            
            <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 mt-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <i className="fas fa-check-circle text-green-500"></i>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-green-700">
                    When a server is successfully connected, Claude will display the available tools and capabilities.
                    You can then use these tools by asking Claude to perform specific tasks in your conversation.
                  </p>
                </div>
              </div>
            </div>
            
            <h2>Step 6: Using MCP Server Features in Claude</h2>
            <p>
              Once connected to an MCP server, you can take advantage of the specialized MCP server features by simply asking Claude to perform
              tasks using the available tools provided by the MCP server. For example:
            </p>
            
            <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
              <p className="font-medium mb-2">Example prompts:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>"Please search the web for the latest news about artificial intelligence."</li>
                <li>"Can you read the contents of my project.json file and explain what it does?"</li>
                <li>"Execute this Python code to analyze the data in my CSV file."</li>
                <li>"Connect to my database and summarize the user statistics."</li>
              </ul>
            </div>
            
            <h2>Troubleshooting</h2>
            
            <h3>Common Issues:</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold">Connection Failed</h4>
                <p>
                  If Claude fails to connect to the MCP server, check that:
                </p>
                <ul>
                  <li>The server is running and accessible at the provided URL</li>
                  <li>Your firewall or security software is not blocking the connection</li>
                  <li>The server is properly configured and returning valid responses</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold">Permission Errors</h4>
                <p>
                  If you encounter permission issues:
                </p>
                <ul>
                  <li>Make sure you've granted the necessary permissions to the server</li>
                  <li>Check if the server requires elevated privileges to access certain resources</li>
                  <li>Verify that the paths or resources you're trying to access exist and are accessible</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold">Server Crashes or Errors</h4>
                <p>
                  If the MCP server crashes or returns errors:
                </p>
                <ul>
                  <li>Check the server logs for detailed error messages</li>
                  <li>Make sure you're using a compatible version of the server with your Claude desktop app</li>
                  <li>Restart the server and try connecting again</li>
                </ul>
              </div>
            </div>
            
            <h2>Additional Resources</h2>
            <ul>
              <li><a href="https://modelcontextprotocol.io/docs" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Official MCP Documentation</a></li>
              <li><a href="https://github.com/modelcontextprotocol/awesome-mcp-servers" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Awesome MCP Servers Repository</a></li>
              <li><a href="https://anthropic.com/news/claude-desktop-app" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Claude Desktop App Announcement</a></li>
            </ul>
          </div>
          
          <Separator className="my-8" />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <Link href="/">
              <Button variant="outline">
                <i className="fas fa-arrow-left mr-2"></i> Back to MCP Server Directory
              </Button>
            </Link>
            <a href="https://github.com/modelcontextprotocol/awesome-mcp-servers" target="_blank" rel="noopener noreferrer">
              <Button>
                <i className="fab fa-github mr-2"></i> Explore MCP Servers on GitHub
              </Button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}