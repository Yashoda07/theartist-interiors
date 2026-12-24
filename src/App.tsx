import { lazy, Suspense, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";

// Lazy-load secondary pages for snappier first paint AND quicker
// navigation back to the main page.
const PortfolioPage = lazy(() => import("./pages/PortfolioPage.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const AboutPage = lazy(() => import("./pages/AboutPage.tsx"));

const queryClient = new QueryClient();

const PageFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin" />
  </div>
);

const Prefetcher = () => {
  // Warm secondary route bundles immediately so back/forward navigation is instant
  // and the Suspense fallback never flashes on already-visited routes.
  useEffect(() => {
    // Kick off the chunk fetch on first paint, not idle, to minimise the
    // "loading happens twice" effect users notice on the Portfolio page.
    import("./pages/PortfolioPage.tsx");
  }, []);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Prefetcher />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/contact" element={<Index />} />
            <Route path="/chat" element={<Index />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
