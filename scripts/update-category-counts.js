import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the current directory path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths to data files
const serversFilePath = path.join(process.cwd(), 'data', 'servers.json');
const categoriesFilePath = path.join(process.cwd(), 'data', 'categories.json');

// Main function to update category counts
function updateCategoryCounts() {
  try {
    // Load data
    const servers = JSON.parse(fs.readFileSync(serversFilePath, 'utf8'));
    const categories = JSON.parse(fs.readFileSync(categoriesFilePath, 'utf8'));
    
    console.log(`Loaded ${servers.length} servers and ${categories.length} categories`);
    
    // Create a map of categories for easy lookup
    const categoryMap = new Map();
    categories.forEach(category => {
      categoryMap.set(category.slug, category);
    });
    
    // Count servers in each category
    const categoryCounts = new Map();
    
    servers.forEach(server => {
      const categorySlug = server.category;
      if (!categoryCounts.has(categorySlug)) {
        categoryCounts.set(categorySlug, 0);
      }
      categoryCounts.set(categorySlug, categoryCounts.get(categorySlug) + 1);
    });
    
    // Update category counts
    let updatedCount = 0;
    categories.forEach(category => {
      const slug = category.slug;
      const count = categoryCounts.get(slug) || 0;
      
      if (category.count !== count) {
        category.count = count;
        console.log(`Updated ${slug}: ${category.count} → ${count} servers`);
        updatedCount++;
      }
    });
    
    // Save updated categories data
    fs.writeFileSync(categoriesFilePath, JSON.stringify(categories, null, 2), 'utf8');
    
    console.log('\nSummary:');
    console.log(`Total categories: ${categories.length}`);
    console.log(`Updated counts: ${updatedCount}`);
    console.log(`Updated data saved to ${categoriesFilePath}`);
    
  } catch (error) {
    console.error(`Failed to update category counts: ${error.message}`);
  }
}

// Run the script
console.log('Starting category counts update script...');
updateCategoryCounts();
console.log('Category counts update completed');