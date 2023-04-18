import { useEffect, useRef, useState } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import autocolors from 'chartjs-plugin-autocolors';
import { Tabs } from 'antd';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, autocolors);

const TabGroupedBar = (props) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(props.data)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      });
  }, []);

  const tabs = Object.keys(data).map((key) => ({ label: key, value: key }));

  const getDatasets = (value) => {
    const labels = Object.keys(data[value]);
    const keys = Object.keys(data[value][labels[0]]);

    const datasets = [];
    for (const key of keys) {
      const dataPoints = [];

      for (const label of labels) {
        dataPoints.push(data[value][label][key]);
      }
      datasets.push({
        label: key,
        data: dataPoints,
        outlineBorderColor: 'dark',
      });
    }
    console.log(datasets);
    return datasets;
  };

  const items = tabs.map(({ label, value }) => ({
    key: value,
    label: label,
    children: (
      <Bar
        data={{
          labels: Object.keys(data[value]).map((column) => column),
          datasets: getDatasets(value),
        }}
        options={{
          showOutline: true,
          responsive: true,
          plugins: {
            tooltip: {
              callbacks: {
                label: (context) => {
                  console.log(context);

                  return [context.label];
                },
              },
            },
          },
        }}
      />
    ),
  }));

  console.log(items);

  return <Tabs items={items}></Tabs>;
};

export default TabGroupedBar;
