import { Card, Collapse, Divider } from 'antd';
import Title from '../Title';
import Description from '../Description';
import SearchLevels from './SearchLevels';
import NutrientIssues from './NutrientIssues';
import NutrientImages from './NutrientImages';
import NutrientDistricts from './NutrientDistricts';
import NutrientWordCloud from './NutrientWordCloud';
import NutrientDiseases from './NutrientDiseases';
import LinkList from '../LinkList';

const { Panel } = Collapse;

const Nutrient = (props) => {
  return (
    <div
      style={{padding: '2em', backgroundColor: 'white'}}>
      <Title label={props.label}></Title>

      <Description
        style={{ marginBottom: '1em', fontSize: '18x' }}
        label={props.customWiki ? props.customWiki : props.label}
        className="bg-alt-1"></Description>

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
          header="Doenças"
          key="1">
          <NutrientDiseases
            label={props.label}
            className="bg-alt-2"
            style={{ marginBottom: '1em' }}></NutrientDiseases>
        </Panel>
      </Collapse>

      <Collapse
        collapsible="header"
        size="large"
        style={{ marginBottom: 10 }}>
        <Panel
          header="Contextos Sociais"
          key="1">
          <NutrientIssues
            label={props.label}
            className="bg-alt-2"
            style={{ marginBottom: '1em' }}></NutrientIssues>
        </Panel>
      </Collapse>

      <Collapse
        collapsible="header"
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
        size="large"
        style={{ marginBottom: 10 }}>
        <Panel
          header="Links"
          key="1">
          <LinkList
            label={props.label}
            className="bg-alt-2"></LinkList>
        </Panel>
      </Collapse>
    </div>
  );
};

export default Nutrient;
