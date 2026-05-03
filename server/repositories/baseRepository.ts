// © Yusuf Tekmil - All Rights Reserved
import { adminDb } from '../firebaseAdmin';

export class BaseRepository<T extends { id: string }> {
  constructor(private collectionName: string) {}

  async getAll(): Promise<T[]> {
    const snapshot = await adminDb.collection(this.collectionName).get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T));
  }

  async getById(id: string): Promise<T | null> {
    const doc = await adminDb.collection(this.collectionName).doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() } as T;
  }

  async create(id: string, data: Omit<T, 'id'>): Promise<T> {
    await adminDb.collection(this.collectionName).doc(id).set(data);
    return { id, ...data } as unknown as T;
  }

  async update(id: string, data: Partial<T>): Promise<void> {
    await adminDb.collection(this.collectionName).doc(id).update(data);
  }

  async delete(id: string): Promise<void> {
    await adminDb.collection(this.collectionName).doc(id).delete();
  }
}
