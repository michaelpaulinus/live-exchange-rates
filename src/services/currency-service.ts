import CurrencyAPI from '@everapi/currencyapi-js';

const currencyApi = new CurrencyAPI(
  import.meta.env.VITE_CURRENCY_API_KEY
);

export function getLatestExchangeRates(baseCurrency: string) {
    return currencyApi.latest({
        base_currency: baseCurrency,
        currencies: 'EUR,USD,GBP,BTC'
    });
}