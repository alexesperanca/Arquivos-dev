import { Col, Row, Flex } from 'antd';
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
              <Col flex="auto">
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
