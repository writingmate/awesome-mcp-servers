import {
  servers,
  categories,
  type Server,
  type InsertServer,
  type Category, 
  type InsertCategory
} from "@shared/schema";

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

export class MemStorage implements IStorage {
  private serverList: Map<number, Server>;
  private categoryList: Map<string, Category>;
  private serverCurrentId: number;
  private categoryCurrentId: number;

  constructor() {
    this.serverList = new Map();
    this.categoryList = new Map();
    this.serverCurrentId = 1;
    this.categoryCurrentId = 1;
    this.initializeData();
  }

  async getAllServers(): Promise<Server[]> {
    return [...this.serverList.values()];
  }

  async getServerById(id: number): Promise<Server | undefined> {
    return this.serverList.get(id);
  }

  async getServersByCategory(categorySlug: string): Promise<Server[]> {
    return [...this.serverList.values()].filter(
      (server) => categorySlug === 'all' || server.category === categorySlug
    );
  }

  async searchServers(query: string): Promise<Server[]> {
    const lowerCaseQuery = query.toLowerCase();
    return [...this.serverList.values()].filter((server) => {
      const { name, description, tags } = server;
      return (
        name.toLowerCase().includes(lowerCaseQuery) ||
        description.toLowerCase().includes(lowerCaseQuery) ||
        (tags && tags.some(tag => tag.toLowerCase().includes(lowerCaseQuery)))
      );
    });
  }

  async createServer(insertServer: InsertServer): Promise<Server> {
    const id = this.serverCurrentId++;
    const server: Server = { ...insertServer, id };
    this.serverList.set(id, server);
    return server;
  }

  async getAllCategories(): Promise<Category[]> {
    return [...this.categoryList.values()];
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return this.categoryList.get(slug);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = this.categoryCurrentId++;
    const category: Category = { ...insertCategory, id };
    this.categoryList.set(category.slug, category);
    return category;
  }

  private async initializeData() {
    // Initialize categories
    const categoryData: InsertCategory[] = [
      {
        slug: 'browser-automation',
        name: 'Browser Automation',
        description: 'Web content access and automation capabilities. Enables searching, scraping, and processing web content in AI-friendly formats.',
        icon: 'fa-browser',
        count: 9,
      },
      {
        slug: 'art-culture',
        name: 'Art & Culture',
        description: 'Access and explore art collections, cultural heritage, and museum databases. Enables AI models to search and analyze artistic and cultural content.',
        icon: 'fa-palette',
        count: 3,
      },
      {
        slug: 'cloud-platforms',
        name: 'Cloud Platforms',
        description: 'Cloud platform service integration. Enables management and interaction with cloud infrastructure and services.',
        icon: 'fa-cloud',
        count: 6,
      },
      {
        slug: 'command-line',
        name: 'Command Line',
        description: 'Run commands, capture output and otherwise interact with shells and command line tools.',
        icon: 'fa-terminal',
        count: 4,
      },
      {
        slug: 'communication',
        name: 'Communication',
        description: 'Integration with communication platforms for message management and channel operations. Enables AI models to interact with team communication tools.',
        icon: 'fa-comments',
        count: 12,
      },
      {
        slug: 'customer-data-platforms',
        name: 'Customer Data Platforms',
        description: 'Provides access to customer profiles inside of customer data platforms.',
        icon: 'fa-user',
        count: 4,
      },
      {
        slug: 'databases',
        name: 'Databases',
        description: 'Secure database access with schema inspection capabilities. Enables querying and analyzing data with configurable security controls including read-only access.',
        icon: 'fa-database',
        count: 8,
      },
      {
        slug: 'developer-tools',
        name: 'Developer Tools',
        description: 'Tools and utilities for software developers and programmers.',
        icon: 'fa-code',
        count: 6,
      },
    ];

    for (const category of categoryData) {
      await this.createCategory(category);
    }

    // Initialize servers
    const serverData: InsertServer[] = [
      {
        name: 'server-puppeteer',
        repoUrl: 'https://github.com/modelcontextprotocol/server-puppeteer',
        description: 'Browser automation for web scraping and interaction',
        category: 'browser-automation',
        language: 'typescript',
        scope: 'local',
        os: 'all',
        isOfficial: true,
        stars: 152,
        forks: 24,
        updatedAt: 'Updated 2 days ago',
        tags: ['Web Scraping', 'Automation'],
      },
      {
        name: 'mcp-server-youtube-transcript',
        repoUrl: 'https://github.com/kimtaeyoon83/mcp-server-youtube-transcript',
        description: 'Fetch YouTube subtitles and transcripts for AI analysis',
        category: 'browser-automation',
        language: 'typescript',
        scope: 'cloud',
        os: 'all',
        isOfficial: false,
        stars: 43,
        forks: 7,
        updatedAt: 'Updated 5 days ago',
        tags: ['YouTube', 'Transcripts'],
      },
      {
        name: 'mcp-server-cloudflare',
        repoUrl: 'https://github.com/cloudflare/mcp-server-cloudflare',
        description: 'Integration with Cloudflare services including Workers, KV, R2, and D1',
        category: 'cloud-platforms',
        language: 'typescript',
        scope: 'cloud',
        os: 'all',
        isOfficial: true,
        stars: 211,
        forks: 32,
        updatedAt: 'Updated 1 day ago',
        tags: ['Cloudflare', 'Infrastructure'],
      },
      {
        name: 'mcp-k8s-go',
        repoUrl: 'https://github.com/strowk/mcp-k8s-go',
        description: 'Kubernetes cluster operations through MCP',
        category: 'cloud-platforms',
        language: 'go',
        scope: 'both',
        os: 'all',
        isOfficial: false,
        stars: 98,
        forks: 15,
        updatedAt: 'Updated 1 week ago',
        tags: ['Kubernetes', 'Container'],
      },
      {
        name: 'mcp-server-commands',
        repoUrl: 'https://github.com/g0t4/mcp-server-commands',
        description: 'Run any command with run_command and run_script tools',
        category: 'command-line',
        language: 'typescript',
        scope: 'local',
        os: 'all',
        isOfficial: false,
        stars: 76,
        forks: 12,
        updatedAt: 'Updated 4 days ago',
        tags: ['Command Line', 'Shell'],
      },
      {
        name: 'server-slack',
        repoUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/slack',
        description: 'Slack workspace integration for channel management and messaging',
        category: 'communication',
        language: 'typescript',
        scope: 'cloud',
        os: 'all',
        isOfficial: true,
        stars: 124,
        forks: 18,
        updatedAt: 'Updated 3 days ago',
        tags: ['Slack', 'Messaging'],
      },
      {
        name: 'rijksmuseum-mcp',
        repoUrl: 'https://github.com/r-huijts/rijksmuseum-mcp',
        description: 'Rijksmuseum API integration for artwork search, details, and collections',
        category: 'art-culture',
        language: 'typescript',
        scope: 'cloud',
        os: 'all',
        isOfficial: false,
        stars: 32,
        forks: 4,
        updatedAt: 'Updated 2 weeks ago',
        tags: ['Museum', 'Art'],
      },
      {
        name: 'mcp-server-sqlite',
        repoUrl: '#',
        description: 'SQLite database access for local data storage and querying',
        category: 'databases',
        language: 'python',
        scope: 'local',
        os: 'all',
        isOfficial: false,
        stars: 56,
        forks: 9,
        updatedAt: 'Updated 1 week ago',
        tags: ['SQLite', 'Database'],
      },
      {
        name: 'pgvector-mcp-server',
        repoUrl: '#',
        description: 'PostgreSQL with pgvector extension for vector embeddings and similarity search',
        category: 'databases',
        language: 'go',
        scope: 'cloud',
        os: 'all',
        isOfficial: false,
        stars: 83,
        forks: 14,
        updatedAt: 'Updated 3 days ago',
        tags: ['Vector DB', 'PostgreSQL'],
      },
    ];

    for (const server of serverData) {
      await this.createServer(server);
    }
  }
}

export const storage = new MemStorage();
