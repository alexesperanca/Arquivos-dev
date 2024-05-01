import { Button, Card, Col, Collapse, Divider, Row, Tooltip } from 'antd';
import Title from './Title';
import Description from './Description';
import DiseaseNutrients from './DiseaseNutrients';
import DiseaseImages from './DiseaseImages';
import LinkList from './LinkList';
import DiseaseWorldCloud from './DiseaseWorldCloud';
import { useState } from 'react';
import { FilterFilled } from '@ant-design/icons';

const { Panel } = Collapse;

const Disease = (props) => {
  const [usePublico, setUsePublico] = useState(false);

  const usePublicoOnChangeHandler = () => {
    setUsePublico(!usePublico);
  };

  const image = `/images/${props.path.split('/')[1]}.png`;

  return (
    <div>
      <Title label={props.label} isHome={false}></Title>

      <Row justify="space-between">
        <Col span={7}>
          <Description
            style={{ marginBottom: '1em', fontSize: '18px' }}
            label={props.customWikiPt}
            customWikiEn={props.customWikiEn}></Description>
            <img src={image}></img>
        </Col>
        <Col span={16}>
          <Collapse
            collapsible="header"
            size="large"
            style={{ marginBottom: 10 }}>
            <Panel
              header="Wordcloud"
              key="1">
              <DiseaseWorldCloud
                label={props.label}
                className="bg-alt-2"></DiseaseWorldCloud>
            </Panel>
          </Collapse>

          <Collapse
            collapsible="header"
            size="large"
            style={{ marginBottom: 10 }}>
            <Panel
              header="Nutrientes"
              key="1">
              <DiseaseNutrients label={props.label}></DiseaseNutrients>
            </Panel>
          </Collapse>

          <Collapse
            collapsible="header"
            size="large"
            a
            style={{ marginBottom: 10 }}>
            <Panel
              header="Imagens"
              key="1">
              <DiseaseImages
                label={props.label}
                className="bg-alt-2"></DiseaseImages>
            </Panel>
          </Collapse>

          <Collapse
            collapsible="header"
            size="large"
            style={{ marginBottom: 10 }}>
            <Panel
              header="Links"
              key="1"
              extra={
                <Button
                  type="primary"
                  shape="round"
                  size="small"
                  onClick={usePublicoOnChangeHandler}
                  style={{ backgroundColor: usePublico ? 'red' : 'white' }}>
                  <span style={{ color: usePublico ? 'white' : 'red', fontFamily: 'Merriweather' }}>
                    <Tooltip title="Filtrar pelo jornal Público">
                      <span><b>P</b></span>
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

export default Disease;
