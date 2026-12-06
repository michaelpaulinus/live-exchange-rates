import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

import type { ExchangeRate } from '../types/currency';

interface CurrencyCardProps {
  rate: ExchangeRate;
  baseCurrency: string;
  lastUpdated: string;
}

export default function CurrencyCard({
  rate,
  baseCurrency,
  lastUpdated
}: CurrencyCardProps) {
  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent>
        <Typography variant="h5">
          {rate.code}
        </Typography>

        <Typography>
          1 {rate.code} = {1/rate.value} {baseCurrency}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          Last updated: {lastUpdated}
        </Typography>
      </CardContent>
    </Card>
  );
}