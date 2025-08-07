import React from 'react';
import { Container, Grid, Typography, Box } from '@mui/material';
import SummaryCard from './components/SummaryCard';
import LineChartComponent from './components/LineChartComponent';
import PieChartComponent from './components/PieChartComponent';

const App = () => {
  return (    
    <Container maxWidth="xl" sx={{ mt: 4, md: 4, }}>
      <Typography variant="h4" fontWeight="bolder" align="center" color="#C54B8C" fontFamily="cursive" gutterBottom>
       Dashboard Project
      </Typography>
      <Typography variant="h6" fontWeight="bolder" align="center" gutterBottom>
        Industrial Analytics
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={2} justifyContent="center" alignItems="center" sx={{ mb: 4}}>
        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard title="Production Output" value="2,847" unit="units" change={12.5} isPositive />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard title="Efficiency" value="94.2" unit="%" change={3.1} isPositive />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard title="Downtime" value="1.2" unit="hrs" change={15.3} isPositive={false} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <SummaryCard title="Quality Score" value="98.7" unit="%" change={2.4} isPositive />
        </Grid>
      </Grid>

      {/* Line Chart */}
      <Typography variant="h6" fontWeight="bolder" align="center" sx={{ mt: 4 }} gutterBottom>
        Production Output
      </Typography>
      <Box sx={{ width: '100%', height: 300 }}>
        <LineChartComponent />
      </Box>

      {/* Pie Charts */}
      <Typography variant="h6" fontWeight="bolder" align="center" sx={{ mt: 4 }} gutterBottom>
        Line Efficiencies
      </Typography>
      <Grid container spacing={4} justifyContent="center" sx={{ mt: 2, mb:3 }} >
        <Grid item xs={12} sm={6} md={4}>
          <PieChartComponent label="Line A Efficiency" value={94} target={90} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <PieChartComponent label="Line B Efficiency" value={87} target={85} />
        </Grid>
      </Grid>
    </Container>
  );
};

export default App;
