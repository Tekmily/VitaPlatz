import { encryptData } from "./encryptionService";

export interface PaymentRequest {
  type: 'top-up' | 'withdrawal' | 'registration';
  amount?: number;
  cardDetails: {
    cardholderName: string;
    cardNumber: string;
    expiry: string;
    cvv: string;
  };
}

export interface PaymentResponse {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * Service to handle secure payment processing.
 * Encapsulates encryption and backend communication.
 */
export const processSecurePayment = async (request: PaymentRequest): Promise<PaymentResponse> => {
  try {
    // 1. Prepare data for encryption
    const sensitiveData = {
      ...request.cardDetails,
      timestamp: new Date().toISOString(),
      requestId: Math.random().toString(36).substring(7)
    };

    // 2. Encrypt data on client side
    const encryptedData = await encryptData(sensitiveData);

    // 3. Mock processing locally
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simulate some logic
    if (request.type === 'withdrawal' && (!request.amount || request.amount <= 0)) {
      return { success: false, error: 'Geçersiz gönderim miktarı' };
    }
    
    return {
      success: true,
      message: 'İşlem Başarılı'
    };
  } catch (error) {
    console.error("Payment Service Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Bilinmeyen bir ödeme hatası oluştu."
    };
  }
};
