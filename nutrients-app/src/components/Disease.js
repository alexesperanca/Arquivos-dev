import { Card, Collapse, Divider } from 'antd';
import Title from './Title';
import Description from './Description';
import DensityHeatmap from './Charts/DensityHeatmap';
import LinePlot from './Charts/LinePlot';
import ColumnPlot from './Charts/ColumnPlot';
import DiseaseNutrients from './DiseaseNutrients';

const Disease = (props) => {
  return (
    <Card className="full-height">
      <Title label={props.label}></Title>
      <Divider></Divider>
      <Description
        style={{ marginBottom: '1em' }}
        label={props.label}></Description>
      <DiseaseNutrients label={props.label}></DiseaseNutrients>
    </Card>
  );
};

export default Disease;
