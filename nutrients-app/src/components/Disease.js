import { Card, Collapse, Divider } from 'antd';
import Title from './Title';
import Description from './Description';
import DiseaseNutrients from './DiseaseNutrients';
import DiseaseImages from './DiseaseImages';
import LinkList from './LinkList';

const { Panel } = Collapse;

const Disease = (props) => {
  return (
    <Card className="full-height">
      <Title label={props.label}></Title>

      <Description
        style={{ marginBottom: '1em', fontSize: '18px' }}
        label={props.customWiki ? props.customWiki : props.label}
        className="bg-alt-1"></Description>

      <Collapse
        collapsible="header"
        size="large"
        defaultActiveKey={['1']}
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
          header="Nutrientes"
          key="1">
          <DiseaseNutrients label={props.label}></DiseaseNutrients>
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
    </Card>
  );
};

export default Disease;
