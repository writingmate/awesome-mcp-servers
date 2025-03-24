import { Link } from "wouter";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">MCP Directory</h3>
            <p className="text-gray-600 text-sm">
              A comprehensive directory of Model Context Protocol (MCP) servers for AI model integrations and extensions.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/claude-mcp-guide" className="text-gray-600 hover:text-primary">Claude MCP Installation Guide</Link></li>
              <li><a href="https://modelcontextprotocol.io/docs" className="text-gray-600 hover:text-primary">MCP Documentation</a></li>
              <li><a href="https://modelcontextprotocol.io/guides/getting-started" className="text-gray-600 hover:text-primary">Getting Started Guide</a></li>
              <li><a href="https://modelcontextprotocol.io/specification" className="text-gray-600 hover:text-primary">MCP Protocol Specification</a></li>
              <li><a href="https://github.com/modelcontextprotocol/awesome-mcp-servers/blob/main/CONTRIBUTING.md" className="text-gray-600 hover:text-primary">Submit a Server</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Community</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="https://github.com/modelcontextprotocol/awesome-mcp-servers" className="text-gray-600 hover:text-primary">GitHub Repository</a></li>
              <li><a href="https://discord.com/invite/6p8VbTGEHU" className="text-gray-600 hover:text-primary">Discord Community</a></li>
              <li><a href="https://www.reddit.com/r/mcp/" className="text-gray-600 hover:text-primary">Reddit Community</a></li>
              <li><a href="https://twitter.com/mcpprotocol" className="text-gray-600 hover:text-primary">Twitter</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>
            <p className="text-gray-600 text-sm mb-4">
              Subscribe to receive updates on new MCP servers and features.
            </p>
            <div className="flex">
              <input type="email" placeholder="Your email" className="px-3 py-2 border border-gray-300 rounded-l-md w-full focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
              <button className="px-4 py-2 bg-primary text-white rounded-r-md hover:bg-primary-dark">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-600 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} MCP Directory. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a href="https://github.com/modelcontextprotocol/awesome-mcp-servers" className="text-gray-500 hover:text-primary">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://discord.com/invite/6p8VbTGEHU" className="text-gray-500 hover:text-primary">
              <i className="fab fa-discord"></i>
            </a>
            <a href="https://twitter.com/mcpprotocol" className="text-gray-500 hover:text-primary">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://www.reddit.com/r/mcp/" className="text-gray-500 hover:text-primary">
              <i className="fab fa-reddit"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
