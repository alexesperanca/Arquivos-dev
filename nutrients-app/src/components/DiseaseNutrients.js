import React, { useState, useEffect } from 'react';
import ColumnPlot from "./Charts/ColumnPlot";

const DiseaseNutrients = (props) => {
  const [plotData, setPlotData] = useState({});

  useEffect(() => {
    asyncFetch();
  }, []);

  const asyncFetch = () => {
    fetch('data/diseases/diseases_values.json')
      .then((response) => response.json())
      .then((json) => setPlotData(json[props.label.toLowerCase()]))
      .catch((error) => {
        console.log('fetch data failed', error);
      });
  };

  return <ColumnPlot data={plotData} xFieldLabel='Nutriente' yFieldLabel='Valor'></ColumnPlot>
};

export default DiseaseNutrients;
