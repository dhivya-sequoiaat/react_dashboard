import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Box } from '@mui/material';

const data = [
  { time: '00:00', output: 450 },
  { time: '02:00', output: 480 },
  { time: '04:00', output: 520 },
  { time: '06:00', output: 490 },
  { time: '08:00', output: 550 },
  { time: '10:00', output: 580 },
  { time: '12:00', output: 510 },
  { time: '14:00', output: 610 },
  { time: '16:00', output: 590 },
  { time: '18:00', output: 560 },
  { time: '20:00', output: 530 },
  { time: '22:00', output: 510 },
];

const LineChartComponent = () => (
  <Box sx={{ width: '100%', height: 300 }}>
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="output" stroke="#C54B8C" />
      </LineChart>
    </ResponsiveContainer>
  </Box>
);

export default LineChartComponent;
