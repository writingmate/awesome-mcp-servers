import { useState } from "react";
import { Button } from "@/components/ui/button";

const WritingMateBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-4 px-4 relative z-10">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex flex-col md:flex-row items-center mb-3 md:mb-0">
          <div className="flex items-center mb-2 md:mb-0 md:mr-4">
            <img 
              src="https://writingmate.ai/favicon.ico" 
              alt="WritingMate.ai" 
              className="w-8 h-8 mr-2 rounded-md"
            />
            <span className="font-bold text-lg">WritingMate.ai</span>
          </div>
          <div className="text-sm md:text-base text-center md:text-left">
            <p className="mb-1">
              All-in-one generative AI platform with 40+ models including GPT-4o, Claude 3, and DALL-E 3
            </p>
            <p className="text-white/80 text-xs md:text-sm">
              Create images, compare models, organize prompts, and chat with files. Professional plan from $19.99/month.
            </p>
          </div>
        </div>
        <div className="flex items-center">
          <Button 
            asChild
            variant="secondary" 
            className="mr-2 bg-white text-indigo-700 hover:bg-gray-100 font-medium"
          >
            <a href="https://writingmate.ai" target="_blank" rel="noopener noreferrer">
              Try Now
            </a>
          </Button>
          <button 
            onClick={() => setIsVisible(false)} 
            className="text-white/80 hover:text-white"
            aria-label="Close banner"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WritingMateBanner;