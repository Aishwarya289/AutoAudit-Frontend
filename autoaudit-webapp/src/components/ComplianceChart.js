//This component establishes a chart to display the number of scan items which returned as passed, requiring attention, or failed
//Last updated 7 September 2025
//To do:
// - implement data ingest functionality rather than dummy data  
// - adjust scaling to suit card system 
// - link to filtered view of scan results on click of category

//To render this component:
//import ComplianceChart from './components/ComplianceChart';
//<ComplianceChart /> 


import React, { useRef, useEffect } from 'react';

// Import and register minumum required components from library
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
  DoughnutController,
} from 'chart.js';


ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  DoughnutController,
  Title
);

const ComplianceChart = () => {
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current.getContext('2d');
   
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    // Dummy data, to be replaced with data ingest function. Style can remain. 
    const data = {
      labels: ['Critical', 'Requires Attention', 'Pass'],
      datasets: [{
        data: [3, 17, 50],
        backgroundColor: [
          '#FF8181',
          '#F3F6AE',
          '#B4E5A2',
        ],
        borderColor: [
          '#FF8181',
          '#F3F6AE',
          '#B4E5A2',
        ],
        borderWidth: 2,
        hoverOffset: 4
      }]
    };

    //Chart config
    const config = {
      type: 'doughnut',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Compliance Scan Results',
            font: {
              size: 18,
              weight: 'bold'
            },
            padding: 20
          },
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              usePointStyle: true,
              font: {
                size: 12
              }
            }
          },

          //Tooltip on hover over segment of chart
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.parsed;
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = ((value / total) * 100).toFixed(1);
                return ` ${label}: ${value} items (${percentage}%)`;
              }
            }
          }
        },
        cutout: '60%', 
        animation: {
          animateScale: true,
          animateRotate: true
        }
      }
    };

    //Instantiate the chart
    chartInstanceRef.current = new ChartJS(ctx, config);

    //Destroy the existing chart (if any) 
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, []);

  //Adjust scaling here once integrated into card system
  return (
    <div style={{ width: '400px', height: '400px', margin: '20px auto' }}>
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default ComplianceChart;