import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Meal plan data
const mealPlanTemplate = {
  monday: {
    breakfast: { name: "Mingau de Maisena", items: ["1 xícara de leite", "3 colheres de sopa de maisena", "1 colher de chá de açúcar"], portions: "1 xícara", hydration: "200ml de leite" },
    midMorning: { name: "Banana Prata", items: ["1 banana prata madura"], portions: "1 unidade", hydration: "Beba água de coco após 1 hora" },
    lunch: { name: "Arroz com Frango", items: ["4 colheres de sopa de arroz branco", "1 peito de frango cozido desfiado", "1 cenoura cozida em rodelas"], portions: "Porção média", hydration: "Não beba durante a refeição" },
    afternoon: { name: "Maçã sem Casca", items: ["1 maçã sem casca em cubos"], portions: "1 fruta", hydration: "Beba soro caseiro após 1 hora" },
    dinner: { name: "Canja de Frango", items: ["1 xícara de caldo de frango", "3 colheres de sopa de arroz", "Frango desfiado"], portions: "1 tigela", hydration: "200ml de caldo" },
  },
  tuesday: {
    breakfast: { name: "Pão com Ovo", items: ["2 fatias de pão francês", "1 ovo cozido"], portions: "Pequena", hydration: "Chá fraco" },
    midMorning: { name: "Goiaba", items: ["1 goiaba madura"], portions: "1 fruta", hydration: "Água de coco" },
    lunch: { name: "Batata com Sardinha", items: ["4 colheres de sopa de batata cozida", "1 lata de sardinha em água"], portions: "Porção média", hydration: "Não beba durante" },
    afternoon: { name: "Biscoito de Água e Sal", items: ["5 biscoitos"], portions: "Pequena", hydration: "Soro caseiro" },
    dinner: { name: "Purê de Batata", items: ["1 xícara de purê de batata", "1 colher de sopa de manteiga"], portions: "1 tigela", hydration: "Chá morno" },
  },
  wednesday: {
    breakfast: { name: "Gelatina com Leite", items: ["1 xícara de gelatina", "1/2 xícara de leite"], portions: "1 xícara", hydration: "Leite" },
    midMorning: { name: "Banana Prata", items: ["1 banana prata"], portions: "1 unidade", hydration: "Água de coco" },
    lunch: { name: "Arroz com Carne Moída", items: ["4 colheres de sopa de arroz", "100g de carne moída magra", "Mandioca cozida"], portions: "Porção média", hydration: "Não beba durante" },
    afternoon: { name: "Maçã sem Casca", items: ["1 maçã sem casca"], portions: "1 fruta", hydration: "Soro caseiro" },
    dinner: { name: "Caldo de Carne", items: ["1 xícara de caldo de carne", "Legumes cozidos bem macios"], portions: "1 tigela", hydration: "200ml de caldo" },
  },
  thursday: {
    breakfast: { name: "Mingau de Aveia", items: ["1 xícara de leite", "3 colheres de sopa de aveia fina", "1 colher de chá de mel"], portions: "1 xícara", hydration: "Leite" },
    midMorning: { name: "Goiaba", items: ["1 goiaba"], portions: "1 fruta", hydration: "Água de coco" },
    lunch: { name: "Frango com Mandioca", items: ["1 peito de frango cozido", "4 colheres de sopa de mandioca cozida"], portions: "Porção média", hydration: "Não beba durante" },
    afternoon: { name: "Biscoito de Água e Sal", items: ["5 biscoitos"], portions: "Pequena", hydration: "Soro caseiro" },
    dinner: { name: "Sopa de Legumes", items: ["1 xícara de caldo", "Cenoura, abóbora, batata bem cozidas"], portions: "1 tigela", hydration: "200ml de caldo" },
  },
  friday: {
    breakfast: { name: "Pão Tostado com Mel", items: ["2 fatias de pão tostado", "1 colher de chá de mel"], portions: "Pequena", hydration: "Chá fraco" },
    midMorning: { name: "Banana Prata", items: ["1 banana prata"], portions: "1 unidade", hydration: "Água de coco" },
    lunch: { name: "Arroz com Ovo", items: ["4 colheres de sopa de arroz", "2 ovos cozidos", "Cenoura cozida"], portions: "Porção média", hydration: "Não beba durante" },
    afternoon: { name: "Maçã sem Casca", items: ["1 maçã sem casca"], portions: "1 fruta", hydration: "Soro caseiro" },
    dinner: { name: "Canja Leve", items: ["1 xícara de caldo de frango", "2 colheres de sopa de arroz"], portions: "1 tigela", hydration: "200ml de caldo" },
  },
  saturday: {
    breakfast: { name: "Leite com Maisena", items: ["1 xícara de leite", "3 colheres de sopa de maisena"], portions: "1 xícara", hydration: "Leite" },
    midMorning: { name: "Goiaba", items: ["1 goiaba"], portions: "1 fruta", hydration: "Água de coco" },
    lunch: { name: "Batata com Frango", items: ["4 colheres de sopa de batata cozida", "1 peito de frango desfiado"], portions: "Porção média", hydration: "Não beba durante" },
    afternoon: { name: "Biscoito de Água e Sal", items: ["5 biscoitos"], portions: "Pequena", hydration: "Soro caseiro" },
    dinner: { name: "Purê com Caldo", items: ["1 xícara de purê de batata", "1/2 xícara de caldo de carne"], portions: "1 tigela", hydration: "200ml de caldo" },
  },
  sunday: {
    breakfast: { name: "Pão com Queijo", items: ["2 fatias de pão francês", "1 fatia de queijo meia cura"], portions: "Pequena", hydration: "Chá fraco" },
    midMorning: { name: "Banana Prata", items: ["1 banana prata"], portions: "1 unidade", hydration: "Água de coco" },
    lunch: { name: "Arroz com Sardinha", items: ["4 colheres de sopa de arroz", "1 lata de sardinha", "Mandioca cozida"], portions: "Porção média", hydration: "Não beba durante" },
    afternoon: { name: "Maçã sem Casca", items: ["1 maçã sem casca"], portions: "1 fruta", hydration: "Soro caseiro" },
    dinner: { name: "Caldo de Legumes", items: ["1 xícara de caldo", "Legumes bem cozidos"], portions: "1 tigela", hydration: "200ml de caldo" },
  },
};

const daysOfWeek = [
  { key: "monday", label: "Segunda" },
  { key: "tuesday", label: "Terça" },
  { key: "wednesday", label: "Quarta" },
  { key: "thursday", label: "Quinta" },
  { key: "friday", label: "Sexta" },
  { key: "saturday", label: "Sábado" },
  { key: "sunday", label: "Domingo" },
];

const mealTypes = [
  { key: "breakfast", label: "Café da Manhã", icon: "🌅" },
  { key: "midMorning", label: "Meio da Manhã", icon: "☕" },
  { key: "lunch", label: "Almoço", icon: "🍽️" },
  { key: "afternoon", label: "Lanche", icon: "🍌" },
  { key: "dinner", label: "Jantar", icon: "🌙" },
];

export default function MealPlanPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-8">
      <div className="container">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Plano Alimentar Semanal</h1>
          <p className="text-lg text-muted-foreground">
            Um plano completo de 7 dias com refeições baratas e seguras para sua recuperação
          </p>
        </div>

        <Tabs defaultValue="monday" className="w-full">
          <TabsList className="grid w-full grid-cols-7 mb-8">
            {daysOfWeek.map((day) => (
              <TabsTrigger key={day.key} value={day.key}>
                {day.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {daysOfWeek.map((day) => {
            const dayPlan = mealPlanTemplate[day.key as keyof typeof mealPlanTemplate];
            return (
              <TabsContent key={day.key} value={day.key} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {mealTypes.map((meal) => {
                    const mealData = dayPlan[meal.key as keyof typeof dayPlan];
                    return (
                      <Card key={meal.key} className="card-memphis">
                        <div className="flex items-start gap-4 mb-4">
                          <span className="text-3xl">{meal.icon}</span>
                          <div>
                            <h3 className="font-bold text-lg">{meal.label}</h3>
                            <p className="text-primary font-semibold">{mealData.name}</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-2">
                              INGREDIENTES:
                            </p>
                            <ul className="space-y-1">
                              {mealData.items.map((item: string, idx: number) => (
                                <li key={idx} className="text-sm flex items-start gap-2">
                                  <span className="text-primary">•</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-3 border-t-2 border-black/10">
                            <p className="text-sm font-semibold text-muted-foreground mb-1">
                              PORÇÃO:
                            </p>
                            <p className="text-sm font-bold">{mealData.portions}</p>
                          </div>

                          <div className="pt-2">
                            <p className="text-sm font-semibold text-muted-foreground mb-1">
                              HIDRATAÇÃO:
                            </p>
                            <p className="text-sm font-bold text-secondary">
                              {mealData.hydration}
                            </p>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>

                <Card className="card-memphis bg-secondary/10 border-2 border-secondary/20">
                  <div className="flex gap-3 items-start">
                    <span className="text-2xl">💡</span>
                    <div>
                      <p className="font-bold mb-2">Dica do Dia</p>
                      <p className="text-muted-foreground">
                        Lembre-se de beber pequenas quantidades de líquido entre as refeições. Priorize água de coco ou soro caseiro para manter a hidratação com eletrólitos. Evite beber enquanto come, pois interfere na consistência da saída da ileostomia.
                      </p>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>

        {/* Important Notes */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <Card className="card-memphis bg-primary/10 border-2 border-primary/20">
            <h3 className="font-bold text-lg mb-3">✅ Alimentos Recomendados</h3>
            <ul className="space-y-2 text-sm">
              <li>• Arroz branco, batata cozida, banana prata</li>
              <li>• Ovo cozido, frango cozido, carne moída magra</li>
              <li>• Cenoura cozida, mandioca, pão francês</li>
              <li>• Água de coco, soro caseiro, chá fraco</li>
            </ul>
          </Card>

          <Card className="card-memphis bg-destructive/10 border-2 border-destructive/20">
            <h3 className="font-bold text-lg mb-3">❌ Alimentos a Evitar</h3>
            <ul className="space-y-2 text-sm">
              <li>• Couve, brócolis, repolho, milho</li>
              <li>• Frituras, doces, refrigerantes</li>
              <li>• Café forte, casca de frutas</li>
              <li>• Feijão com casca, amendoim</li>
            </ul>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <p className="text-muted-foreground mb-4">
            Tem dúvidas sobre este plano? Converse com Conceição!
          </p>
          <Button className="btn-memphis btn-memphis-primary">
            Conversar com Conceição
          </Button>
        </div>
      </div>
    </div>
  );
}
