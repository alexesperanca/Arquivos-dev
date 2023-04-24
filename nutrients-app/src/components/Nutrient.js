import { Card, Collapse, Divider } from 'antd';
import Title from './Title';
import Description from './Description';
import DensityHeatmap from './Charts/DensityHeatmap';
import LinePlot from './Charts/LinePlot';
import SearchLevels from './SearchLevels';
import NutrientIssues from './NutrientIssues';
import NutrientImages from './NutrientImages';
import NutrientDistricts from './NutrientDistricts';
import WordCloudChart from './Charts/WordCloudChart';
import NutrientWordCloud from './NutrientWordCloud';

const { Panel } = Collapse;

const Nutrient = (props) => {
  return (
    <Card className='full-height' bordered={false}>
      <Title label={props.label}></Title>
      <Description
        style={{ marginBottom: '1em' }}
        label={props.label}
        className="bg-alt-1"></Description>

      <Collapse
        collapsible="header"
        defaultActiveKey={['1']}
        size="large"
        style={{ marginBottom: 10 }}>
        <Panel
          header="Imagens"
          key="1">
          <NutrientImages
            label={props.label}
            className="bg-alt-2"></NutrientImages>
        </Panel>
      </Collapse>

      <Collapse
        collapsible="header"
        defaultActiveKey={['1']}
        size="large"
        style={{ marginBottom: 10 }}>
        <Panel
          header="Wordcloud"
          key="1">
          <NutrientWordCloud
            label={props.label}
            className="bg-alt-2"></NutrientWordCloud>
        </Panel>
      </Collapse>

      <Collapse
        collapsible="header"
        size="large"
        style={{ marginBottom: 10 }}>
        <Panel
          header="Correlação Geográfica"
          key="1">
           <NutrientDistricts label={props.label}></NutrientDistricts> 
        </Panel>
      </Collapse>

      <Collapse
        collapsible="header"
        size="large"
        style={{ marginBottom: 10 }}>
        <Panel
          header="Níveis de Pesquisa"
          key="1">
          <SearchLevels
            label={props.label}
            className="bg-alt-2"></SearchLevels>
        </Panel>
      </Collapse>

      <Collapse
        collapsible="header"
        size="large"
        style={{ marginBottom: 10 }}>
        <Panel
          header="Contextos Scoiais"
          key="1">
          <NutrientIssues
            label={props.label}
            className="bg-alt-2"
            style={{ marginBottom: '1em' }}></NutrientIssues>
        </Panel>
      </Collapse>
    </Card>
  );
};

export default Nutrient;
