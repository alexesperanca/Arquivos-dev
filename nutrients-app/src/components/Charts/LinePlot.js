import React, { useState, useEffect } from 'react';
import { Line } from '@ant-design/plots';
import { Card } from 'antd';

const LinePlot = (props) => {
  let data = [];

  if (!props.hasSeries) {
    data = Object.keys(props.data).map((year) => ({ year: year, value: props.data[year] }));
  } else {
    if (Object.keys(props.data).length > 0) {
      for (const year in props.data) {
        for (const value in props.data[year]) {
          data.push({
            year: year,
            value: parseFloat(props.data[year][value].toFixed(2)),
            series: value
              .toLowerCase()
              .split(' ')
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' '),
          });
        }
      }
    }
  }

  const config = {
    data,
    padding: 'auto',
    xField: 'year',
    yField: 'value',
    color: !props.hasSeries ? '#ab8d79' : null,
    ...(props.hasSeries && { seriesField: 'series' }),
    xAxis: {
      // type: 'timeCat',
      tickCount: 5,
    },
    tooltip: {
      customContent: (title, items) => {
        items.sort((a, b) => b.value - a.value);
        
        let content = `<div class="g2-tooltip-title">${title}</div><ul class="g2-tooltip-list">`;

        items.forEach((item) => {
          content += `<li class="g2-tooltip-list-item">
                        <span class="g2-tooltip-marker" style='background-color: ${item.color}'></span>
                        <span class="g2-tooltip-name">${item.name}</span> 
                        <span class="g2-tooltip-value">${item.value}</span> 
                      </li>`;
        });

        content += '</ul>';

        return content;
      },
    },
  };

  return (
    <div style={{ width: '100%', height: '20em', margin: 'auto' }}>
      <Line {...config} />
    </div>
  );
};

export default LinePlot;
