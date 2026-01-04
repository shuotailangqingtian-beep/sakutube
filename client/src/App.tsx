import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { PasswordAuthProvider, usePasswordAuth } from "./contexts/PasswordAuthContext";
import { ApiKeyProvider } from "./contexts/ApiKeyContext";
import Login from "./pages/Login";
import HomePage from "./pages/HomePage";
import WatchPage from "./pages/WatchPage";
import SearchPage from "./pages/SearchPage";
import ShortsPage from "./pages/ShortsPage";
import HistoryPage from "./pages/HistoryPage";
import RemixPage from "./pages/RemixPage";
import { useEffect } from "react";

function ProtectedRoute({ component: Component, ...rest }: { component: React.ComponentType; path: string }) {
  const { isPasswordAuthenticated } = usePasswordAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isPasswordAuthenticated) {
      setLocation("/");
    }
  }, [isPasswordAuthenticated, setLocation]);

  if (!isPasswordAuthenticated) {
    return null;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/home">
        <ProtectedRoute component={HomePage} path="/home" />
      </Route>
      <Route path="/watch/:videoId">
        <ProtectedRoute component={WatchPage} path="/watch/:videoId" />
      </Route>
      <Route path="/search">
        <ProtectedRoute component={SearchPage} path="/search" />
      </Route>
      <Route path="/shorts">
        <ProtectedRoute component={ShortsPage} path="/shorts" />
      </Route>
      <Route path="/history">
        <ProtectedRoute component={HistoryPage} path="/history" />
      </Route>
      <Route path="/remix">
        <ProtectedRoute component={RemixPage} path="/remix" />
      </Route>
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <PasswordAuthProvider>
        <ApiKeyProvider>
          <ThemeProvider
            defaultTheme="light"
            // switchable
          >
            <TooltipProvider>
              <Toaster />
              <Router />
            </TooltipProvider>
          </ThemeProvider>
        </ApiKeyProvider>
      </PasswordAuthProvider>
    </ErrorBoundary>
  );
}

export default App;
