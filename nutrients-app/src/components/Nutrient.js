import { Card, Collapse, Divider } from 'antd';
import Title from './Title';
import Description from './Description';

const { Panel } = Collapse;

const Nutrient = (props) => {
  return (
    <Card className='full-height'>
      <Title label={props.label}></Title>
      <Divider></Divider>
      <Description label={props.label}></Description>
    </Card>
  );
};

export default Nutrient;
