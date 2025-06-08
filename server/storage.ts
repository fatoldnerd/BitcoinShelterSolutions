import { 
  users, 
  contacts, 
  newsletters, 
  treasuryStats,
  type User, 
  type InsertUser, 
  type Contact, 
  type InsertContact,
  type Newsletter,
  type InsertNewsletter,
  type TreasuryStats,
  type InsertTreasuryStats
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  
  createNewsletter(newsletter: InsertNewsletter): Promise<Newsletter>;
  getNewsletters(): Promise<Newsletter[]>;
  
  getTreasuryStats(): Promise<TreasuryStats | undefined>;
  updateTreasuryStats(stats: InsertTreasuryStats): Promise<TreasuryStats>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const [contact] = await db
      .insert(contacts)
      .values(insertContact)
      .returning();
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return await db.select().from(contacts).orderBy(desc(contacts.createdAt));
  }

  async createNewsletter(insertNewsletter: InsertNewsletter): Promise<Newsletter> {
    try {
      const [newsletter] = await db
        .insert(newsletters)
        .values(insertNewsletter)
        .returning();
      return newsletter;
    } catch (error: any) {
      if (error.code === '23505') { // Unique constraint violation
        throw new Error("Email already subscribed");
      }
      throw error;
    }
  }

  async getNewsletters(): Promise<Newsletter[]> {
    return await db.select().from(newsletters).orderBy(desc(newsletters.createdAt));
  }

  async getTreasuryStats(): Promise<TreasuryStats | undefined> {
    const [stats] = await db.select().from(treasuryStats).limit(1);
    return stats || undefined;
  }

  async updateTreasuryStats(stats: InsertTreasuryStats): Promise<TreasuryStats> {
    // Try to update existing record first
    const existing = await this.getTreasuryStats();
    
    if (existing) {
      const [updated] = await db
        .update(treasuryStats)
        .set({ ...stats, lastUpdated: new Date() })
        .where(eq(treasuryStats.id, existing.id))
        .returning();
      return updated;
    } else {
      // Insert new record if none exists
      const [created] = await db
        .insert(treasuryStats)
        .values({ ...stats, lastUpdated: new Date() })
        .returning();
      return created;
    }
  }
}

export const storage = new DatabaseStorage();
