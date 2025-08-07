import React from 'react';
import { PieChart, Pie, Cell } from 'recharts';
import { Typography, Box } from '@mui/material';

const COLORS = ['#C54B8C', '#ebccddff'];
const PieChartComponent = ({ label, value, target }) => {
  const data = [
    { name: 'Efficiency', value },
    { name: 'Remaining', value: 100 - value },
  ];

  return (
    <Box textAlign="center">
      <Typography variant="subtitle1" style={{fontWeight:'bolder', fontSize:'15px'}}>{label}</Typography>
      <PieChart width={170} height={150}>
        <Pie data={data} innerRadius={45} outerRadius={70} dataKey="value">
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
      </PieChart>
      <Typography variant="h6" style= {{fontSize:'15px', mt:3 }}>{value}%</Typography>
      <Typography variant="caption" style={{fontWeight:'bolder', display:'block', fontSize:'15px', mt:3, mb:10}}>Target: {target}%</Typography>
    </Box>
  );
};

export default PieChartComponent;
