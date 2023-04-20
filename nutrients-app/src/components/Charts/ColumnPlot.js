import React, { useState, useEffect } from 'react';
import { Column } from '@ant-design/plots';
import { Card } from 'antd';

const ColumnPlot = (props) => {
  const data = Object.keys(props.data).map((xField) => ({
    xField: xField
      .toLowerCase()
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' '),
    yField: props.data[xField],
  }));

  const config = {
    data,
    padding: 'auto',
    xField: 'xField',
    yField: 'yField',
    tooltip: {
      items: [
        { field: 'xField', alias: props.xFieldLabel },
        { field: 'yField', alias: props.yFieldLabel },
      ],
    },
    meta: {
      xField: {
        alias: 'Nutrient',
      },
      yField: {
        alias: 'Valor',
      },
    },
  };

  return (
    <Card>
      <div style={{ width: '100%', height: '20em', margin: 'auto' }}>
        <Column {...config} />
      </div>
    </Card>
  );
};

export default ColumnPlot;
