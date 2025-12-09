import { drizzle } from "drizzle-orm/mysql2";
import { recipes, foods, suggestedQuestions } from "./seedData.mjs";
import * as schema from "../drizzle/schema.ts";

const db = drizzle(process.env.DATABASE_URL);

async function seed() {
  console.log("🌱 Starting seed...");

  try {
    // Seed recipes
    console.log("📖 Seeding recipes...");
    for (const recipe of recipes) {
      await db.insert(schema.recipes).values({
        title: recipe.title,
        description: recipe.description,
        category: recipe.category,
        ingredients: recipe.ingredients,
        instructions: recipe.instructions,
        prepTime: recipe.prepTime,
        servings: recipe.servings,
        isRecommended: true,
      });
    }
    console.log(`✅ ${recipes.length} recipes seeded`);

    // Seed foods
    console.log("🥗 Seeding foods...");
    for (const food of foods) {
      await db.insert(schema.foods).values({
        name: food.name,
        category: food.category,
        status: food.status,
        explanation: food.explanation,
        alternatives: food.alternatives || null,
      });
    }
    console.log(`✅ ${foods.length} foods seeded`);

    // Seed suggested questions
    console.log("❓ Seeding suggested questions...");
    for (const question of suggestedQuestions) {
      await db.insert(schema.suggestedQuestions).values({
        question: question.question,
        category: question.category,
        order: question.order,
      });
    }
    console.log(`✅ ${suggestedQuestions.length} suggested questions seeded`);

    console.log("🎉 Seed completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  }
}

seed();
