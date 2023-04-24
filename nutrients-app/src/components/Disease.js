import { Card, Collapse, Divider } from 'antd';
import Title from './Title';
import Description from './Description';
import DensityHeatmap from './Charts/DensityHeatmap';
import LinePlot from './Charts/LinePlot';
import ColumnPlot from './Charts/ColumnPlot';
import DiseaseNutrients from './DiseaseNutrients';
import NutrientImages from './NutrientImages';

const Disease = (props) => {
  return (
    <Card className="full-height">
      <Title label={props.label}></Title>
      <Description
        style={{ marginBottom: '1em' }}
        label={props.label}></Description>
      <NutrientImages
        label={props.label}
        className="bg-alt-2"
        style={{ marginBottom: '1em' }}></NutrientImages>
      <DiseaseNutrients label={props.label}></DiseaseNutrients>
    </Card>
  );
};

export default Disease;
