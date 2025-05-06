import { Col, Row } from 'antd';
import DiagramNode from './DiagramNode';
import Title from './Title';

const Diagram = (props) => {
  return (
    <>
      <Title label={props.title}></Title>
      <Row>
        {props.nodes.map((node, _) => {
          return (
            <>
              <Col span={4}>
                <DiagramNode title={node.title} description={node.description} icon={node.icon} isHome={true} />
              </Col>
            </>
          );
        })}
      </Row>
    </>
  );
};

export default Diagram;
