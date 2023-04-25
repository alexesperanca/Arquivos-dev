import { Card, Collapse, Divider } from 'antd';
import Title from './Title';
import Description from './Description';
import DiseaseNutrients from './DiseaseNutrients';

const Disease = (props) => {
  return (
    <Card className="full-height">
      <Title label={props.label}></Title>
      <Description
        style={{ marginBottom: '1em' }}
        label={props.label}></Description>
     
      <DiseaseNutrients label={props.label}></DiseaseNutrients>
    </Card>
  );
};

export default Disease;
