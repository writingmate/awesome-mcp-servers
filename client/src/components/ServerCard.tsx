import { Server } from "@shared/schema";

interface ServerCardProps {
  server: Server;
  onClick?: () => void;
}

const ServerCard = ({ server, onClick }: ServerCardProps) => {
  const { 
    name, 
    repoUrl, 
    description, 
    language, 
    scope, 
    isOfficial, 
    stars, 
    forks, 
    updatedAt, 
    tags
  } = server;

  // Language icon and color mapping
  const getLanguageIcon = (lang: string) => {
    switch (lang) {
      case 'python':
        return { icon: 'fab fa-python', bg: 'bg-blue-100', text: 'text-blue-600', title: 'Python' };
      case 'typescript':
        return { icon: 'fab fa-js', bg: 'bg-yellow-100', text: 'text-yellow-600', title: 'TypeScript' };
      case 'go':
        return { icon: 'fab fa-golang', bg: 'bg-teal-100', text: 'text-teal-600', title: 'Go' };
      case 'rust':
        return { icon: 'fab fa-rust', bg: 'bg-orange-100', text: 'text-orange-600', title: 'Rust' };
      case 'csharp':
        return { icon: 'fab fa-microsoft', bg: 'bg-purple-100', text: 'text-purple-600', title: 'C#' };
      case 'java':
        return { icon: 'fab fa-java', bg: 'bg-red-100', text: 'text-red-600', title: 'Java' };
      default:
        return { icon: 'fas fa-code', bg: 'bg-gray-100', text: 'text-gray-600', title: 'Other' };
    }
  };

  // Scope icon and color mapping
  const getScopeIcon = (serverScope: string) => {
    switch (serverScope) {
      case 'cloud':
        return { icon: 'fas fa-cloud', bg: 'bg-indigo-100', text: 'text-indigo-600', title: 'Cloud Service' };
      case 'local':
        return { icon: 'fas fa-home', bg: 'bg-green-100', text: 'text-green-600', title: 'Local Service' };
      case 'both':
        return [
          { icon: 'fas fa-cloud', bg: 'bg-indigo-100', text: 'text-indigo-600', title: 'Cloud Service' },
          { icon: 'fas fa-home', bg: 'bg-green-100', text: 'text-green-600', title: 'Local Service' }
        ];
      default:
        return { icon: 'fas fa-question', bg: 'bg-gray-100', text: 'text-gray-600', title: 'Unknown' };
    }
  };

  const langStyle = getLanguageIcon(language);
  const scopeStyle = getScopeIcon(scope);

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden server-card" onClick={onClick}>
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold mb-1">
              <a href={repoUrl} className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                {name}
              </a>
            </h3>
            <p className="text-sm text-gray-600 mb-1">{description}</p>
          </div>
          <div className="flex space-x-1">
            <span 
              className={`inline-flex items-center justify-center w-6 h-6 ${langStyle.bg} ${langStyle.text} rounded-md`} 
              title={langStyle.title}
            >
              <i className={`${langStyle.icon} text-xs`}></i>
            </span>
            
            {Array.isArray(scopeStyle) ? (
              scopeStyle.map((style, index) => (
                <span 
                  key={index}
                  className={`inline-flex items-center justify-center w-6 h-6 ${style.bg} ${style.text} rounded-md`} 
                  title={style.title}
                >
                  <i className={`${style.icon} text-xs`}></i>
                </span>
              ))
            ) : (
              <span 
                className={`inline-flex items-center justify-center w-6 h-6 ${scopeStyle.bg} ${scopeStyle.text} rounded-md`} 
                title={scopeStyle.title}
              >
                <i className={`${scopeStyle.icon} text-xs`}></i>
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {isOfficial && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
              <i className="fas fa-medal text-yellow-500 mr-1" title="Official"></i> Official
            </span>
          )}
          {tags?.map((tag, index) => (
            <span 
              key={index} 
              className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="bg-gray-50 px-4 py-2 text-sm flex justify-between">
        <div className="flex items-center">
          <i className="fas fa-star text-yellow-400 mr-1"></i>
          <span>{stars}</span>
        </div>
        <div className="flex items-center">
          <i className="fas fa-code-branch text-gray-400 mr-1"></i>
          <span>{forks}</span>
        </div>
        <div className="flex items-center">
          <i className="fas fa-history text-gray-400 mr-1"></i>
          <span>{updatedAt}</span>
        </div>
      </div>
    </div>
  );
};

export default ServerCard;
