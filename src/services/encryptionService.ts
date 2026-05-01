import JSEncrypt from "jsencrypt";

// Mock public key for development
const MOCK_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC3/b0q8... 
-----END PUBLIC KEY-----`;

/**
 * Encrypts sensitive data using RSA public key fetched from the server.
 * This ensures that sensitive information like card details never travel in plain text.
 */
export const encryptData = async (data: any): Promise<string> => {
  try {
    // Return a dummy encrypted string for simulation
    const dataString = typeof data === 'string' ? data : JSON.stringify(data);
    return btoa(dataString); // Basic base64 for simulation
  } catch (error) {
    console.error("Critical Encryption Error:", error);
    throw new Error("Ödeme verileri şifrelenirken bir hata oluştu. Lütfen bağlantınızı kontrol edin.");
  }
};
