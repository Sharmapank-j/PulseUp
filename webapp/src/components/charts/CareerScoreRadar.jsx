import React from 'react';
import ReactECharts from 'echarts-for-react';

export default function CareerScoreRadar({ isDarkMode = true }) {
  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: isDarkMode ? '#0C1220' : '#FFFFFF',
      borderColor: isDarkMode ? 'rgba(255,255,255,0.12)' : '#E2E8F0',
      borderWidth: 1,
      textStyle: {
        color: isDarkMode ? '#F1F5F9' : '#0F172A',
        fontFamily: 'Inter, sans-serif',
        fontSize: 12,
      },
    },
    radar: {
      indicator: [
        { name: 'Research Index', max: 100 },
        { name: 'Clinical Care', max: 100 },
        { name: 'Mentorship', max: 100 },
        { name: 'AETCOM Ethics', max: 100 },
        { name: 'Procedures', max: 100 },
      ],
      shape: 'polygon',
      splitNumber: 4,
      radius: '68%',
      axisName: {
        color: isDarkMode ? '#CBD5E1' : '#334155',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 10.5,
        fontWeight: 600,
      },
      splitLine: {
        lineStyle: {
          color: isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)',
        },
      },
      splitArea: {
        show: true,
        areaStyle: {
          color: isDarkMode
            ? ['rgba(255, 255, 255, 0.01)', 'rgba(16, 185, 129, 0.03)']
            : ['rgba(15, 23, 42, 0.01)', 'rgba(16, 185, 129, 0.03)'],
        },
      },
      axisLine: {
        lineStyle: {
          color: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.1)',
        },
      },
    },
    series: [
      {
        name: 'Dr. Aarav Sharma Competency',
        type: 'radar',
        data: [
          {
            value: [82, 88, 72, 91, 85],
            name: 'Current Cohort Standing',
            symbol: 'circle',
            symbolSize: 6,
            itemStyle: {
              color: '#10B981',
              borderColor: isDarkMode ? '#0C1220' : '#FFFFFF',
              borderWidth: 1.5,
            },
            lineStyle: {
              width: 2.2,
              color: '#10B981',
            },
            areaStyle: {
              color: 'rgba(16, 185, 129, 0.22)',
            },
          },
          {
            value: [68, 74, 65, 76, 70],
            name: 'National JR-2 Median',
            symbol: 'none',
            lineStyle: {
              width: 1.5,
              type: 'dashed',
              color: '#0EA5E9',
            },
            areaStyle: {
              color: 'rgba(14, 165, 233, 0.08)',
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="w-full h-64">
      <ReactECharts option={option} style={{ height: '100%', width: '100%' }} notMerge={true} lazyUpdate={true} />
    </div>
  );
}
