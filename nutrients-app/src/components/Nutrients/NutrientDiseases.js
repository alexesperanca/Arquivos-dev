import React, { useState, useEffect } from 'react';
import ColumnPlot from "../Charts/ColumnPlot";

const NutrientDiseases = (props) => {
  const [plotData, setPlotData] = useState({});

  useEffect(() => {
    asyncFetch();
  }, []);

  const asyncFetch = () => {
    fetch('data/nutrients/nutrients_diseases.json')
      .then((response) => response.json())
      .then((json) => setPlotData(json[props.label.toLowerCase()]))
      .catch((error) => {
        console.log('fetch data failed', error);
      });
  };

  return <ColumnPlot data={plotData} xFieldLabel='Doença' yFieldLabel='Valor'></ColumnPlot>
};

export default NutrientDiseases;
