import { useEffect, useRef, useState } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import autocolors from 'chartjs-plugin-autocolors';

import { Tabs } from 'antd';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, autocolors);

const TabBar = (props) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(props.data)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      });
  }, []);

  const tabs = Object.keys(data).map((key) => ({ label: key, value: key }));

  const items = tabs.map(({ label, value }) => ({
    key: value,
    label: label,
    children: (
      <Bar
        data={{
          labels: Object.keys(data[value]).map((column) => column),
          datasets: [
            {
              data: Object.keys(data[value]).map((column) => data[value][column]),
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

                  return [context.label];
                },
              },
            },
            legend: {
              display: false,
            },
          },
        }}
      />
    ),
  }));

  return <Tabs items={items}></Tabs>;
};

export default TabBar;
