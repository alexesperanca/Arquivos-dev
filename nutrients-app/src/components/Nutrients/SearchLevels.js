import { Tabs } from 'antd';
import React, { useState, useEffect } from 'react';
import LinePlot from '../Charts/LinePlot';

const SearchLevels = (props) => {
  const [data, setData] = useState([]);
  const [plotData, setPlotData] = useState([]);

  useEffect(() => {
    asyncFetch();
  }, []);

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

  
  const tabItems = [
    {
      key: '1',
      label: <span>Nível 1</span>,
      children: <LinePlot data={data['1'] ? data['1'][props.label.toLowerCase()] : []}></LinePlot>,
    },
    {
      key: '2',
      label: <span>Nível 2</span>,
      children: <LinePlot data={data['2']? data['2'][props.label.toLowerCase()] : []}></LinePlot>,
    },
    {
      key: '3',
      label: <span>Nível 3</span>,
      children: <LinePlot data={data['3'] ? data['3'][props.label.toLowerCase()] : []}></LinePlot>,
    },
  ];


  return (
    <Tabs
      defaultActiveKey="1"
      items={tabItems}></Tabs>
  );
};

export default SearchLevels;
