import { Card, Collapse, Divider, } from 'antd';
import Title from './Title';
import Description from './Description';
import DiseaseNutrients from './DiseaseNutrients';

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
        defaultActiveKey={['1']}
        size="large"
        style={{ marginBottom: 10 }}>
        <Panel
          header="Nutrientes"
          key="1">
          <DiseaseNutrients label={props.label}></DiseaseNutrients>
        </Panel>
      </Collapse>
    </Card>
  );
};

export default Disease;
