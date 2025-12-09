import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Loader2, ArrowRight, Heart, Utensils, BookOpen } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated, loading } = useAuth();
  const [, navigate] = useLocation();
  const suggestedQuestionsQuery = trpc.suggestedQuestions.getQuestions.useQuery({});

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl p-8 card-memphis">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-6 memphis-shadow flex items-center justify-center">
              <span className="text-6xl">👩‍⚕️</span>
            </div>
            <h1 className="text-4xl mb-4">Conceição</h1>
            <p className="text-xl text-muted-foreground mb-2">Nutricionista da Rosane</p>
            <p className="text-lg">
              Sua companheira na jornada de recuperação com ileostomia
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex gap-4 items-start">
              <Heart className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg">Acolhimento e Empatia</h3>
                <p className="text-muted-foreground">
                  Orientações claras, humanas e práticas para o seu dia a dia
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <Utensils className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg">Alimentação Segura</h3>
                <p className="text-muted-foreground">
                  Alimentos baratos e fáceis de encontrar, com orientações específicas para ileostomia
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <BookOpen className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg">Conhecimento Técnico</h3>
                <p className="text-muted-foreground">
                  Baseado em recomendações seguras, amplamente aceitas e usadas em hospitais
                </p>
              </div>
            </div>
          </div>

          <Button
            onClick={() => navigate("/chat")}
            className="btn-memphis btn-memphis-primary w-full py-6 text-lg"
          >
            Iniciar Conversa com Conceição
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          <p className="text-center text-sm text-muted-foreground mt-4">
            ⚠️ Importante: Conceição não substitui profissional de saúde real, mas pode orientar com base em recomendações gerais, seguras e amplamente aceitas.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary via-secondary to-accent text-white py-12 px-4 memphis-shadow">
        <div className="container text-center">
          <div className="w-20 h-20 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-4xl">👩‍⚕️</span>
          </div>
          <h1 className="text-4xl mb-2">Olá, {user?.name || "Rosane"}!</h1>
          <p className="text-xl opacity-90">
            Bem-vinda ao seu espaço de nutrição e recuperação
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Chat Card */}
          <Card className="card-memphis hover:scale-105 transition-transform cursor-pointer" onClick={() => navigate("/chat")}>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">💬</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Chat com Conceição</h3>
              <p className="text-muted-foreground mb-4">
                Faça perguntas sobre alimentação e receba orientações personalizadas
              </p>
              <Button className="btn-memphis btn-memphis-primary w-full">
                Conversar
              </Button>
            </div>
          </Card>

          {/* Meal Plan Card */}
          <Card className="card-memphis hover:scale-105 transition-transform cursor-pointer" onClick={() => navigate("/meal-plan")}>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🍽️</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Plano Alimentar</h3>
              <p className="text-muted-foreground mb-4">
                Plano de 7 dias com receitas baratas e acessíveis
              </p>
              <Button className="btn-memphis btn-memphis-secondary w-full">
                Ver Plano
              </Button>
            </div>
          </Card>

          {/* Recipes Card */}
          <Card className="card-memphis hover:scale-105 transition-transform cursor-pointer" onClick={() => navigate("/recipes")}>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">📖</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Receitas Práticas</h3>
              <p className="text-muted-foreground mb-4">
                Caldo, mingau, canja e purês com ingredientes baratos
              </p>
              <Button className="btn-memphis btn-memphis-accent w-full">
                Explorar
              </Button>
            </div>
          </Card>
        </div>

        {/* Suggested Questions */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Perguntas Frequentes</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {suggestedQuestionsQuery.data?.slice(0, 6).map((q, idx) => (
              <Card
                key={idx}
                className="card-memphis cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => navigate("/chat")}
              >
                <p className="font-semibold text-lg mb-2">{q.question}</p>
                <div className="flex items-center text-primary font-bold">
                  Clique para conversar <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Important Info */}
        <Card className="card-memphis bg-yellow-50 border-2 border-yellow-200">
          <div className="flex gap-4">
            <span className="text-3xl">⚠️</span>
            <div>
              <h3 className="font-bold text-lg mb-2">Informação Importante</h3>
              <p className="text-muted-foreground">
                Conceição não substitui profissional de saúde real. Ela pode orientar com base em recomendações gerais, seguras e amplamente aceitas em hospitais. Se você apresentar sinais de alerta como débito alto, tontura, boca seca, urina escura, falta de ar, dor forte, vômitos ou febre, procure um médico imediatamente.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
