import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { HashRouter } from "react-router-dom";
import "./index.css";
import App from "./App";

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ChakraProvider value={defaultSystem}>
        <HashRouter>
          <App />
        </HashRouter>
      </ChakraProvider>
    </QueryClientProvider>
  </StrictMode>,
)
