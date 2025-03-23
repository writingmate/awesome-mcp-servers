import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { Helmet, HelmetProvider } from 'react-helmet-async';

const helmetContext = {};

createRoot(document.getElementById("root")!).render(
  <HelmetProvider context={helmetContext}>
    <Helmet>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content="A comprehensive directory of Model Context Protocol (MCP) servers for AI model integrations and extensions." />
      <meta name="keywords" content="MCP, Model Context Protocol, AI Models, AI Integrations, MCP Servers, AI Tools" />
      <meta name="author" content="MCP Directory" />
      <title>MCP Directory - Model Context Protocol Servers</title>
      <link rel="canonical" href="https://mcpdirectory.example.com" />
    </Helmet>
    <App />
  </HelmetProvider>
);
