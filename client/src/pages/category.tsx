import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Server } from "@shared/schema";
import { Redirect } from "wouter";
import CategorySidebar from "@/components/CategorySidebar";
import FilterBar from "@/components/FilterBar";
import ServerCard from "@/components/ServerCard";
import Pagination from "@/components/Pagination";
import Seo from "@/components/Seo";
import McpServersCategories from "@/components/McpServersCategories";
import { useServerFilter } from "@/hooks/use-servers";

interface CategoryProps {
  slug: string;
  openServerModal: (server: Server) => void;
}

export default function Category({ slug, openServerModal }: CategoryProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortOption, setSortOption] = useState("popular");
  
  const itemsPerPage = 9;

  // Fetch category
  const { data: categoryData, isLoading: categoryLoading, error: categoryError } = useQuery<{
    servers: Server[],
    category: {
      id: number;
      name: string;
      description: string;
      slug: string;
      icon: string;
      count: number | null;
    }
  }>({
    queryKey: [`/api/categories/${slug}`],
  });

  // Redirect to home if category doesn't exist
  if (categoryError && !categoryLoading) {
    return <Redirect to="/" />;
  }

  // Get servers from the category data
  const servers = categoryData?.servers || [];
  const category = categoryData?.category;
  
  // Apply filters to servers
  const filteredServers = useServerFilter(servers, {
    search,
    filter: activeFilter,
    sort: sortOption
  });
  
  // Paginate servers
  const paginatedServers = filteredServers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  
  const totalPages = Math.ceil(filteredServers.length / itemsPerPage);

  return (
    <>
      {category && (
        <Seo
          title={`${category.name} MCP Servers - Best Model Context Protocol Implementations`}
          description={`Discover optimized ${category.name.toLowerCase()} MCP servers for your AI applications. Browse and compare performance, features, and compatibility of these Model Context Protocol server implementations.`}
          canonicalUrl={`https://awesomemcpserver.com/category/${slug}`}
        />
      )}
      
      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <CategorySidebar 
          activeCategory={slug}
        />
        
        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h1 className="text-2xl font-bold mb-2">
              {categoryLoading ? "Loading..." : `${category?.name || "Category"} MCP Servers`}
            </h1>
            <p className="text-gray-600 mb-4">
              {categoryLoading ? "Loading description..." : category?.description}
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
              {categoryLoading ? "Loading..." : category?.name} <span className="text-gray-500 text-lg font-normal">({filteredServers.length})</span>
            </h2>
            <p id="category-description" className="text-gray-600">
              {filteredServers.length === 0 
                ? "No MCP servers found in this category with the current filters. Try adjusting your search criteria to discover compatible MCP servers." 
                : `Showing ${filteredServers.length} MCP servers in this category. These specialized MCP servers are optimized for ${category?.name.toLowerCase() || ''} operations.`}
            </p>
          </div>

          {/* Server Cards */}
          {categoryLoading ? (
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
              <p className="text-gray-600">Try adjusting your search criteria or filters to discover MCP servers in this category</p>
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
