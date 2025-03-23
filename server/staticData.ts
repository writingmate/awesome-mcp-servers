import { readFileSync } from 'fs';
import path from 'path';
import { Server, Category } from '../shared/schema';

// Path to data files
const serversFilePath = path.join(process.cwd(), 'data', 'servers.json');
const categoriesFilePath = path.join(process.cwd(), 'data', 'categories.json');

// Load data from JSON files
const loadServers = (): Server[] => {
  try {
    const data = readFileSync(serversFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading servers data:', error);
    return [];
  }
};

const loadCategories = (): Category[] => {
  try {
    const data = readFileSync(categoriesFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading categories data:', error);
    return [];
  }
};

// Cache the data to avoid reading from disk on every request
const servers = loadServers();
const categories = loadCategories();

export { servers, categories };