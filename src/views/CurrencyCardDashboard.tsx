import { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';

import CurrencyCard from '../components/CurrencyCard';
import type { ExchangeRatesResponse } from '../types/currency';
import { getLatestExchangeRates } from '../services/currency-service';

export default function CurrencyDashboard() {
  const [rates, setRates] = useState<ExchangeRatesResponse | null>(null);

  useEffect(() => {
    getLatestExchangeRates('ZAR')
      .then(setRates)
      .catch(console.error);
  }, []);

  if (!rates) {
    return <p>Loading exchange rates...</p>;
  }

  return (
    <Grid container spacing={2}>
      {Object.values(rates.data).map((rate) => (
        <Grid key={rate.code} size={{ xs: 12, sm: 6, md: 3 }}>
          <CurrencyCard
            rate={rate}
            baseCurrency={rates.meta.base_currency}
            lastUpdated={rates.meta.last_updated_at}
          />
        </Grid>
      ))}
    </Grid>
  );
}