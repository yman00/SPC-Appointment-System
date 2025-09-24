import * as React from 'react';
import { PieChart } from '@mui/x-charts/PieChart';
import { Box } from '@mui/material';

export default function Pie() {
  return (
    <Box sx={{
        display: 'grid', 
        placeItems: 'center',
        width: '100%',
        height: '100%'
    }}>
        <PieChart
        series={[
            {
            innerRadius: 10,
            outerRadius: 135,
            paddingAngle: 1,
            cornerRadius: 5,
            startAngle: -45,
            // endAngle: 225,
            // cx: 150,
            // cy: 150,
            highlightScope: { fade: 'global', highlight: 'item' },
            faded: { innerRadius: 10, additionalRadius: -5, color: 'gray' }, 
            data: [
                { id: 0, value: 10, color: '#34743334', label: 'Mega Capitol' },
                { id: 1, value: 15, color: '#3474337b', label: 'Convention Center' },
                { id: 2, value: 20, color: '#347433c8', label: 'New Governance Building' },
            ],
            },
        ]}
        width={300}
        height={300}
        />
    </Box>
  );
}