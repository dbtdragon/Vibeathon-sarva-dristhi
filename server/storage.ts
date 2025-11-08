// server/storage.ts - referenced from javascript_database and javascript_log_in_with_replit blueprints
import {
  users,
  type User,
  type UpsertUser,
  sellerApplications,
  type InsertSellerApplication,
  type SellerApplication,
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations - required for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Seller application operations
  createSellerApplication(application: InsertSellerApplication): Promise<SellerApplication>;
  getSellerApplication(id: string): Promise<SellerApplication | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations - required for Replit Auth
  
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Seller application operations
  async createSellerApplication(application: InsertSellerApplication): Promise<SellerApplication> {
    const [created] = await db
      .insert(sellerApplications)
      .values(application)
      .returning();
    return created;
  }

  async getSellerApplication(id: string): Promise<SellerApplication | undefined> {
    const [application] = await db
      .select()
      .from(sellerApplications)
      .where(eq(sellerApplications.id, id));
    return application;
  }
}

export const storage = new DatabaseStorage();
