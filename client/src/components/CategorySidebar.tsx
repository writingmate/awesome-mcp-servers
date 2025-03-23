import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Category } from "@shared/schema";

interface CategorySidebarProps {
  activeCategory?: string;
  onCategoryChange?: (category: string) => void;
}

const CategorySidebar = ({ activeCategory = "all", onCategoryChange }: CategorySidebarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const { data: categories = [], isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  // Close the menu when changing categories on mobile
  const handleCategoryClick = (slug: string) => {
    if (onCategoryChange) {
      onCategoryChange(slug);
    }
    setMobileMenuOpen(false);
  };

  return (
    <aside className="w-full md:w-64 md:flex-shrink-0 mb-6 md:mb-0 md:mr-6">
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Categories</h2>
          <button 
            className="md:hidden text-gray-600 hover:text-dark"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
        
        <div className={`${mobileMenuOpen ? 'block' : 'hidden'} md:block`}>
          <div className="space-y-2">
            {onCategoryChange ? (
              <button 
                data-category="all" 
                className={`category-btn w-full flex items-center px-3 py-2 rounded-md text-sm font-medium 
                  ${activeCategory === 'all' ? 'bg-primary text-white' : 'text-gray-700 hover:bg-light'}`}
                onClick={() => handleCategoryClick('all')}
              >
                <i className="fas fa-globe mr-2"></i>
                <span>All Servers</span>
                <span className={`ml-auto ${activeCategory === 'all' ? 'bg-white text-primary' : 'bg-gray-100 text-gray-600'} text-xs font-semibold rounded-full px-2 py-0.5`}>
                  {isLoading ? '...' : categories.reduce((acc, cat) => acc + cat.count, 0)}
                </span>
              </button>
            ) : (
              <Link 
                href="/" 
                className={`category-btn w-full flex items-center px-3 py-2 rounded-md text-sm font-medium 
                  ${activeCategory === 'all' ? 'bg-primary text-white' : 'text-gray-700 hover:bg-light'}`}
              >
                <i className="fas fa-globe mr-2"></i>
                <span>All Servers</span>
                <span className={`ml-auto ${activeCategory === 'all' ? 'bg-white text-primary' : 'bg-gray-100 text-gray-600'} text-xs font-semibold rounded-full px-2 py-0.5`}>
                  {isLoading ? '...' : categories.reduce((acc, cat) => acc + cat.count, 0)}
                </span>
              </Link>
            )}
            
            {isLoading ? (
              <div className="animate-pulse space-y-2">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-10 bg-gray-100 rounded-md"></div>
                ))}
              </div>
            ) : (
              categories.map((category) => (
                onCategoryChange ? (
                  <button
                    key={category.id}
                    data-category={category.slug}
                    className={`category-btn w-full text-left flex items-center px-3 py-2 rounded-md text-sm font-medium 
                      ${activeCategory === category.slug ? 'bg-primary text-white' : 'text-gray-700 hover:bg-light'}`}
                    onClick={() => handleCategoryClick(category.slug)}
                  >
                    <i className={`fas ${category.icon} mr-2`}></i>
                    <span>{category.name}</span>
                    <span className={`ml-auto ${activeCategory === category.slug ? 'bg-white text-primary' : 'bg-gray-100 text-gray-600'} text-xs font-semibold rounded-full px-2 py-0.5`}>
                      {category.count}
                    </span>
                  </button>
                ) : (
                  <Link
                    key={category.id}
                    href={`/category/${category.slug}`}
                    className={`category-btn w-full text-left flex items-center px-3 py-2 rounded-md text-sm font-medium 
                      ${activeCategory === category.slug ? 'bg-primary text-white' : 'text-gray-700 hover:bg-light'}`}
                  >
                    <i className={`fas ${category.icon} mr-2`}></i>
                    <span>{category.name}</span>
                    <span className={`ml-auto ${activeCategory === category.slug ? 'bg-white text-primary' : 'bg-gray-100 text-gray-600'} text-xs font-semibold rounded-full px-2 py-0.5`}>
                      {category.count}
                    </span>
                  </Link>
                )
              ))
            )}
          </div>
          
          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Legend</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center">
                <span className="inline-flex items-center justify-center w-5 h-5 bg-blue-100 text-blue-600 rounded-md mr-2">
                  <i className="fab fa-python text-xs"></i>
                </span>
                <span>Python</span>
              </div>
              <div className="flex items-center">
                <span className="inline-flex items-center justify-center w-5 h-5 bg-yellow-100 text-yellow-600 rounded-md mr-2">
                  <i className="fab fa-js text-xs"></i>
                </span>
                <span>TypeScript</span>
              </div>
              <div className="flex items-center">
                <span className="inline-flex items-center justify-center w-5 h-5 bg-teal-100 text-teal-600 rounded-md mr-2">
                  <i className="fab fa-golang text-xs"></i>
                </span>
                <span>Go</span>
              </div>
              <div className="flex items-center">
                <span className="inline-flex items-center justify-center w-5 h-5 bg-orange-100 text-orange-600 rounded-md mr-2">
                  <i className="fab fa-rust text-xs"></i>
                </span>
                <span>Rust</span>
              </div>
            </div>
            <div className="mt-2 space-y-2 text-sm">
              <div className="flex items-center">
                <span className="inline-flex items-center justify-center w-5 h-5 bg-indigo-100 text-indigo-600 rounded-md mr-2">
                  <i className="fas fa-cloud text-xs"></i>
                </span>
                <span>Cloud Service</span>
              </div>
              <div className="flex items-center">
                <span className="inline-flex items-center justify-center w-5 h-5 bg-green-100 text-green-600 rounded-md mr-2">
                  <i className="fas fa-home text-xs"></i>
                </span>
                <span>Local Service</span>
              </div>
              <div className="flex items-center mt-2">
                <span className="inline-flex items-center justify-center w-5 h-5 bg-yellow-50 text-yellow-500 rounded-md mr-2">
                  <i className="fas fa-medal text-xs"></i>
                </span>
                <span>Official Implementation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default CategorySidebar;
