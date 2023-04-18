import { useEffect, useRef, useState } from 'react';
import { Chart as ChartJS } from 'chart.js';
import { Chart } from 'react-chartjs-2';
import { WordCloudController, WordElement } from 'chartjs-chart-wordcloud';

import { Tabs } from 'antd';

ChartJS.register(WordCloudController, WordElement);

const TabWordcloud = (props) => {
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
      <Chart
      style={{height: '100vh'}}
        type={WordCloudController.id}
        data={{
          labels: Object.keys(data[value]).map((column) => column),
          datasets: [
            {
              data: Object.keys(data[value]).map((column) => data[value][column]),
            },
          ],
          options: {
            title: {
              display: false,
              text: 'Chart.js Word Cloud',
            },
            plugins: {
              legend: {
                display: false,
              },
            },
          },
        }}
      />
    ),
  }));
  console.log(items)
  return <Tabs items={items}></Tabs>;
};

export default TabWordcloud;
