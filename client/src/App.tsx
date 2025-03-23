import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Category from "@/pages/category";
import ClaudeMcpGuide from "@/pages/claude-mcp-guide";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WritingMateBanner from "@/components/WritingMateBanner";
import { ServerModal } from "@/components/ServerModal";
import { useState } from "react";
import { Server } from "@shared/schema";

function Router() {
  const [selectedServer, setSelectedServer] = useState<Server | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openServerModal = (server: Server) => {
    setSelectedServer(server);
    setIsModalOpen(true);
  };

  const closeServerModal = () => {
    setIsModalOpen(false);
    setSelectedServer(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-6">
        <Switch>
          <Route 
            path="/" 
            component={() => <Home openServerModal={openServerModal} />} 
          />
          <Route 
            path="/category/:slug" 
            component={(params: { params: { slug: string } }) => <Category slug={params.params.slug} openServerModal={openServerModal} />} 
          />
          <Route 
            path="/claude-mcp-guide" 
            component={ClaudeMcpGuide} 
          />
          <Route component={NotFound} />
        </Switch>
      </main>
      <WritingMateBanner />
      <Footer />
      <ServerModal 
        server={selectedServer} 
        isOpen={isModalOpen} 
        onClose={closeServerModal} 
      />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
