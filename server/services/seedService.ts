// © Yusuf Tekmil - All Rights Reserved
import { adminDb } from '../firebaseAdmin';
import { USERS, POSTS, CLUBS, COURTS, MATCHS, TOURNAMENTS, CONFIGURATIONS } from '../../src/constants/appData';

export const SeedService = {
  seedIfNeeded: async () => {
    const usersSnapshot = await adminDb.collection('users').limit(1).get();
    if (!usersSnapshot.empty) {
      console.log("Database already seeded. Skipping initial seed.");
      return;
    }
    await SeedService.seedAll();
  },
  seedAll: async () => {
    console.log("Seeding database...");
    
    // Seed Users
    for (const user of USERS) {
      const { id, ...data } = user;
      await adminDb.collection('users').doc(id).set(data);
    }
    // Seed Posts
    for (const post of POSTS) {
      const { id, ...data } = post;
      await adminDb.collection('posts').doc(id).set(data);
    }

    // Seed Clubs
    for (const club of CLUBS) {
      const { id, ...data } = club;
      await adminDb.collection('clubs').doc(id).set(data);
    }

    // Seed Courts
    for (const court of COURTS) {
      const { id, ...data } = court;
      await adminDb.collection('courts').doc(id).set(data);
    }

    // Seed Matches
    for (const match of MATCHS) {
      const { id, ...data } = match;
      await adminDb.collection('matches').doc(id).set(data);
    }

    // Seed Tournaments
    for (const tournament of TOURNAMENTS) {
      const { id, ...data } = tournament;
      await adminDb.collection('tournaments').doc(id).set(data);
    }

    // Seed Configs
    for (const config of CONFIGURATIONS) {
      const { id, ...data } = config;
      await adminDb.collection('configurations').doc(id).set(data);
    }

    console.log("Seeding completed.");
  }
};
