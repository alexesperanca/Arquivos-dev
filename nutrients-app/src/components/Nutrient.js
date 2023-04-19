import { Card, Collapse, Divider } from 'antd';
import Title from './Title';

const { Panel } = Collapse;

const Nutrient = (props) => {
  return (
    <Card className='full-height'>
      <Title label={props.label}></Title>
    </Card>
  );
};

export default Nutrient;
