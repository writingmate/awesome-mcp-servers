import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface FilterBarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  sortOption: string;
  onSortChange: (sortOption: string) => void;
}

const FilterBar = ({ activeFilter, onFilterChange, sortOption, onSortChange }: FilterBarProps) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button 
            className={`filter-btn px-3 py-1.5 text-sm font-medium rounded-md ${activeFilter === 'all' ? 'bg-primary text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-light'}`}
            onClick={() => onFilterChange('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn px-3 py-1.5 text-sm font-medium rounded-md ${activeFilter === 'official' ? 'bg-primary text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-light'}`}
            onClick={() => onFilterChange('official')}
          >
            Official
          </button>
          <button 
            className={`filter-btn px-3 py-1.5 text-sm font-medium rounded-md ${activeFilter === 'python' ? 'bg-primary text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-light'}`}
            onClick={() => onFilterChange('python')}
          >
            <i className="fab fa-python mr-1"></i> Python
          </button>
          <button 
            className={`filter-btn px-3 py-1.5 text-sm font-medium rounded-md ${activeFilter === 'typescript' ? 'bg-primary text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-light'}`}
            onClick={() => onFilterChange('typescript')}
          >
            <i className="fab fa-js mr-1"></i> TypeScript
          </button>
          <button 
            className={`filter-btn px-3 py-1.5 text-sm font-medium rounded-md ${activeFilter === 'cloud' ? 'bg-primary text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-light'}`}
            onClick={() => onFilterChange('cloud')}
          >
            <i className="fas fa-cloud mr-1"></i> Cloud
          </button>
          <button 
            className={`filter-btn px-3 py-1.5 text-sm font-medium rounded-md ${activeFilter === 'local' ? 'bg-primary text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-light'}`}
            onClick={() => onFilterChange('local')}
          >
            <i className="fas fa-home mr-1"></i> Local
          </button>
        </div>
        <div className="flex items-center">
          <label htmlFor="sort-select" className="text-sm font-medium text-gray-700 mr-2">Sort by:</label>
          <Select value={sortOption} onValueChange={onSortChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Popularity</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="name">Name (A-Z)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
