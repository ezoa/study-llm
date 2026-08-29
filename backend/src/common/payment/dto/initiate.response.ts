
export interface InitiateResponse {
  id?:                 number;
  tx_ref?:             string;
  flw_ref?:            string;
  device_fingerprint?: string;
  amount?:             number;
  charged_amount?:     number;
  app_fee?:            number;
  merchant_fee?:       number;
  processor_response?: string;
  auth_model?:         string;
  currency?:           string;
  ip?:                 string;
  narration?:          string;
  status?:             string;
  payment_type?:       string;
  fraud_status?:       string;
  charge_type?:        string;
  created_at?:         Date;
  account_id?:         number;

  network?:            string;
  customer?:           Customer;
  }



export interface Customer {
  id:           number;
  phone_number: string;
  name:         string;
  email:        string;
  created_at:   Date;
}