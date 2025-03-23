interface CategoryInfo {
  name: string;
  description: string;
  icon: string;
}

export const categoryInfo: Record<string, CategoryInfo> = {
  'browser-automation': {
    name: 'Browser Automation',
    description: 'Web content access and automation capabilities. Enables searching, scraping, and processing web content in AI-friendly formats.',
    icon: 'fa-browser',
  },
  'art-culture': {
    name: 'Art & Culture',
    description: 'Access and explore art collections, cultural heritage, and museum databases. Enables AI models to search and analyze artistic and cultural content.',
    icon: 'fa-palette',
  },
  'cloud-platforms': {
    name: 'Cloud Platforms',
    description: 'Cloud platform service integration. Enables management and interaction with cloud infrastructure and services.',
    icon: 'fa-cloud',
  },
  'command-line': {
    name: 'Command Line',
    description: 'Run commands, capture output and otherwise interact with shells and command line tools.',
    icon: 'fa-terminal',
  },
  'communication': {
    name: 'Communication',
    description: 'Integration with communication platforms for message management and channel operations. Enables AI models to interact with team communication tools.',
    icon: 'fa-comments',
  },
  'customer-data-platforms': {
    name: 'Customer Data Platforms',
    description: 'Provides access to customer profiles inside of customer data platforms.',
    icon: 'fa-user',
  },
  'databases': {
    name: 'Databases',
    description: 'Secure database access with schema inspection capabilities. Enables querying and analyzing data with configurable security controls including read-only access.',
    icon: 'fa-database',
  },
  'developer-tools': {
    name: 'Developer Tools',
    description: 'Tools and utilities for software developers and programmers.',
    icon: 'fa-code',
  },
  'file-systems': {
    name: 'File Systems',
    description: 'Local and remote file system access. Enables reading, writing, and manipulating files and directories.',
    icon: 'fa-folder',
  },
  'finance-fintech': {
    name: 'Finance & Fintech',
    description: 'Financial data access and services. Enables AI models to analyze financial data and interact with fintech services.',
    icon: 'fa-money-bill',
  },
  'gaming': {
    name: 'Gaming',
    description: 'Gaming integrations and platforms. Enables AI models to interact with games and gaming platforms.',
    icon: 'fa-gamepad',
  },
  'knowledge-memory': {
    name: 'Knowledge & Memory',
    description: 'Knowledge bases and long-term memory solutions. Enables AI models to store and retrieve information over time.',
    icon: 'fa-brain',
  },
  'location-services': {
    name: 'Location Services',
    description: 'Geographic and mapping services. Enables AI models to work with location data and geospatial information.',
    icon: 'fa-map-marker-alt',
  },
  'marketing': {
    name: 'Marketing',
    description: 'Marketing platform integrations. Enables AI models to interact with marketing tools and analytics.',
    icon: 'fa-bullhorn',
  },
  'monitoring': {
    name: 'Monitoring',
    description: 'System and application monitoring tools. Enables AI models to analyze performance metrics and logs.',
    icon: 'fa-chart-line',
  },
  'search': {
    name: 'Search',
    description: 'Search engine and indexing services. Enables AI models to search and retrieve information from various sources.',
    icon: 'fa-search',
  },
  'security': {
    name: 'Security',
    description: 'Security tools and services. Enables AI models to interact with security platforms and analyze security data.',
    icon: 'fa-shield-alt',
  },
  'travel-transportation': {
    name: 'Travel & Transportation',
    description: 'Travel and transportation services. Enables AI models to access travel information and interact with transportation platforms.',
    icon: 'fa-plane',
  },
  'version-control': {
    name: 'Version Control',
    description: 'Version control system integrations. Enables AI models to interact with code repositories and manage versions.',
    icon: 'fa-code-branch',
  },
  'other-tools': {
    name: 'Other Tools and Integrations',
    description: 'Miscellaneous tools and integrations that don\'t fit into other categories.',
    icon: 'fa-tools',
  },
};
