import React from 'react';
import ReactECharts from 'echarts-for-react';

export default function OpportunityBarChart({ isDarkMode = true }) {
  const data = [
    { name: 'Certifications', count: 22 },
    { name: 'Med Fests', count: 14 },
    { name: 'Quizzes', count: 12 },
    { name: 'Grants', count: 10 },
    { name: 'Observerships', count: 10 },
  ];

  const option = {
    backgroundColor: 'transparent',
    grid: {
      left: '3%',
      right: '4%',
      bottom: '8%',
      top: '12%',
      containLabel: true,
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: isDarkMode ? '#0C1220' : '#FFFFFF',
      borderColor: isDarkMode ? 'rgba(255,255,255,0.12)' : '#E2E8F0',
      borderWidth: 1,
      textStyle: {
        color: isDarkMode ? '#F1F5F9' : '#0F172A',
        fontFamily: 'Inter, sans-serif',
        fontSize: 12,
      },
    },
    xAxis: {
      type: 'category',
      data: data.map(d => d.name),
      axisLine: {
        lineStyle: { color: isDarkMode ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.1)' }
      },
      axisTick: { show: false },
      axisLabel: {
        color: isDarkMode ? '#CBD5E1' : '#334155',
        fontSize: 10.5,
        fontFamily: 'JetBrains Mono, monospace',
        fontWeight: 600,
      },
    },
    yAxis: {
      type: 'value',
      splitLine: {
        lineStyle: { color: isDarkMode ? 'rgba(255,255,255,0.055)' : 'rgba(15,23,42,0.06)' }
      },
      axisLabel: {
        color: isDarkMode ? '#94A3B8' : '#475569',
        fontSize: 10,
        fontFamily: 'JetBrains Mono, monospace',
      },
    },
    series: [
      {
        name: 'Verified Entries',
        type: 'bar',
        data: data.map(d => d.count),
        barWidth: '38%',
        itemStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: '#10B981' },
              { offset: 1, color: '#0EA5E9' }
            ]
          },
          borderRadius: [7, 7, 0, 0]
        },
        label: {
          show: true,
          position: 'top',
          color: isDarkMode ? '#94A3B8' : '#475569',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 10.5,
          fontWeight: 700,
        },
      }
    ]
  };

  return (
    <div className="w-full h-64">
      <ReactECharts option={option} style={{ height: '100%', width: '100%' }} notMerge={true} lazyUpdate={true} />
    </div>
  );
}
