export interface ExchangeRate {
  code: string;
  value: number;
}

export interface ExchangeRatesResponse {
  meta: {
    last_updated_at: string;
    base_currency: string;
  };
  data: Record<string, ExchangeRate>;
}