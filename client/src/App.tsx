import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import ChatPage from "./pages/ChatPage";
import MealPlanPage from "./pages/MealPlanPage";
import RecipesPage from "./pages/RecipesPage";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { LogOut, Menu } from "lucide-react";
import { useState } from "react";

function Navigation() {
  const { user, logout, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!isAuthenticated) return null;

  return (
    <nav className="bg-white border-b-2 border-black/10 memphis-shadow sticky top-0 z-50">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-xl">👩‍⚕️</span>
          </div>
          <div className="hidden sm:block">
            <p className="font-bold text-lg">Conceição</p>
            <p className="text-xs text-muted-foreground">Nutricionista da Rosane</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="font-bold uppercase"
          >
            Início
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate("/chat")}
            className="font-bold uppercase"
          >
            💬 Chat
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate("/meal-plan")}
            className="font-bold uppercase"
          >
            🍽️ Plano
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate("/recipes")}
            className="font-bold uppercase"
          >
            📖 Receitas
          </Button>
          <Button
            variant="ghost"
            onClick={logout}
            className="font-bold uppercase text-destructive"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sair
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t-2 border-black/10 p-4 space-y-2">
          <Button
            variant="ghost"
            onClick={() => {
              navigate("/");
              setMobileMenuOpen(false);
            }}
            className="w-full justify-start font-bold uppercase"
          >
            Início
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              navigate("/chat");
              setMobileMenuOpen(false);
            }}
            className="w-full justify-start font-bold uppercase"
          >
            💬 Chat
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              navigate("/meal-plan");
              setMobileMenuOpen(false);
            }}
            className="w-full justify-start font-bold uppercase"
          >
            🍽️ Plano
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              navigate("/recipes");
              setMobileMenuOpen(false);
            }}
            className="w-full justify-start font-bold uppercase"
          >
            📖 Receitas
          </Button>
          <Button
            variant="ghost"
            onClick={logout}
            className="w-full justify-start font-bold uppercase text-destructive"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sair
          </Button>
        </div>
      )}
    </nav>
  );
}

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/chat"} component={ChatPage} />
      <Route path={"/meal-plan"} component={MealPlanPage} />
      <Route path={"/recipes"} component={RecipesPage} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Navigation />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
