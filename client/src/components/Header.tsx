import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Input } from "@/components/ui/input";
import { useQuery } from "@tanstack/react-query";

const Header = () => {
  const [searchValue, setSearchValue] = useState("");
  const [, navigate] = useLocation();
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/?search=${encodeURIComponent(searchValue.trim())}`);
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center mb-3 md:mb-0">
          <Link href="/" className="flex items-center">
            <svg className="h-8 w-8 text-primary mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
            <span className="text-xl font-semibold text-dark">MCP Server Directory</span>
          </Link>
          <div className="hidden md:flex ml-6 space-x-1">
            <Link href="/" className="px-3 py-2 rounded-md text-sm font-medium text-primary hover:bg-light">MCP Server List</Link>
            <Link href="/claude-mcp-guide" className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-light">
              <i className="fas fa-book-open mr-1"></i> Claude MCP Server Guide
            </Link>
            <a href="https://github.com/modelcontextprotocol/awesome-mcp-servers" className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-light">MCP GitHub</a>
            <a href="https://discord.com/invite/6p8VbTGEHU" className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-light">MCP Community</a>
          </div>
        </div>
        <div className="w-full md:w-auto">
          <form onSubmit={handleSearch} className="relative">
            <Input
              type="text"
              placeholder="Search MCP servers..."
              className="w-full md:w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <i className="fas fa-search text-gray-400"></i>
            </div>
          </form>
        </div>
      </div>
    </header>
  );
};

export default Header;
