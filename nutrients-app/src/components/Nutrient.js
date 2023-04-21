import { Card, Collapse, Divider } from 'antd';
import Title from './Title';
import Description from './Description';
import DensityHeatmap from './Charts/DensityHeatmap';
import LinePlot from './Charts/LinePlot';
import SearchLevels from './SearchLevels';
import NutrientIssues from './NutrientIssues';
import NutrientImages from './NutrientImages';

const { Panel } = Collapse;

const Nutrient = (props) => {
  return (
    <Card className="full-height">
      <Title label={props.label}></Title>
      <NutrientImages
        label={props.label}
        className="bg-alt-2"
        style={{ marginBottom: '1em' }}></NutrientImages>
      <Description
        style={{ marginBottom: '1em' }}
        label={props.label}
        className="bg-alt-1"></Description>
      <DensityHeatmap
        label={props.label}
        className="bg-alt-2"
        style={{ marginBottom: '1em' }}></DensityHeatmap>
      <SearchLevels
        label={props.label}
        className="bg-alt-2"
        style={{ marginBottom: '1em' }}></SearchLevels>
      <NutrientIssues
        label={props.label}
        className="bg-alt-2"
        style={{ marginBottom: '1em' }}></NutrientIssues>
    </Card>
  );
};

export default Nutrient;
