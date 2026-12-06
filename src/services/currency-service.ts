import CurrencyAPI from '@everapi/currencyapi-js';
import type { ExchangeRatesResponse } from '../types/currency';

const currencyApi = new CurrencyAPI(
  import.meta.env.VITE_CURRENCY_API_KEY
);

export function getLatestExchangeRates(
  baseCurrency: string
): Promise<ExchangeRatesResponse> {
  return currencyApi.latest({
    base_currency: baseCurrency,
    currencies: 'EUR,USD,GBP,BTC'
  }) as Promise<ExchangeRatesResponse>;
}