import { Card } from 'antd';
import React, { useState, useEffect } from 'react';
import LinePlot from './Charts/LinePlot';

const NutrientIssues = (props) => {
  const [plotData, setPlotData] = useState({});

  useEffect(() => {
    asyncFetch();
  }, []);

  const asyncFetch = () => {
    fetch('data/nutrients_issues/issues_of_nutrients_values.json')
      .then((response) => response.json())
      .then((json) => {
        setPlotData(json[props.label.toLowerCase()]);
      })
      .catch((error) => {
        console.log('fetch data failed', error);
      });
  };

  return (
    <Card style={props.style} className={props.className}>
      <LinePlot data={plotData} hasSeries={true}></LinePlot>
    </Card>
  );
};

export default NutrientIssues;
