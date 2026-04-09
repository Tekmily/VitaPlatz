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

    // 3. Send to backend
    const response = await fetch('/api/process-payment', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'X-Payment-Type': request.type
      },
      body: JSON.stringify({ 
        encryptedData, 
        type: request.type, 
        amount: request.amount 
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      return { 
        success: false, 
        error: errorData.error || `Server error: ${response.status}` 
      };
    }

    const result = await response.json();
    return {
      success: result.success,
      message: result.message,
      error: result.error
    };
  } catch (error) {
    console.error("Payment Service Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Bilinmeyen bir ödeme hatası oluştu."
    };
  }
};
