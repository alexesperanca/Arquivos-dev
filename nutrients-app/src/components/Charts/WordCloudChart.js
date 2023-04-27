import { WordCloud } from '@ant-design/plots';

const WordCloudChart = (props) => {
  const data = [];

  if (Object.keys(props.data).length > 0) {
    for (const word in props.data) {
      data.push({
        word: word,
        value: props.data[word],
      });
    }
  }

  const config = {
    data,
    wordField: 'word',
    weightField: 'value',
    color: '#ab8d79',
    wordStyle: {
      fontFamily: 'Verdana',
      fontSize: [24, 80],
    },
    interactions: [
      {
        type: 'element-active',
      },
    ],
    state: {
      active: {
        style: {
          lineWidth: 3,
        },
      },
    },
  };

  console.log(data);

  return (
    <div style={{ width: '20em', height: '20em', margin: 'auto' }}>
      <WordCloud {...config} />
    </div>
  );
};

export default WordCloudChart;
