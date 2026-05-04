/**
 * PURPOSE:
 * Uygulama için kullanıcı veritabanı ve kimlik doğrulama servisi sağlar.
 */

import { DataRepository } from '../api/repository';

export const authService = {
  login: async (identifier: string, password?: string) => {
    // Delegates to the centralized repository which handles Java Spring Boot API calls
    const result = await DataRepository.auth.login(identifier, password);
    return {
      id: result.user.id,
      email: result.user.email,
      username: result.user.username,
      name: result.user.name,
      role: result.user.role,
      membershipTier: result.user.membershipTier,
      paymentStatus: result.user.paymentStatus
    };
  },

  register: async (payload: any) => {
    const result = await DataRepository.auth.register(payload);
    return {
      id: result.user.id,
      email: result.user.email,
      username: result.user.username,
      name: result.user.name,
      role: result.user.role,
      membershipTier: result.user.membershipTier,
      paymentStatus: result.user.paymentStatus
    };
  }
};
