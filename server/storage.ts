import { 
  type User, 
  type InsertUser,
  type ChatMessage,
  type InsertChatMessage,
  type UserPreference,
  type InsertUserPreference,
  type Task,
  type Note,
  type Transaction,
  type DailyPhoto,
  type MoodRating
} from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Chat operations
  getChatHistory(limit?: number): Promise<ChatMessage[]>;
  addChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  clearChatHistory(): Promise<void>;
  
  // User preferences operations
  getUserPreference(key: string): Promise<UserPreference | undefined>;
  setUserPreference(preference: InsertUserPreference): Promise<UserPreference>;
  getAllUserPreferences(): Promise<UserPreference[]>;
  
  // Data access for AI context
  getAllTasks(): Promise<Task[]>;
  getAllNotes(): Promise<Note[]>;
  getAllTransactions(): Promise<Transaction[]>;
  getAllPhotos(): Promise<DailyPhoto[]>;
  getAllMoodRatings(): Promise<MoodRating[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private chatMessages: ChatMessage[];
  private userPreferences: Map<string, UserPreference>;
  private tasks: Task[];
  private notes: Note[];
  private transactions: Transaction[];
  private photos: DailyPhoto[];
  private moodRatings: MoodRating[];

  constructor() {
    this.users = new Map();
    this.chatMessages = [];
    this.userPreferences = new Map();
    this.tasks = [];
    this.notes = [];
    this.transactions = [];
    this.photos = [];
    this.moodRatings = [];
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getChatHistory(limit?: number): Promise<ChatMessage[]> {
    const messages = [...this.chatMessages].reverse();
    return limit ? messages.slice(0, limit) : messages;
  }

  async addChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const chatMessage: ChatMessage = {
      id: randomUUID(),
      ...message,
      timestamp: new Date(),
    };
    this.chatMessages.push(chatMessage);
    return chatMessage;
  }

  async clearChatHistory(): Promise<void> {
    this.chatMessages = [];
  }

  async getUserPreference(key: string): Promise<UserPreference | undefined> {
    return this.userPreferences.get(key);
  }

  async setUserPreference(preference: InsertUserPreference): Promise<UserPreference> {
    const existingPref = this.userPreferences.get(preference.key);
    const userPref: UserPreference = {
      id: existingPref?.id || randomUUID(),
      key: preference.key,
      value: preference.value,
      category: preference.category ?? null,
      updatedAt: new Date(),
    };
    this.userPreferences.set(preference.key, userPref);
    return userPref;
  }

  async getAllUserPreferences(): Promise<UserPreference[]> {
    return Array.from(this.userPreferences.values());
  }

  async getAllTasks(): Promise<Task[]> {
    return this.tasks;
  }

  async getAllNotes(): Promise<Note[]> {
    return this.notes;
  }

  async getAllTransactions(): Promise<Transaction[]> {
    return this.transactions;
  }

  async getAllPhotos(): Promise<DailyPhoto[]> {
    return this.photos;
  }

  async getAllMoodRatings(): Promise<MoodRating[]> {
    return this.moodRatings;
  }
}

export const storage = new MemStorage();
