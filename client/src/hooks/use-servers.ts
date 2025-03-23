import { useMemo } from "react";
import { Server } from "@shared/schema";
import { applyFilter, sortServers } from "@/lib/filters";

interface ServerFilterOptions {
  search?: string;
  category?: string;
  filter?: string;
  sort?: string;
}

export function useServerFilter(
  servers: Server[],
  options: ServerFilterOptions = {}
): Server[] {
  const { search, category, filter, sort } = options;
  
  return useMemo(() => {
    let filteredServers = [...servers];
    
    // Apply category filter if provided
    if (category && category !== 'all') {
      filteredServers = filteredServers.filter(server => server.category === category);
    }
    
    // Apply search filter if provided
    if (search) {
      const lowerCaseSearch = search.toLowerCase();
      filteredServers = filteredServers.filter(server => {
        const { name, description, tags } = server;
        return (
          name.toLowerCase().includes(lowerCaseSearch) ||
          description.toLowerCase().includes(lowerCaseSearch) ||
          (tags && tags.some(tag => tag.toLowerCase().includes(lowerCaseSearch)))
        );
      });
    }
    
    // Apply specified filter if provided
    if (filter && filter !== 'all') {
      filteredServers = applyFilter(filteredServers, filter);
    }
    
    // Apply sorting if provided
    if (sort) {
      filteredServers = sortServers(filteredServers, sort);
    }
    
    return filteredServers;
  }, [servers, search, category, filter, sort]);
}
