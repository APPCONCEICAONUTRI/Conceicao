import { eq, desc, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, conversations, messages, mealPlans, recipes, foods, suggestedQuestions, progressTracking, notifications, photoUploads, foodReintroduction } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Conversation helpers
export async function createConversation(userId: number, title?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(conversations).values({
    userId,
    title: title || `Conversa de ${new Date().toLocaleDateString('pt-BR')}`,
  });

  return result;
}

export async function getConversations(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(conversations)
    .where(eq(conversations.userId, userId))
    .orderBy(desc(conversations.updatedAt));
}

export async function getConversationById(conversationId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(conversations)
    .where(and(eq(conversations.id, conversationId), eq(conversations.userId, userId)))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// Message helpers
export async function addMessage(conversationId: number, userId: number, role: "user" | "assistant", content: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(messages).values({
    conversationId,
    userId,
    role,
    content,
  });

  return result;
}

export async function getMessages(conversationId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(messages)
    .where(eq(messages.conversationId, conversationId))
    .orderBy(messages.createdAt);
}

// Meal plan helpers
export async function createMealPlan(userId: number, weekStartDate: Date, plan: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(mealPlans).values({
    userId,
    weekStartDate,
    plan,
  });
}

export async function getMealPlan(userId: number, weekStartDate: Date) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(mealPlans)
    .where(and(eq(mealPlans.userId, userId), eq(mealPlans.weekStartDate, weekStartDate)))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getLatestMealPlan(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(mealPlans)
    .where(eq(mealPlans.userId, userId))
    .orderBy(desc(mealPlans.weekStartDate))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// Recipe helpers
export async function getRecipes(category?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (category) {
    return await db.select().from(recipes)
      .where(eq(recipes.category, category))
      .orderBy(recipes.title);
  }

  return await db.select().from(recipes).orderBy(recipes.title);
}

export async function getRecipeById(recipeId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(recipes)
    .where(eq(recipes.id, recipeId))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// Food helpers
export async function getFoods(status?: "recommended" | "avoided" | "caution") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (status) {
    return await db.select().from(foods)
      .where(eq(foods.status, status))
      .orderBy(foods.category, foods.name);
  }

  return await db.select().from(foods).orderBy(foods.category, foods.name);
}

export async function getFoodsByCategory(category: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(foods)
    .where(eq(foods.category, category))
    .orderBy(foods.name);
}

// Suggested questions helpers
export async function getSuggestedQuestions(category?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (category) {
    return await db.select().from(suggestedQuestions)
      .where(eq(suggestedQuestions.category, category))
      .orderBy(suggestedQuestions.order);
  }

  return await db.select().from(suggestedQuestions)
    .orderBy(suggestedQuestions.order);
}

// Progress tracking helpers
export async function addProgressTracking(userId: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(progressTracking).values({
    userId,
    date: new Date(),
    ...data,
  });
}

export async function getProgressTracking(userId: number, days: number = 30) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  return await db.select().from(progressTracking)
    .where(and(eq(progressTracking.userId, userId)))
    .orderBy(desc(progressTracking.date));
}

// Notification helpers
export async function createNotification(userId: number, type: string, title: string, content?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(notifications).values({
    userId,
    type,
    title,
    content,
  });
}

export async function getNotifications(userId: number, unreadOnly: boolean = false) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (unreadOnly) {
    return await db.select().from(notifications)
      .where(and(eq(notifications.userId, userId), eq(notifications.isRead, false)))
      .orderBy(desc(notifications.createdAt));
  }

  return await db.select().from(notifications)
    .where(eq(notifications.userId, userId))
    .orderBy(desc(notifications.createdAt));
}

export async function markNotificationAsRead(notificationId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.update(notifications)
    .set({ isRead: true })
    .where(eq(notifications.id, notificationId));
}

// Photo upload helpers
export async function addPhotoUpload(userId: number, type: string, url: string, fileKey: string, notes?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(photoUploads).values({
    userId,
    type,
    url,
    fileKey,
    notes,
  });
}

export async function getPhotoUploads(userId: number, type?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (type) {
    return await db.select().from(photoUploads)
      .where(and(eq(photoUploads.userId, userId), eq(photoUploads.type, type)))
      .orderBy(desc(photoUploads.createdAt));
  }

  return await db.select().from(photoUploads)
    .where(eq(photoUploads.userId, userId))
    .orderBy(desc(photoUploads.createdAt));
}

// Food reintroduction helpers
export async function createFoodReintroduction(userId: number, foodId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(foodReintroduction).values({
    userId,
    foodId,
    startDate: new Date(),
  });
}

export async function getFoodReintroductions(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(foodReintroduction)
    .where(eq(foodReintroduction.userId, userId))
    .orderBy(desc(foodReintroduction.startDate));
}

export async function updateFoodReintroductionStatus(reintroductionId: number, status: "planned" | "in_progress" | "successful" | "failed", notes?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.update(foodReintroduction)
    .set({ status, notes })
    .where(eq(foodReintroduction.id, reintroductionId));
}
