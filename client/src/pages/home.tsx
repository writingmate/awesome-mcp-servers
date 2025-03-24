import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Server } from "@shared/schema";
import CategorySidebar from "@/components/CategorySidebar";
import FilterBar from "@/components/FilterBar";
import ServerCard from "@/components/ServerCard";
import Pagination from "@/components/Pagination";
import Seo from "@/components/Seo";
import McpServersCategories from "@/components/McpServersCategories";
import { useServerFilter } from "@/hooks/use-servers";

interface HomeProps {
  openServerModal: (server: Server) => void;
}

export default function Home({ openServerModal }: HomeProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortOption, setSortOption] = useState("popular");
  
  const itemsPerPage = 9;

  // Fetch all servers
  const { data: servers = [], isLoading } = useQuery<Server[]>({
    queryKey: ["/api/servers"],
  });
  
  // Apply filters to servers
  const filteredServers = useServerFilter(servers as Server[], {
    search,
    category: activeCategory,
    filter: activeFilter,
    sort: sortOption
  });
  
  // Paginate servers
  const paginatedServers = filteredServers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  
  const totalPages = Math.ceil(filteredServers.length / itemsPerPage);
  
  // Get the current category's name and description
  const categoryTitle = activeCategory === "all" 
    ? "All Servers" 
    : activeCategory.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  
  const categoryDescription = activeCategory === "all"
    ? "Showing all available MCP servers across all categories. Browse our complete MCP server collection below."
    : filteredServers.length > 0
      ? `Showing ${filteredServers.length} ${categoryTitle} MCP servers optimized for ${categoryTitle.toLowerCase()} operations.`
      : "No MCP servers found in this category. Try another category or check back later for new MCP servers.";

  return (
    <>
      <Seo
        title="MCP Server Directory | Find and Compare Model Context Protocol Servers"
        description="Discover the best MCP servers for AI applications. Our curated directory helps you find, compare and choose the perfect Model Context Protocol server implementation for your AI needs."
        canonicalUrl="https://awesomemcpserver.com"
      />
      
      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <CategorySidebar 
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        
        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h1 className="text-2xl font-bold mb-2">MCP Server Directory: Find Your Ideal MCP Server</h1>
            <p className="text-gray-600 mb-4">
              Browse our comprehensive directory of MCP servers to find the perfect tools for enhancing your AI models. Compare MCP servers by category, features, and GitHub stats to make the best choice for your specific AI integration needs.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <a href="https://github.com/topics/mcp-server" className="inline-flex items-center text-primary hover:underline">
                <i className="fab fa-github mr-1"></i> GitHub Topic
              </a>
              <span className="text-gray-400">•</span>
              <a href="https://modelcontextprotocol.io/docs" className="inline-flex items-center text-primary hover:underline">
                <i className="fas fa-book mr-1"></i> Documentation
              </a>
              <span className="text-gray-400">•</span>
              <a href="https://discord.com/invite/6p8VbTGEHU" className="inline-flex items-center text-primary hover:underline">
                <i className="fab fa-discord mr-1"></i> Discord Community
              </a>
            </div>
          </div>
          
          {/* Claude MCP Guide Banner */}
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg shadow-md p-6 mb-6 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-4 md:mb-0 md:mr-6">
                <h2 className="text-xl md:text-2xl font-bold mb-2">Set Up Your MCP Server with Claude</h2>
                <p className="text-white/90 mb-2">
                  Learn how to install and configure the best MCP servers with Claude's desktop application to unlock powerful AI capabilities and tool integrations.
                </p>
                <div className="flex items-center text-white/80">
                  <i className="fas fa-check-circle mr-2"></i>
                  <span>Complete MCP server installation guide</span>
                </div>
              </div>
              <Link href="/claude-mcp-guide" className="bg-white text-indigo-600 hover:bg-indigo-50 px-6 py-2 rounded-md font-medium transition-colors duration-200 flex items-center whitespace-nowrap">
                <i className="fas fa-book-open mr-2"></i>
                MCP Server Setup Guide
                <i className="fas fa-arrow-right ml-2"></i>
              </Link>
            </div>
          </div>

          {/* Filter and Sort Controls */}
          <FilterBar 
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            sortOption={sortOption}
            onSortChange={setSortOption}
          />

          {/* Category Header */}
          <div id="category-header" className="mb-4">
            <h2 className="text-xl font-bold mb-2">
              {categoryTitle} <span className="text-gray-500 text-lg font-normal">({filteredServers.length})</span>
            </h2>
            <p id="category-description" className="text-gray-600">{categoryDescription}</p>
          </div>

          {/* Server Cards */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-5/6 mb-4"></div>
                  <div className="flex gap-1 mb-3">
                    <div className="h-5 w-16 bg-gray-200 rounded"></div>
                    <div className="h-5 w-16 bg-gray-200 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredServers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {paginatedServers.map((server) => (
                <ServerCard 
                  key={server.id} 
                  server={server} 
                  onClick={() => openServerModal(server)} 
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <h3 className="text-lg font-medium text-gray-700">No MCP Servers Found</h3>
              <p className="text-gray-600">Try adjusting your search or filters to discover compatible MCP server implementations</p>
            </div>
          )}

          {/* Pagination */}
          {filteredServers.length > itemsPerPage && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
          
          {/* MCP Servers Categories */}
          <McpServersCategories />
        </div>
      </div>
    </>
  );
}
