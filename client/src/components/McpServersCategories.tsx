import { Separator } from "@/components/ui/separator";

const McpServersCategories = () => {
  const categories = [
    { icon: "📂", name: "File Systems", key: "file-systems" },
    { icon: "🔄", name: "Version Control", key: "version-control" },
    { icon: "☁️", name: "Cloud Storage", key: "cloud-storage" },
    { icon: "🗄️", name: "Databases", key: "databases" },
    { icon: "💬", name: "Communication", key: "communication" },
    { icon: "📈", name: "Monitoring", key: "monitoring" },
    { icon: "🔍", name: "Search & Web", key: "search-web" },
    { icon: "🗺️", name: "Location Services", key: "location-services" },
    { icon: "🎯", name: "Marketing", key: "marketing" },
    { icon: "📝", name: "Note Taking", key: "note-taking" },
    { icon: "⚡", name: "Cloud Platforms", key: "cloud-platforms" },
    { icon: "⚙️", name: "Workflow Automation", key: "workflow-automation" },
    { icon: "🤖", name: "System Automation", key: "system-automation" },
    { icon: "📱", name: "Social Media", key: "social-media" },
    { icon: "💹", name: "Finance", key: "finance" },
    { icon: "🧬", name: "Research & Data", key: "research-data" },
    { icon: "🤝", name: "AI Services", key: "ai-services" },
    { icon: "📦", name: "Virtualization", key: "virtualization" },
    { icon: "💻", name: "Development Tools", key: "development-tools" },
    { icon: "📊", name: "Data Visualization", key: "data-visualization" },
    { icon: "🆔", name: "Identity", key: "identity" },
  ];

  const supportedClients = [
    { name: "Claude Desktop", icon: "https://claude.ai/favicon.ico" },
    { name: "Zed Editor", icon: "https://zed.dev/_next/static/media/zed-logo.11b2d662.png" },
    { name: "Sourcegraph Cody", icon: "https://storage.googleapis.com/sourcegraph-assets/docs/images/cody/cody-logomark-default.svg" },
    { name: "Continue", icon: "https://cdn.prod.website-files.com/663e06c56841363663ffbbcf/664c918ec47bacdd3acdc167_favicon%408x.png" },
    { name: "GPT Computer Assistant", icon: "https://github.com/user-attachments/assets/211d0c2b-04de-471e-b1ed-97da94a58d82" },
    { name: "LibreChat", icon: "https://raw.githubusercontent.com/danny-avila/LibreChat/0855677a36d76cafa5e064b7e346eb3f74c6af2a/client/public/assets/logo.svg" },
    { name: "Cursor", icon: "https://cursor.com/favicon.ico" },
    { name: "Enconvo", icon: "https://www.enconvo.com/favicon.ico" },
    { name: "Goose", icon: "https://block.github.io/goose/img/logo_light.png" },
  ];

  // Example highlighted servers for each category
  const highlightedServers = {
    "file-systems": [
      { name: "Backup", icon: "https://cdn.simpleicons.org/files/4CAF50" },
      { name: "FileSystem", icon: "https://cdn.simpleicons.org/files/2196F3" },
      { name: "Everything Search", icon: "https://cdn.simpleicons.org/files/4CAF50" },
    ],
    "version-control": [
      { name: "GitHub", icon: "https://cdn.simpleicons.org/github/8A8A8A" },
      { name: "GitLab", icon: "https://cdn.simpleicons.org/gitlab/FC6D26" },
      { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
    ],
    "databases": [
      { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/5865F2" },
      { name: "SQLite", icon: "https://cdn.simpleicons.org/sqlite/0F80CC" },
      { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248" },
    ],
    "communication": [
      { name: "Slack", icon: "https://cdn.simpleicons.org/slack/E01E5A" },
      { name: "Linear", icon: "https://cdn.simpleicons.org/linear/5E6AD2" },
    ],
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
      <h2 className="text-xl font-bold mb-4">MCP Server Categories & Types</h2>
      <p className="text-gray-600 mb-6">
        Model Context Protocol (MCP) servers enable AI models to securely interact with local and remote resources. Our directory lists a wide variety of MCP servers across numerous categories to help you find the perfect MCP server implementation for your needs.
      </p>

      <h3 className="text-lg font-semibold mb-3">MCP Server-Compatible Clients</h3>
      <div className="flex flex-wrap gap-3 mb-6">
        {supportedClients.map((client) => (
          <div key={client.name} className="flex items-center bg-gray-50 rounded-full px-3 py-1 text-sm">
            <img src={client.icon} alt={client.name} className="w-4 h-4 mr-2" />
            <span>{client.name}</span>
          </div>
        ))}
      </div>

      <Separator className="my-4" />

      <h3 className="text-lg font-semibold mb-3">MCP Server Categories</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
        {categories.map((category) => (
          <div key={category.key} className="flex items-center bg-gray-50 rounded-md px-3 py-2">
            <span className="mr-2">{category.icon}</span>
            <span className="text-sm">{category.name}</span>
          </div>
        ))}
      </div>

      <Separator className="my-4" />

      <h3 className="text-lg font-semibold mb-3">Popular MCP Servers by Category</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(highlightedServers).map(([category, servers]) => {
          const categoryInfo = categories.find(cat => cat.key === category);
          return (
            <div key={category} className="border rounded-md p-4">
              <div className="flex items-center mb-3">
                <span className="text-xl mr-2">{categoryInfo?.icon}</span>
                <h4 className="font-medium">{categoryInfo?.name}</h4>
              </div>
              <div className="space-y-2">
                {servers.map(server => (
                  <div key={server.name} className="flex items-center text-sm">
                    <img src={server.icon} alt={server.name} className="w-4 h-4 mr-2" />
                    <span>{server.name}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 text-center">
        <a 
          href="https://github.com/modelcontextprotocol/awesome-mcp-servers" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-primary hover:underline inline-flex items-center"
        >
          <i className="fab fa-github mr-1"></i>
          Explore official Awesome MCP Servers directory on GitHub
        </a>
      </div>
    </div>
  );
};

export default McpServersCategories;