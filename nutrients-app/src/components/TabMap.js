import { useEffect, useRef, useState } from 'react';
import * as ChartGeo from 'chartjs-chart-geo';
import { Chart as ChartJS, CategoryScale, Tooltip, Title, Legend } from 'chart.js';
import { Chart } from 'react-chartjs-2';
import geoJson from '../json/data/portugal.json';

import { Tabs, Card } from 'antd';

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  CategoryScale,
  ChartGeo.ChoroplethController,
  ChartGeo.ProjectionScale,
  ChartGeo.ColorScale,
  ChartGeo.GeoFeature,
);

const TabMap = (props) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(props.data)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      });
  }, []);

  const districts = geoJson.features;

  const tabs = Object.keys(data).map((key) => ({ label: key, value: key }));

  const items = tabs.map(({ label, value }) => ({
    key: value,
    label: label,
    children: (
      <Chart
        type="choropleth"
        data={{
          labels: districts.map((d) => d.properties.name),
          datasets: [
            {
              outline: districts,
              data: districts.map((d) => ({
                feature: d,
                value: data[value][d.properties.name],
              })),
              outlineBorderColor: 'dark',
            },
          ],
        }}
        options={{
          showOutline: true,
          responsive: true,
          plugins: {
            tooltip: {
              callbacks: {
                label: (context) => {
                  console.log(context);

                  return [context.element.feature.properties.name];
                },
              },
            },
            legend: {
              display: false,
            },
            autocolors: {
              enabled: false
            }
          },
          hover: {
            mode: 'nearest',
          },
          scales: {
            projection: {
              projection: 'equalEarth',
              axis: 'x',
            },
            color: {
              display: false,
              axis: 'x'
            },
          },
        }}
      />
    ),
  }));

  return <Tabs items={items}></Tabs>;
};

export default TabMap;
