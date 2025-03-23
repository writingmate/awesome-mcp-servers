interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  // Generate array of page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    
    // Always show first page
    pages.push(1);
    
    // Show pages around current page
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i);
    }
    
    // Always show last page
    if (totalPages > 1) {
      pages.push(totalPages);
    }
    
    // Return unique sorted page numbers
    return [...new Set(pages)].sort((a, b) => a - b);
  };
  
  const pageNumbers = getPageNumbers();
  
  // Calculate the total number of servers
  const totalServers = totalPages * 9; // Assuming 9 servers per page
  const startItem = (currentPage - 1) * 9 + 1;
  const endItem = Math.min(currentPage * 9, totalServers);
  
  return (
    <div className="flex items-center justify-between mt-6 mb-8">
      <div className="text-sm text-gray-600">
        Showing {startItem}-{endItem} of {totalServers} servers
      </div>
      <div className="flex space-x-1">
        {/* Previous page button */}
        {currentPage > 1 && (
          <button
            className="px-3 py-1 rounded-md text-sm font-medium bg-white border border-gray-300 text-gray-700 hover:bg-light"
            onClick={() => onPageChange(currentPage - 1)}
          >
            <i className="fas fa-chevron-left"></i>
          </button>
        )}
        
        {/* Page numbers */}
        {pageNumbers.map((pageNumber, index) => {
          // Add an ellipsis if there's a gap in page numbers
          const showEllipsis = index > 0 && pageNumber > pageNumbers[index - 1] + 1;
          
          return (
            <div key={pageNumber}>
              {showEllipsis && (
                <button className="px-3 py-1 rounded-md text-sm font-medium bg-white border border-gray-300 text-gray-700">
                  <i className="fas fa-ellipsis-h"></i>
                </button>
              )}
              <button
                className={`px-3 py-1 rounded-md text-sm font-medium ${
                  pageNumber === currentPage
                    ? "bg-primary text-white"
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-light"
                }`}
                onClick={() => onPageChange(pageNumber)}
              >
                {pageNumber}
              </button>
            </div>
          );
        })}
        
        {/* Next page button */}
        {currentPage < totalPages && (
          <button
            className="px-3 py-1 rounded-md text-sm font-medium bg-white border border-gray-300 text-gray-700 hover:bg-light"
            onClick={() => onPageChange(currentPage + 1)}
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        )}
      </div>
    </div>
  );
};

export default Pagination;
