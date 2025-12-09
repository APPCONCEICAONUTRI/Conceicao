import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { Clock, Users } from "lucide-react";

const categories = [
  { value: "caldo", label: "Caldos", icon: "🍲" },
  { value: "mingau", label: "Mingaus", icon: "🥣" },
  { value: "canja", label: "Canjas", icon: "🍜" },
  { value: "purê", label: "Purês", icon: "🥔" },
  { value: "bebida", label: "Bebidas", icon: "🥤" },
];

export default function RecipesPage() {
  const recipesQuery = trpc.recipes.getRecipes.useQuery({});

  const getRecipesByCategory = (category: string) => {
    return recipesQuery.data?.filter((r) => r.category === category) || [];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-8">
      <div className="container">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Receitas Práticas</h1>
          <p className="text-lg text-muted-foreground">
            Receitas baratas, fáceis e seguras para sua alimentação com ileostomia
          </p>
        </div>

        <Tabs defaultValue="caldo" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            {categories.map((cat) => (
              <TabsTrigger key={cat.value} value={cat.value}>
                <span className="mr-2">{cat.icon}</span>
                <span className="hidden sm:inline">{cat.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.value} value={category.value} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {getRecipesByCategory(category.value).map((recipe) => (
                  <Card key={recipe.id} className="card-memphis flex flex-col">
                    <div className="mb-4">
                      <h3 className="font-bold text-xl mb-2">{recipe.title}</h3>
                      <p className="text-muted-foreground text-sm">{recipe.description}</p>
                    </div>

                    <div className="flex gap-4 mb-4 text-sm">
                      {recipe.prepTime && (
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-primary" />
                          <span>{recipe.prepTime} min</span>
                        </div>
                      )}
                      {recipe.servings && (
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4 text-secondary" />
                          <span>{recipe.servings} porção(ões)</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4 flex-1">
                      <div>
                        <p className="font-bold text-sm mb-2 text-muted-foreground">
                          INGREDIENTES:
                        </p>
                        <ul className="space-y-1">
                          {(recipe.ingredients as any[]).map((ing, idx) => (
                            <li key={idx} className="text-sm flex items-start gap-2">
                              <span className="text-primary">•</span>
                              <span>
                                {ing.item} - {ing.amount}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-bold text-sm mb-2 text-muted-foreground">
                          MODO DE PREPARO:
                        </p>
                        <ol className="space-y-1">
                          {(recipe.instructions as string[]).map((step, idx) => (
                            <li key={idx} className="text-sm flex gap-2">
                              <span className="text-primary font-bold">{idx + 1}.</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <Button className="btn-memphis btn-memphis-primary w-full mt-4">
                      Salvar Receita
                    </Button>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Tips Section */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <Card className="card-memphis bg-secondary/10 border-2 border-secondary/20">
            <h3 className="font-bold text-lg mb-3">💡 Dicas de Preparo</h3>
            <ul className="space-y-2 text-sm">
              <li>• Cozinhe bem todos os alimentos até ficarem macios</li>
              <li>• Remova cascas e sementes quando necessário</li>
              <li>• Prepare em pequenas porções e congele</li>
              <li>• Tempere com sal a gosto, evite pimenta</li>
            </ul>
          </Card>

          <Card className="card-memphis bg-accent/10 border-2 border-accent/20">
            <h3 className="font-bold text-lg mb-3">🛒 Compras Econômicas</h3>
            <ul className="space-y-2 text-sm">
              <li>• Compre alimentos da estação (mais baratos)</li>
              <li>• Prefira marcas genéricas</li>
              <li>• Sardinha em lata é ótima proteína barata</li>
              <li>• Congele alimentos para usar depois</li>
            </ul>
          </Card>
        </div>

        {/* Soro Caseiro Special Card */}
        <Card className="card-memphis bg-gradient-to-r from-primary/20 to-secondary/20 border-2 border-primary/30 mt-12">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-2xl mb-4">🥤 Soro Caseiro Essencial</h3>
              <p className="text-muted-foreground mb-4">
                O soro de reidratação caseiro é ESSENCIAL para pacientes com ileostomia, pois repõe os sais e água perdidos.
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 memphis-shadow">
              <p className="font-bold mb-3">Receita Simples:</p>
              <ul className="space-y-2 text-sm">
                <li>• 1 litro de água</li>
                <li>• 1 colher de sopa rasa de açúcar</li>
                <li>• 1/2 colher de chá de sal</li>
              </ul>
              <p className="text-xs text-muted-foreground mt-3">
                Misture bem e beba ao longo do dia em pequenas quantidades. Prepare uma nova quantidade diariamente.
              </p>
            </div>
          </div>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-muted-foreground mb-4">
            Tem dúvidas sobre como preparar estas receitas? Converse com Conceição!
          </p>
          <Button className="btn-memphis btn-memphis-primary">
            Conversar com Conceição
          </Button>
        </div>
      </div>
    </div>
  );
}
