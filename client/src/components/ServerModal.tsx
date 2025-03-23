import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Server } from "@shared/schema";
import { Badge } from "@/components/ui/badge";

interface ServerModalProps {
  server: Server | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ServerModal({ server, isOpen, onClose }: ServerModalProps) {
  if (!server) return null;

  // Language icon and text mapping
  const getLanguageInfo = (lang: string) => {
    switch (lang) {
      case 'python':
        return { icon: 'fab fa-python', text: 'Python' };
      case 'typescript':
        return { icon: 'fab fa-js', text: 'TypeScript' };
      case 'go':
        return { icon: 'fab fa-golang', text: 'Go' };
      case 'rust':
        return { icon: 'fab fa-rust', text: 'Rust' };
      case 'csharp':
        return { icon: 'fab fa-microsoft', text: 'C#' };
      case 'java':
        return { icon: 'fab fa-java', text: 'Java' };
      default:
        return { icon: 'fas fa-code', text: 'Other' };
    }
  };

  // Scope text mapping
  const getScopeText = (scope: string) => {
    switch (scope) {
      case 'cloud':
        return 'Cloud Service';
      case 'local':
        return 'Local Service';
      case 'both':
        return 'Cloud & Local Service';
      default:
        return 'Unknown';
    }
  };

  const languageInfo = getLanguageInfo(server.language);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            {server.name}
            {server.isOfficial && (
              <Badge variant="outline" className="ml-2 text-xs">
                <i className="fas fa-medal text-yellow-500 mr-1"></i> Official
              </Badge>
            )}
          </DialogTitle>
          <DialogDescription className="text-base">{server.description}</DialogDescription>
        </DialogHeader>
        
        <div className="py-4">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Language</h3>
              <p className="flex items-center">
                <i className={`${languageInfo.icon} mr-2 text-primary`}></i>
                {languageInfo.text}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Scope</h3>
              <p className="flex items-center">
                <i className={`fas ${server.scope === 'cloud' ? 'fa-cloud' : server.scope === 'local' ? 'fa-home' : 'fa-network-wired'} mr-2 text-primary`}></i>
                {getScopeText(server.scope)}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Stars</h3>
              <p className="flex items-center">
                <i className="fas fa-star mr-2 text-yellow-400"></i>
                {server.stars}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Forks</h3>
              <p className="flex items-center">
                <i className="fas fa-code-branch mr-2 text-gray-500"></i>
                {server.forks}
              </p>
            </div>
          </div>
          
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {server.tags?.map((tag, index) => (
                <Badge key={index} variant="secondary">{tag}</Badge>
              ))}
            </div>
          </div>
          
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Last Update</h3>
            <p className="text-sm">{server.updatedAt}</p>
          </div>
        </div>
        
        <DialogFooter className="sm:justify-between">
          <Button variant="outline" onClick={onClose}>Close</Button>
          <Button asChild>
            <a
              href={server.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-github mr-2"></i> View on GitHub
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
