import express, { type Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./staticStorage";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Routes for servers
  app.get("/api/servers", async (req, res) => {
    try {
      const { query, category, language, scope, official, sortBy } = req.query;
      
      let servers = await storage.getAllServers();
      
      // Apply search if provided
      if (query && typeof query === 'string') {
        servers = await storage.searchServers(query);
      }
      
      // Apply category filter if provided
      if (category && typeof category === 'string' && category !== 'all') {
        servers = servers.filter(server => server.category === category);
      }
      
      // Apply language filter if provided
      if (language && typeof language === 'string') {
        servers = servers.filter(server => server.language === language);
      }
      
      // Apply scope filter if provided
      if (scope && typeof scope === 'string') {
        if (scope === 'both') {
          servers = servers.filter(server => server.scope === 'both');
        } else {
          servers = servers.filter(server => 
            server.scope === scope || server.scope === 'both'
          );
        }
      }
      
      // Apply official filter if provided
      if (official === 'true') {
        servers = servers.filter(server => server.isOfficial);
      }
      
      // Apply sorting if provided
      if (sortBy && typeof sortBy === 'string') {
        switch (sortBy) {
          case 'popular':
            servers.sort((a, b) => {
              const starsA = a.stars || 0;
              const starsB = b.stars || 0;
              return starsB - starsA;
            });
            break;
          case 'newest':
            // Simple sorting based on updatedAt text
            servers.sort((a, b) => {
              // Parse days/weeks from text like "Updated X days ago"
              const getTimeValue = (text: string | null) => {
                if (!text) return Number.MAX_SAFE_INTEGER;
                
                const days = text.match(/(\d+) day/);
                const weeks = text.match(/(\d+) week/);
                
                if (days) return parseInt(days[1]);
                if (weeks) return parseInt(weeks[1]) * 7;
                return Number.MAX_SAFE_INTEGER;
              };
              
              return getTimeValue(a.updatedAt) - getTimeValue(b.updatedAt);
            });
            break;
          case 'name':
            servers.sort((a, b) => a.name.localeCompare(b.name));
            break;
          default:
            // Default to sort by stars
            servers.sort((a, b) => {
              const starsA = a.stars || 0;
              const starsB = b.stars || 0;
              return starsB - starsA;
            });
        }
      }
      
      res.json(servers);
    } catch (error) {
      console.error("Error fetching servers:", error);
      if (error instanceof ZodError) {
        const validationError = fromZodError(error);
        res.status(400).json({ message: validationError.message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.get("/api/servers/:id", async (req, res) => {
    try {
      const idSchema = z.coerce.number().positive();
      const id = idSchema.parse(req.params.id);
      
      const server = await storage.getServerById(id);
      
      if (!server) {
        return res.status(404).json({ message: "Server not found" });
      }
      
      res.json(server);
    } catch (error) {
      console.error("Error fetching server:", error);
      if (error instanceof ZodError) {
        const validationError = fromZodError(error);
        res.status(400).json({ message: validationError.message });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Routes for categories
  app.get("/api/categories", async (_req, res) => {
    try {
      const categories = await storage.getAllCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/categories/:slug", async (req, res) => {
    try {
      const slug = req.params.slug;
      
      const category = await storage.getCategoryBySlug(slug);
      
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      
      const servers = await storage.getServersByCategory(slug);
      
      res.json({ category, servers });
    } catch (error) {
      console.error("Error fetching category:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
