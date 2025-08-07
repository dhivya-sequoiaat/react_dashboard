import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

const SummaryCard = ({ title, value, unit, change, isPositive }) => {
  return (
    <Card sx={{ width: 180, height: 100, p: 1,  background: 'linear-gradient(to bottom right, rgba(255,255,255,0.2), rgba(255,255,255,0))', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.3)',}}>
      
      <CardContent sx={{ padding: '8px !important' }}>
        <Typography variant="subtitle2" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
          {title}
        </Typography>
        <Typography variant="h6" sx={{ fontSize: '1.0rem' }}>
          {value} {unit}
        </Typography>
        <Typography sx={{ fontSize: '0.85rem', color: isPositive ? 'green' : 'red' }}>
          {isPositive ? '▲' : '▼'} {change}%
        </Typography>
      </CardContent>
    </Card>
  );
};

export default SummaryCard;
