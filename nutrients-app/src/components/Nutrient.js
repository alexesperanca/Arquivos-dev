import { Card, Collapse, Divider } from 'antd';
import Title from './Title';
import Description from './Description';
import DensityHeatmap from './Charts/DensityHeatmap';

const { Panel } = Collapse;

const Nutrient = (props) => {
  return (
    <Card className="full-height">
      <Title label={props.label}></Title>
      <Divider></Divider>
      <Description
        style={{ marginBottom: '1em' }}
        label={props.label}></Description>
      <DensityHeatmap label={props.label}></DensityHeatmap>
    </Card>
  );
};

export default Nutrient;
