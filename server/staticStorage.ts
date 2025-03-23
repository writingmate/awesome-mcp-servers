import { Server, Category, InsertServer, InsertCategory } from '@shared/schema';
import { servers, categories } from './staticData';

// Define the storage interface as before
export interface IStorage {
  // Server methods
  getAllServers(): Promise<Server[]>;
  getServerById(id: number): Promise<Server | undefined>;
  getServersByCategory(categorySlug: string): Promise<Server[]>;
  searchServers(query: string): Promise<Server[]>;
  createServer(server: InsertServer): Promise<Server>;
  
  // Category methods
  getAllCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
}

// Implement a static storage class that works with our static JSON data
export class StaticStorage implements IStorage {
  // Server methods
  async getAllServers(): Promise<Server[]> {
    return servers;
  }

  async getServerById(id: number): Promise<Server | undefined> {
    return servers.find(server => server.id === id);
  }

  async getServersByCategory(categorySlug: string): Promise<Server[]> {
    return servers.filter(server => server.category === categorySlug);
  }

  async searchServers(query: string): Promise<Server[]> {
    const lowercaseQuery = query.toLowerCase();
    return servers.filter(server => 
      server.name.toLowerCase().includes(lowercaseQuery) || 
      server.description.toLowerCase().includes(lowercaseQuery) ||
      (server.tags && server.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)))
    );
  }

  // Note: For a static site, create operations will just return the input without saving it
  async createServer(insertServer: InsertServer): Promise<Server> {
    console.warn('Create operation attempted on a static site. Data not saved.');
    // Generate a mock ID (in a real implementation, this would be saved to the data files)
    const id = Math.max(...servers.map(s => s.id), 0) + 1;
    // Ensure all required fields are present
    const server: Server = { 
      ...insertServer, 
      id,
      os: insertServer.os || null,
      isOfficial: insertServer.isOfficial || null,
      stars: insertServer.stars || null,
      forks: insertServer.forks || null,
      updatedAt: insertServer.updatedAt || null,
      tags: insertServer.tags || null
    };
    return server;
  }
  
  // Category methods
  async getAllCategories(): Promise<Category[]> {
    return categories;
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return categories.find(category => category.slug === slug);
  }

  // Note: For a static site, create operations will just return the input without saving it
  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    console.warn('Create operation attempted on a static site. Data not saved.');
    // Generate a mock ID (in a real implementation, this would be saved to the data files)
    const id = Math.max(...categories.map(c => c.id), 0) + 1;
    const category: Category = { 
      ...insertCategory, 
      id,
      count: insertCategory.count || null 
    };
    return category;
  }
}

export const storage = new StaticStorage();