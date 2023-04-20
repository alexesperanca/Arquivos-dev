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
            value: props.data[year][value],
            series: value
              .toLowerCase()
              .split(' ')
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' '),
          });
        }
      }
    }
    console.log(data);
  }

  const config = {
    data,
    padding: 'auto',
    xField: 'year',
    yField: 'value',
    ...(props.hasSeries && { seriesField: 'series' }),
    xAxis: {
      // type: 'timeCat',
      tickCount: 5,
    },
  };

  return (
    <Card>
      <div style={{ width: '100%', height: '20em', margin: 'auto' }}>
        <Line {...config} />
      </div>
    </Card>
  );
};

export default LinePlot;
