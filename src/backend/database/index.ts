// src/backend/database/index.ts
import { generateAppData } from './generator';

// In-memory Database
class AppDatabase {
  private data: any = null;

  private async ensureData() {
    if (!this.data) {
      this.data = await generateAppData();
    }
  }

  async getUsers() {
    await this.ensureData();
    return this.data.users;
  }

  async getPosts() {
    await this.ensureData();
    return this.data.posts;
  }

  async getReels() {
    await this.ensureData();
    return this.data.reels;
  }

  async getMatches() {
    await this.ensureData();
    return this.data.matches;
  }

  async getClubs() {
    await this.ensureData();
    return this.data.clubs;
  }

  async getCourts() {
    await this.ensureData();
    return this.data.courts;
  }

  async getTournaments() {
    await this.ensureData();
    return this.data.tournaments;
  }
}

export const Database = new AppDatabase();
