import JSEncrypt from "jsencrypt";

/**
 * Encrypts sensitive data using RSA public key fetched from the server.
 * This ensures that sensitive information like card details never travel in plain text.
 */
export const encryptData = async (data: any): Promise<string> => {
  try {
    // 1. Get Public Key from Backend
    // In a real production environment, this might be cached or provided via a secure config
    const response = await fetch("/api/public-key");
    if (!response.ok) {
      throw new Error(`Failed to fetch public key: ${response.statusText}`);
    }
    const { publicKey } = await response.json();

    if (!publicKey) {
      throw new Error("Public key not found in server response");
    }

    // 2. Encrypt using RSA
    const encryptor = new JSEncrypt();
    encryptor.setPublicKey(publicKey);

    const dataString = typeof data === 'string' ? data : JSON.stringify(data);
    const encrypted = encryptor.encrypt(dataString);

    if (!encrypted) {
      throw new Error("RSA Encryption failed. Data might be too large for the key size.");
    }

    return encrypted;
  } catch (error) {
    console.error("Critical Encryption Error:", error);
    throw new Error("Ödeme verileri şifrelenirken bir hata oluştu. Lütfen bağlantınızı kontrol edin.");
  }
};
