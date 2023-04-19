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
      <Card>
        <Description label={props.label}></Description>
      </Card>
      <Card>
        <div style={{ width: '50vw', height: '50vh', margin: 'auto' }}>
          <DensityHeatmap label={props.label}></DensityHeatmap>
        </div>
      </Card>
    </Card>
  );
};

export default Nutrient;
