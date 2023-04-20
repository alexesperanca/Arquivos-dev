import React, { useState, useEffect } from 'react';
import { Line } from '@ant-design/plots';
import { Card } from 'antd';

const LinePlot = (props) => {
  const data = Object.keys(props.data).map((year) => ({ year: year, value: props.data[year] }));

  console.log(data);

  const config = {
    data,
    padding: 'auto',
    xField: 'year',
    yField: 'value',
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
