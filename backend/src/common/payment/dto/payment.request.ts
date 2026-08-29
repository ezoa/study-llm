
export class PaymentRequest {
    phone_number: string;
    amount: number;
    currency: string;
    network: string;
    country: string;
    email: string;
    tx_ref: string;
    redirect_url: string;
    meta: {
      account_id: string;
    };
  }