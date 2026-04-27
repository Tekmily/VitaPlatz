import { SportBranch } from './enums';

export interface Club {
  id: string;
  name: string;
  logo: string;
  members: number;
  wins: number;
  points: number;
  xp: number;
  branch: SportBranch;
  bio: string;
  isVerified?: boolean;
  joinStatus?: 'none' | 'pending' | 'joined';
  chemistryScore?: number;
}
