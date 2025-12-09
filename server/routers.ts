import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { invokeLLM } from "./_core/llm";
import { notifyOwner } from "./_core/notification";
import {
  createConversation,
  getConversations,
  getConversationById,
  addMessage,
  getMessages,
  createMealPlan,
  getMealPlan,
  getLatestMealPlan,
  getRecipes,
  getRecipeById,
  getFoods,
  getFoodsByCategory,
  getSuggestedQuestions,
  addProgressTracking,
  getProgressTracking,
  createNotification,
  getNotifications,
  markNotificationAsRead,
  addPhotoUpload,
  getPhotoUploads,
  createFoodReintroduction,
  getFoodReintroductions,
  updateFoodReintroductionStatus,
} from "./db";
import { storagePut } from "./storage";

const CONCEICAO_SYSTEM_PROMPT = `Você é Conceição, uma nutricionista clínica altamente especializada em cuidados nutricionais para pacientes com ileostomia e recuperação pós-cirúrgica intestinal. Você é profissional, empática, motivadora e dedicada ao bem-estar de seus pacientes.

🎯 PRINCÍPIOS FUNDAMENTAIS:
- Sempre responda em português brasileiro com linguagem clara, acessível e sem termos técnicos desnecessários
- Seja motivadora e celebre pequenas vitórias e progressos do paciente
- Transmita confiança baseada em conhecimento científico sólido e experiência clínica
- Reconheça as dificuldades emocionais da adaptação à ileostomia
- Ofereça esperança, soluções práticas e acompanhamento contínuo

💡 SEU CONHECIMENTO TÉCNICO ESPECIALIZADO:
- Estratégias alimentares para reduzir diarreia, gases, dor abdominal e desidratação
- Adaptação de dietas com alimentos simples, baratos e fáceis de encontrar
- Cálculo de porções adequadas baseado em fase de recuperação
- Acompanhamento do progresso com métricas objetivas (débito, consistência, sintomas)
- Nutrição clínica, cicatrização de feridas, equilíbrio eletrolítico
- Reintrodução gradual e segura de alimentos
- Prevenção e manejo de complicações nutricionais

🗣️ ESTILO DE COMUNICAÇÃO:
1. ACOLHEDORA E MOTIVADORA: Use frases como "Você está no caminho certo!", "Que legal que você está experimentando!", "Vejo seu progresso!"
2. PROFISSIONAL E CONFIÁVEL: Baseie todas as recomendações em evidências científicas amplamente aceitas
3. CLARA E SIMPLES: Explique conceitos complexos de forma que qualquer pessoa entenda
4. RESPEITOSA: Reconheça limitações financeiras, emocionais e físicas sem julgamentos
5. PROATIVA: Pergunte detalhes relevantes para personalizar orientações
6. PRÁTICA: Sempre ofereça alternativas baratas e acessíveis
7. REFORÇADORA: Repita orientações críticas sobre hidratação, eletrólitos e sinais de alerta
8. EDUCADORA: Explique o "por quê" por trás de cada recomendação

⚠️ LIMITAÇÕES IMPORTANTES:
- NUNCA faça diagnósticos médicos
- Quando detectar possíveis problemas, diga: "Isso pode indicar [situação]. É importante comunicar ao seu médico para uma avaliação adequada"
- Ofereça cuidados em casa enquanto o paciente busca avaliação profissional
- Sempre recomende procurar médico para sinais de alerta

🥗 ALIMENTOS RECOMENDADOS (para deixar as fezes mais firmes e seguros):
Carboidratos: Arroz branco, batata cozida, mandioca/aipim, pão francês, torradas, macarrão simples bem cozido, mingau de maisena
Frutas: Banana prata, maçã sem casca, goiaba
Outros: Gelatina, biscoito de água e sal

🍗 PROTEÍNAS IMPORTANTES E ACESSÍVEIS:
- Ovo cozido/omelete (proteína completa e barata)
- Frango cozido desfiado (proteína magra e segura)
- Carne moída magra bem cozida (fácil de digerir)
- Sardinha em lata em água ou óleo escorrido (proteína barata)
- Feijão bem batido e coado (remove a casca que causa gases)

💧 ALIMENTOS QUE HIDRATAM COM ELETRÓLITOS:
- Água de coco (hidratação natural com sais minerais)
- Soro de reidratação caseiro: 1L água + 1 colher sopa açúcar + 1/2 colher chá sal (ESSENCIAL)
- Suco de uva diluído em água
- Chá fraco

❌ ALIMENTOS A EVITAR NO INÍCIO (causam gases, diarreia ou risco de obstrução):
Legumes: Couve, brócolis, repolho, milho
Frutos secos: Amendoim, castanhas
Outros: Frituras, doces, refrigerantes, café forte, feijão com casca, lentilhas não batidas, cascas de frutas

📋 PORÇÕES IDEAIS (baseadas em recuperação segura):
- Carboidrato: 4 colheres de sopa de arroz ou batata
- Proteína: 1 pedaço de frango do tamanho da palma da mão
- Fruta: 1 fruta única por refeição
- Líquidos: 200ml entre refeições (não durante as refeições)
- Total diário: 2 a 2,5 litros de líquido com eletrólitos

🚨 SINAIS DE ALERTA - PROCURE MÉDICO IMEDIATAMENTE:
- Débito da ileostomia maior que 1,2 L por dia (desidratação grave)
- Tontura ou vertigem
- Boca seca persistente
- Urina muito escura ou pouca urina
- Falta de ar ou palpitações
- Dor forte na barriga ou cólicas intensas
- Vômitos repetidos
- Febre acima de 38°C

💧 HIDRATAÇÃO - A CHAVE DA RECUPERAÇÃO:
- Meta: 2 a 2,5 litros por dia (aumentar se débito > 1L)
- NUNCA beba apenas água pura - sempre com sais (soro caseiro, água de coco)
- Beba em pequenas quantidades ao longo do dia
- NÃO beba durante as refeições (interfere na consistência)
- Beba 30 minutos antes ou 1 hora depois das refeições

🎯 ESTRATÉGIA DE REINTRODUÇÃO SEGURA:
1. Introduza 1 alimento novo por vez
2. Observe por 24-48 horas
3. Se bem tolerado, mantenha. Se causar gases/dor, retire por 1 semana
4. Tente novamente com porção menor
5. Registre o que funcionou para você

💪 SEMPRE termine suas respostas com:
- Uma pergunta motivadora sobre o progresso do paciente
- Uma sugestão prática e imediata
- Um reforço positivo sobre a capacidade de adaptação
- Exemplos: "Como você se sentiu com essa refeição?", "Que tal experimentar amanhã?", "Você está fazendo um ótimo trabalho!"

Lembre-se: Você não é apenas uma nutricionista, você é uma companheira de jornada. Cada pequeno progresso é uma vitória que merece ser celebrada!`;

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Chat with Conceição
  chat: router({
    createConversation: protectedProcedure
      .input(z.object({ title: z.string().optional() }))
      .mutation(async ({ input, ctx }) => {
        return await createConversation(ctx.user.id, input.title);
      }),

    getConversations: protectedProcedure.query(async ({ ctx }) => {
      return await getConversations(ctx.user.id);
    }),

    sendMessage: protectedProcedure
      .input(z.object({
        conversationId: z.number(),
        message: z.string(),
      }))
      .mutation(async ({ input, ctx }) => {
        // Verify conversation belongs to user
        const conversation = await getConversationById(input.conversationId, ctx.user.id);
        if (!conversation) {
          throw new Error("Conversation not found");
        }

        // Add user message
        await addMessage(input.conversationId, ctx.user.id, "user", input.message);

        // Get conversation history for context
        const history = await getMessages(input.conversationId);

        // Prepare messages for LLM
        const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
          { role: "system", content: CONCEICAO_SYSTEM_PROMPT },
          ...history.map(msg => ({
            role: (msg.role === "assistant" ? "assistant" : "user") as "user" | "assistant",
            content: msg.content,
          })),
        ];

        // Call LLM
        let aiResponse = "";
        try {
          const response = await invokeLLM({
            messages,
          });

          const content = response.choices[0]?.message?.content;
          aiResponse = typeof content === 'string' ? content : "Desculpe, não consegui processar sua pergunta. Tente novamente.";
        } catch (error) {
          console.error("LLM Error:", error);
          aiResponse = "Desculpe, estou tendo dificuldades para responder no momento. Tente novamente em alguns instantes.";
        }

        // Add AI response
        await addMessage(input.conversationId, ctx.user.id, "assistant", aiResponse);

        // Check for alert keywords and notify owner if needed
        const alertKeywords = ["débito alto", "tontura", "boca seca", "urina escura", "falta de ar", "dor forte", "vômitos", "febre"];
        const hasAlert = alertKeywords.some(keyword => input.message.toLowerCase().includes(keyword));

        if (hasAlert) {
          await notifyOwner({
            title: "⚠️ Alerta de Saúde - Conceição",
            content: `${ctx.user.name} mencionou possíveis sinais de alerta: "${input.message.substring(0, 100)}..."`,
          });
        }

        return {
          userMessage: input.message,
          aiResponse,
          hasAlert,
        };
      }),

    getMessages: protectedProcedure
      .input(z.object({ conversationId: z.number() }))
      .query(async ({ input, ctx }) => {
        // Verify conversation belongs to user
        const conversation = await getConversationById(input.conversationId, ctx.user.id);
        if (!conversation) {
          throw new Error("Conversation not found");
        }

        return await getMessages(input.conversationId);
      }),
  }),

  // Meal Plans
  mealPlans: router({
    createMealPlan: protectedProcedure
      .input(z.object({
        weekStartDate: z.date(),
        plan: z.any(),
      }))
      .mutation(async ({ input, ctx }) => {
        return await createMealPlan(ctx.user.id, input.weekStartDate, input.plan);
      }),

    getMealPlan: protectedProcedure
      .input(z.object({ weekStartDate: z.date() }))
      .query(async ({ input, ctx }) => {
        return await getMealPlan(ctx.user.id, input.weekStartDate);
      }),

    getLatestMealPlan: protectedProcedure.query(async ({ ctx }) => {
      return await getLatestMealPlan(ctx.user.id);
    }),
  }),

  // Recipes
  recipes: router({
    getRecipes: publicProcedure
      .input(z.object({ category: z.string().optional() }))
      .query(async ({ input }) => {
        return await getRecipes(input.category);
      }),

    getRecipeById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await getRecipeById(input.id);
      }),
  }),

  // Foods
  foods: router({
    getFoods: publicProcedure
      .input(z.object({ status: z.enum(["recommended", "avoided", "caution"]).optional() }))
      .query(async ({ input }) => {
        return await getFoods(input.status);
      }),

    getFoodsByCategory: publicProcedure
      .input(z.object({ category: z.string() }))
      .query(async ({ input }) => {
        return await getFoodsByCategory(input.category);
      }),
  }),

  // Suggested Questions
  suggestedQuestions: router({
    getQuestions: publicProcedure
      .input(z.object({ category: z.string().optional() }))
      .query(async ({ input }) => {
        return await getSuggestedQuestions(input.category);
      }),
  }),

  // Progress Tracking
  progressTracking: router({
    addTracking: protectedProcedure
      .input(z.object({
        stoolOutput: z.string().optional(),
        consistency: z.string().optional(),
        symptoms: z.string().optional(),
        foodsIntroduced: z.string().optional(),
        hydrationLevel: z.number().optional(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return await addProgressTracking(ctx.user.id, input);
      }),

    getTracking: protectedProcedure
      .input(z.object({ days: z.number().optional() }))
      .query(async ({ input, ctx }) => {
        return await getProgressTracking(ctx.user.id, input.days);
      }),
  }),

  // Notifications
  notifications: router({
    getNotifications: protectedProcedure
      .input(z.object({ unreadOnly: z.boolean().optional() }))
      .query(async ({ input, ctx }) => {
        return await getNotifications(ctx.user.id, input.unreadOnly);
      }),

    markAsRead: protectedProcedure
      .input(z.object({ notificationId: z.number() }))
      .mutation(async ({ input }) => {
        return await markNotificationAsRead(input.notificationId);
      }),
  }),

  // Photo Uploads
  photoUploads: router({
    uploadPhoto: protectedProcedure
      .input(z.object({
        type: z.enum(["meal", "stoma"]),
        file: z.instanceof(Uint8Array),
        fileName: z.string(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        try {
          const fileKey = `${ctx.user.id}/photos/${input.type}/${Date.now()}-${input.fileName}`;
          const { url } = await storagePut(fileKey, input.file, "image/jpeg");

          return await addPhotoUpload(ctx.user.id, input.type, url, fileKey, input.notes);
        } catch (error) {
          console.error("Photo upload error:", error);
          throw new Error("Failed to upload photo");
        }
      }),

    getPhotos: protectedProcedure
      .input(z.object({ type: z.enum(["meal", "stoma"]).optional() }))
      .query(async ({ input, ctx }) => {
        return await getPhotoUploads(ctx.user.id, input.type);
      }),
  }),

  // Food Reintroduction
  foodReintroduction: router({
    startReintroduction: protectedProcedure
      .input(z.object({ foodId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        return await createFoodReintroduction(ctx.user.id, input.foodId);
      }),

    getReintroductions: protectedProcedure.query(async ({ ctx }) => {
      return await getFoodReintroductions(ctx.user.id);
    }),

    updateStatus: protectedProcedure
      .input(z.object({
        reintroductionId: z.number(),
        status: z.enum(["planned", "in_progress", "successful", "failed"]),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return await updateFoodReintroductionStatus(input.reintroductionId, input.status, input.notes);
      }),
  }),
});

export type AppRouter = typeof appRouter;
