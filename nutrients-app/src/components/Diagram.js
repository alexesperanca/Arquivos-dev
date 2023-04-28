import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { Card, Col, Row } from 'antd';
import DiagramNode from './DiagramNode';
import Title from './Title';
import styles from './Diagram.module.css';

const Diagram = (props) => {
  return (
    <Card style={{ marginBottom: '1em' }} size='small'>
      <Title label={props.title}></Title>
      <Row>
        {props.nodes.map((node, index) => {
          return (
            <>
              <Col span={3}>
                <DiagramNode
                  title={node.title}
                  description={node.description}
                  icon={node.icon}
                />
              </Col>
              {props.nodes.length - 1 !== index && (
                <Col
                  span={1}
                  className={styles.arrow}>
                  {props.order === 'right' ? <RightOutlined /> : <LeftOutlined />}
                </Col>
              )}
            </>
          );
        })}
      </Row>
    </Card>
  );
};

export default Diagram;
