import { WordCloud } from '@ant-design/plots';

const WordCloudChart = (props) => {
  const data = [];

  if (Object.keys(props.data).length > 0) {
    for (const word in props.data) {
      data.push({
        word: word,
        value: props.data[word],
        // FIXME: Uncomment when the colors are placed on the JSON file
        // value: props.data[word]['value'],
        // color: props.data[word]['color'],
      });
    }
  }

  // TODO: JSON Data example for "Cálcio"
  // "comida": {"value": 5125.544554455446, "color": "white"},
  // "produto": {"value": 2989.8217821782177, "color": "white"},
  // "drogas": {"value": 1406.6534653465346, "color": "white"},
  // "preço": {"value": 825.5643564356436, "color": "#533931"},
  // "prescrição": {"value": 580.2772277227723, "color": "#533931"},
  // "genérico": {"value": 488.5544554455446, "color": "#533931"},
  // "cialis": {"value": 476.4356435643564, "color": "#533931"},
  // "saúde": {"value": 429.9405940594059, "color": "#533931"},
  // "vitamina": {"value": 429.3069306930693, "color": "#533931"},
  // "osso": {"value": 397.7227722772277, "color": "#533931"},
  // "canadá": {"value": 394.42574257425747, "color": "#533931"},
  // "prednisona": {"value": 339.41584158415844, "color": "#533931"},
  // "farmácia": {"value": 304.84158415841586, "color": "#533931"},
  // "profissional": {"value": 241.7029702970297, "color": "#533931"},
  // "efeitos": {"value": 233.82178217821783, "color": "#533931"},
  // "produtos": {"value": 228.71287128712873, "color": "#533931"},
  // "barato": {"value": 217.13861386138615, "color": "#533931"},
  // "dieta": {"value": 208.45544554455446, "color": "white"},
  // "mulheres": {"value": 202.7128712871287, "color": "white"},
  // "sangue": {"value": 189.55445544554456, "color": "white"},
  // "tempo": {"value": 188.67326732673268, "color": "white"},
  // "cancro": {"value": 182.67326732673268, "color": "white"},
  // "risco": {"value": 180.6831683168317, "color": "white"},
  // "pessoas": {"value": 176.58415841584159, "color": "white"},
  // "forma": {"value": 175.36633663366337, "color": "#533931"},
  // "abstrato": {"value": 174.4950495049505, "color": "white"},
  // "natural": {"value": 170.9108910891089, "color": "white"},
  // "doença": {"value": 170.13861386138615, "color": "white"}

  const config = {
    data,
    wordField: 'word',
    weightField: 'value',
    color: '#fff',
    // FIXME: Uncomment when the colors are placed on the JSON file
    // color: (data) => {
    //   console.log(data);
    //   return data.datum ? data.datum.color : 'white';
    // },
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

  return (
    <div style={{ width: '30em', height: '30em', margin: 'auto' }}>
      <WordCloud {...config} />
    </div>
  );
};

export default WordCloudChart;
