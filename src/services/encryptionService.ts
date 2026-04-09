import JSEncrypt from "jsencrypt";

export const encryptData = async (data: any): Promise<string> => {
  try {
    // 1. Get Public Key from Backend
    const response = await fetch("/api/public-key");
    const { publicKey } = await response.json();

    // 2. Encrypt using RSA
    const encryptor = new JSEncrypt();
    encryptor.setPublicKey(publicKey);

    const encrypted = encryptor.encrypt(JSON.stringify(data));

    if (!encrypted) {
      throw new Error("Encryption failed");
    }

    return encrypted;
  } catch (error) {
    console.error("Encryption Service Error:", error);
    throw error;
  }
};
