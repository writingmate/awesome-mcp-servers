import { Server } from "@shared/schema";

export const filterTypes = [
  { id: 'all', label: 'All', icon: null },
  { id: 'official', label: 'Official', icon: null },
  { id: 'python', label: 'Python', icon: 'fab fa-python' },
  { id: 'typescript', label: 'TypeScript', icon: 'fab fa-js' },
  { id: 'go', label: 'Go', icon: 'fab fa-golang' },
  { id: 'rust', label: 'Rust', icon: 'fab fa-rust' },
  { id: 'cloud', label: 'Cloud', icon: 'fas fa-cloud' },
  { id: 'local', label: 'Local', icon: 'fas fa-home' },
] as const;

export type FilterType = typeof filterTypes[number]['id'];

// Apply a filter to a list of servers
export function applyFilter(servers: Server[], filter: string): Server[] {
  if (filter === 'all') {
    return servers;
  }
  
  switch (filter) {
    case 'official':
      return servers.filter(server => server.isOfficial);
    
    case 'python':
    case 'typescript':
    case 'go':
    case 'rust':
      return servers.filter(server => server.language === filter);
    
    case 'cloud':
      return servers.filter(server => server.scope === 'cloud' || server.scope === 'both');
    
    case 'local':
      return servers.filter(server => server.scope === 'local' || server.scope === 'both');
    
    default:
      return servers;
  }
}

export const sortOptions = [
  { id: 'popular', label: 'Popularity' },
  { id: 'newest', label: 'Newest' },
  { id: 'name', label: 'Name (A-Z)' },
] as const;

export type SortType = typeof sortOptions[number]['id'];

// Sort a list of servers
export function sortServers(servers: Server[], sortBy: string): Server[] {
  const sortedServers = [...servers];
  
  switch (sortBy) {
    case 'popular':
      return sortedServers.sort((a, b) => b.stars - a.stars);
    
    case 'newest':
      return sortedServers.sort((a, b) => {
        // Parse days/weeks from text like "Updated X days ago"
        const getTimeValue = (text?: string) => {
          if (!text) return Number.MAX_SAFE_INTEGER;
          
          const days = text.match(/(\d+) day/);
          const weeks = text.match(/(\d+) week/);
          
          if (days) return parseInt(days[1]);
          if (weeks) return parseInt(weeks[1]) * 7;
          return Number.MAX_SAFE_INTEGER;
        };
        
        return getTimeValue(a.updatedAt) - getTimeValue(b.updatedAt);
      });
    
    case 'name':
      return sortedServers.sort((a, b) => a.name.localeCompare(b.name));
    
    default:
      return sortedServers;
  }
}
