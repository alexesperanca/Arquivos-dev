import { Collapse, Button, Tooltip, Row, Col } from 'antd';
import { FilterFilled } from '@ant-design/icons';
import { useState } from 'react';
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
  const [usePublico, setUsePublico] = useState(false);
  const usePublicoOnChangeHandler = () => {
    setUsePublico(!usePublico);
  };
  return (
    <div style={{ padding: '2em', backgroundColor: 'white' }}>
      <Title label={props.label}></Title>

      <Row justify='space-between'>
        <Col span={7}>
          <Description
            style={{ marginBottom: '1em', fontSize: '18px' }}
            label={props.customWikiPt}
            customWikiEn={props.customWikiEn}
            className="bg-alt-1"></Description>
        </Col>
        <Col span={16}>
          <Collapse
            collapsible="header"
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
              header="Correlação Temporal de Pesquisa"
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
              header="Contextos Sociais e Económicos"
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
              header="Pesquisa"
              key="1"
              extra={
                <Button
                  type="primary"
                  shape="round"
                  size="small"
                  onClick={usePublicoOnChangeHandler}
                  icon={<FilterFilled />}
                  style={{ backgroundColor: usePublico ? 'red' : '#E0E0E0' }}>
                  <span style={{ color: usePublico ? 'white' : 'black', fontFamily: 'Verdana' }}>
                    <Tooltip title="Filtrar pelo jornal Público">
                      <span>Público</span>
                    </Tooltip>
                  </span>
                </Button>
              }>
              <LinkList
                label={props.label}
                className="bg-alt-2"
                usePublico={usePublico}></LinkList>
            </Panel>
          </Collapse>
        </Col>
      </Row>
    </div>
  );
};

export default Nutrient;
