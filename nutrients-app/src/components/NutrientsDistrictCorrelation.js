import { useEffect, useRef, useState } from 'react';
import { Chart } from 'react-chartjs-2';
import * as ChartGeo from 'chartjs-chart-geo';
import { Chart as ChartJS, CategoryScale, Tooltip, Title, Legend } from 'chart.js';
import geoJson from '../data/portugal.json';
import data from '../data/correlation_values.json';

import { Tabs, TabsHeader, TabsBody, Tab, TabPanel, Card } from '@material-tailwind/react';

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  CategoryScale,
  ChartGeo.ChoroplethController,
  ChartGeo.ProjectionScale,
  ChartGeo.ColorScale,
  ChartGeo.GeoFeature
);

const NutrientsDistrictCorrelation = () => {
  const chartRef = useRef();

  const districts = geoJson.features;

  const tabs = Object.keys(data).map((nutrient) => ({ label: nutrient, value: nutrient }));

  return (
    <Card className='w-full h-full'>
      <Tabs value="html">
        <TabsHeader style={{ textTransform: 'capitalize' }}>
          {tabs.map(({ label, value }) => (
            <Tab
              key={value}
              value={value}>
              {label}
            </Tab>
          ))}
        </TabsHeader>
        <TabsBody>
          {tabs.map(({ value, desc }) => (
            <TabPanel
              key={value}
              value={value}>
              <Chart
                ref={chartRef}
                type="choropleth"
                data={{
                  labels: districts.map((d) => d.properties.name),
                  datasets: [
                    {
                      outline: districts,
                      label: 'Cálcio',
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
                  },
                  hover: {
                    mode: 'nearest',
                  },
                  scales: {
                    xy: {
                      projection: 'equalEarth',
                    },
                    color: {
                      display: false,
                    },
                  },
                }}
              />
            </TabPanel>
          ))}
        </TabsBody>
      </Tabs>
    </Card>
  );
};

export default NutrientsDistrictCorrelation;
