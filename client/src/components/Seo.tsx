import { Helmet } from 'react-helmet-async';

interface SeoProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogType?: string;
  ogImage?: string;
}

const Seo = ({
  title,
  description,
  canonicalUrl = 'https://awesomemcpserver.com',
  ogType = 'website',
  ogImage = '/og-image.png',
}: SeoProps) => {
  return (
    <Helmet>
      {/* Basic metadata */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content="MCP server, Model Context Protocol, AI tools, MCP directory, Claude MCP, server implementation, AI integration" />
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonicalUrl} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={ogImage} />
      
      {/* Add structured data for search engines */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          'name': 'Awesome MCP Servers Directory',
          'url': 'https://awesomemcpserver.com',
          'description': 'A comprehensive directory of Model Context Protocol (MCP) servers for AI applications. Find, compare and choose the perfect MCP server implementation for your AI integrations.',
          'keywords': 'MCP server, Model Context Protocol, AI tools, MCP directory, Claude MCP, server implementation, AI integration',
          'publisher': {
            '@type': 'Organization',
            'name': 'Awesome MCP Servers',
            'logo': {
              '@type': 'ImageObject',
              'url': 'https://awesomemcpserver.com/icon.svg'
            }
          },
          'potentialAction': {
            '@type': 'SearchAction',
            'target': 'https://awesomemcpserver.com/?q={search_term_string}',
            'query-input': 'required name=search_term_string'
          }
        })}
      </script>
    </Helmet>
  );
};

export default Seo;
