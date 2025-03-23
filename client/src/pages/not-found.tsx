import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import Seo from "@/components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo 
        title="Page Not Found | MCP Server Directory"
        description="The MCP server page you are looking for does not exist. Please check the URL or navigate back to our MCP server directory homepage."
      />
      
      <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 pb-8">
            <div className="flex mb-4 gap-2 items-center">
              <AlertCircle className="h-8 w-8 text-red-500 flex-shrink-0" />
              <h1 className="text-2xl font-bold text-gray-900">404 MCP Server Page Not Found</h1>
            </div>

            <p className="mt-4 mb-6 text-gray-600">
              The MCP server information you're looking for doesn't seem to exist. Please check the URL or navigate back to browse our complete MCP server collection.
            </p>
            
            <div className="flex justify-center">
              <Link href="/">
                <Button>
                  <i className="fas fa-home mr-2"></i> Back to MCP Server Directory
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
