/**
 * PURPOSE:
 * Uygulama için kullanıcı veritabanı ve kimlik doğrulama servisi sağlar.
 */

import { DataRepository } from '../api/repository';

export const authService = {
  login: async (identifier: string, password?: string) => {
    // Delegates to the centralized repository which handles Java Spring Boot API calls
    const result = await DataRepository.auth.login(identifier, password);
    return result.user;
  },

  register: async (payload: any) => {
    const result = await DataRepository.auth.register(payload);
    return result.user;
  },

  oauthLogin: async (provider: string, code: string) => {
    const result = await DataRepository.auth.oauthConnect(provider, code);
    return result.user;
  }
};
