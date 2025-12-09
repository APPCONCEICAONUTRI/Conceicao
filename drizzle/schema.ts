import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, json } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Conversations table - stores chat sessions between user and Conceição
 */
export const conversations = mysqlTable("conversations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Conversation = typeof conversations.$inferSelect;
export type InsertConversation = typeof conversations.$inferInsert;

/**
 * Messages table - stores individual messages in conversations
 */
export const messages = mysqlTable("messages", {
  id: int("id").autoincrement().primaryKey(),
  conversationId: int("conversationId").notNull(),
  userId: int("userId").notNull(),
  role: mysqlEnum("role", ["user", "assistant"]).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Message = typeof messages.$inferSelect;
export type InsertMessage = typeof messages.$inferInsert;

/**
 * Meal plans table - stores weekly meal plans for users
 */
export const mealPlans = mysqlTable("mealPlans", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  weekStartDate: timestamp("weekStartDate").notNull(),
  plan: json("plan").notNull(), // JSON structure with 7 days of meals
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type MealPlan = typeof mealPlans.$inferSelect;
export type InsertMealPlan = typeof mealPlans.$inferInsert;

/**
 * Recipes table - stores recipes with ingredients and instructions
 */
export const recipes = mysqlTable("recipes", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  ingredients: json("ingredients").notNull(), // Array of ingredient objects
  instructions: json("instructions").notNull(), // Array of instruction steps
  prepTime: int("prepTime"), // in minutes
  servings: int("servings"),
  category: varchar("category", { length: 100 }), // e.g., "caldo", "mingau", "canja", "purê"
  isRecommended: boolean("isRecommended").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Recipe = typeof recipes.$inferSelect;
export type InsertRecipe = typeof recipes.$inferInsert;

/**
 * Foods table - stores recommended and avoided foods with explanations
 */
export const foods = mysqlTable("foods", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(), // e.g., "carboidrato", "proteína", "fruta"
  status: mysqlEnum("status", ["recommended", "avoided", "caution"]).notNull(),
  explanation: text("explanation"),
  alternatives: text("alternatives"), // Comma-separated alternatives
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Food = typeof foods.$inferSelect;
export type InsertFood = typeof foods.$inferInsert;

/**
 * Suggested questions table - stores pre-defined questions to help users
 */
export const suggestedQuestions = mysqlTable("suggestedQuestions", {
  id: int("id").autoincrement().primaryKey(),
  question: text("question").notNull(),
  category: varchar("category", { length: 100 }), // e.g., "hidratação", "alimentos", "gases"
  order: int("order"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SuggestedQuestion = typeof suggestedQuestions.$inferSelect;
export type InsertSuggestedQuestion = typeof suggestedQuestions.$inferInsert;

/**
 * Progress tracking table - stores user progress and observations
 */
export const progressTracking = mysqlTable("progressTracking", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  date: timestamp("date").notNull(),
  stoolOutput: varchar("stoolOutput", { length: 100 }), // e.g., "1.2L", "normal", "diarreia"
  consistency: varchar("consistency", { length: 100 }), // e.g., "firme", "pastosa", "líquida"
  symptoms: text("symptoms"), // Comma-separated symptoms
  foodsIntroduced: text("foodsIntroduced"), // Comma-separated foods
  hydrationLevel: int("hydrationLevel"), // 1-5 scale
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ProgressTracking = typeof progressTracking.$inferSelect;
export type InsertProgressTracking = typeof progressTracking.$inferInsert;

/**
 * Notifications table - stores notifications for users
 */
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: varchar("type", { length: 100 }).notNull(), // e.g., "alert", "reminder", "achievement"
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content"),
  isRead: boolean("isRead").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

/**
 * Photo uploads table - stores references to user-uploaded photos
 */
export const photoUploads = mysqlTable("photoUploads", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: varchar("type", { length: 100 }).notNull(), // e.g., "meal", "stoma"
  url: varchar("url", { length: 500 }).notNull(), // S3 URL
  fileKey: varchar("fileKey", { length: 500 }).notNull(), // S3 file key
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PhotoUpload = typeof photoUploads.$inferSelect;
export type InsertPhotoUpload = typeof photoUploads.$inferInsert;

/**
 * Food reintroduction tracking table - tracks gradual food reintroduction
 */
export const foodReintroduction = mysqlTable("foodReintroduction", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  foodId: int("foodId").notNull(),
  startDate: timestamp("startDate").notNull(),
  status: mysqlEnum("status", ["planned", "in_progress", "successful", "failed"]).default("planned"),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FoodReintroduction = typeof foodReintroduction.$inferSelect;
export type InsertFoodReintroduction = typeof foodReintroduction.$inferInsert;
