import { Card, Segmented } from 'antd';
import React, { useState, useEffect } from 'react';
import LinePlot from './Charts/LinePlot';

const SearchLevels = (props) => {
  const [data, setData] = useState([]);
  const [plotData, setPlotData] = useState([]);

  useEffect(() => {
    asyncFetch();
  }, []);

  const segmentChangedHandler = (segment) => {
    setPlotData(data[segment][props.label.toLowerCase()]);
  };

  const asyncFetch = () => {
    fetch('data/search_levels/search_level_values.json')
      .then((response) => response.json())
      .then((json) => {
        setData(json);
        setPlotData(json['1'][props.label.toLowerCase()]);
      })
      .catch((error) => {
        console.log('fetch data failed', error);
      });
  };

  return (
    <Card style={props.style} className={props.className}>
      <Segmented
        block
        defaultValue='1'
        options={Object.keys(data)}
        onChange={segmentChangedHandler}></Segmented>
      <LinePlot data={plotData}></LinePlot>
    </Card>
  );
};

export default SearchLevels;
