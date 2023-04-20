import { Card, Collapse, Divider } from 'antd';
import Title from './Title';
import Description from './Description';
import DensityHeatmap from './Charts/DensityHeatmap';
import LinePlot from './Charts/LinePlot';
import SearchLevels from './SearchLevels';
import NutrientIssues from './NutrientIssues';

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
      <SearchLevels label={props.label}></SearchLevels> 
      <NutrientIssues label={props.label}></NutrientIssues>
    </Card>
  );
};

export default Nutrient;
